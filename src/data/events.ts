import eventTeamFormal from "@/assets/event-team-formal.png";
import eventCateringService from "@/assets/event-catering-service.png";
import eventStaffBriefing from "@/assets/event-staff-briefing.png";
import eventBeverageService from "@/assets/event-beverage-service.png";
import eventCorporateGala from "@/assets/event-corporate-gala.jpg";
import eventWeddingReception from "@/assets/event-wedding-reception.jpg";
import eventTechExhibition from "@/assets/event-tech-exhibition.jpg";
import eventProductLaunch from "@/assets/event-product-launch.jpg";
import eventBeachWedding from "@/assets/event-beach-wedding.jpg";
import eventArtExhibition from "@/assets/event-art-exhibition.jpg";
import eventConference from "@/assets/event-conference.jpg";
import eventTradeFair from "@/assets/event-trade-fair.jpg";
import eventGardenParty from "@/assets/event-garden-party.jpg";

export type FeaturedEventCategory = "Corporate" | "Weddings" | "Exhibitions";
export type GalleryCategory = FeaturedEventCategory | "Our Team";

export interface EventItem {
  id: number;
  title: string;
  category: FeaturedEventCategory;
  image: string;
  detail: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: GalleryCategory;
  image: string;
  detail: string;
}

/**
 * Featured events shown on the Home page (All / Corporate / Weddings / Exhibitions).
 */
export const featuredEventsData: EventItem[] = [
  {
    id: 1,
    title: "Corporate Gala Dinner",
    category: "Corporate",
    image: eventCorporateGala,
    detail: "Formal dining service and VIP reception support for corporate evenings.",
  },
  {
    id: 2,
    title: "Grand Wedding Reception",
    category: "Weddings",
    image: eventWeddingReception,
    detail: "Warm guest welcome and synchronized dinner service for large weddings.",
  },
  {
    id: 3,
    title: "Tech & Trade Exhibition",
    category: "Exhibitions",
    image: eventTechExhibition,
    detail: "Registration desks, pavilion hosts, and steady visitor flow management.",
  },
  {
    id: 4,
    title: "Product Launch Event",
    category: "Corporate",
    image: eventProductLaunch,
    detail: "Front-of-house brand hosts managing VIP check-in and guest hospitality.",
  },
  {
    id: 5,
    title: "Destination Wedding Setup",
    category: "Weddings",
    image: eventBeachWedding,
    detail: "Courteous outdoor hospitality and smooth guest guidance for coastal celebrations.",
  },
  {
    id: 9,
    title: "Evening Garden Reception",
    category: "Weddings",
    image: eventGardenParty,
    detail: "Relaxed, attentive table service and guest care for evening gatherings.",
  },
];

/**
 * Full gallery shown on the /gallery page.
 */
export const eventGalleryData: GalleryItem[] = [
  ...featuredEventsData,
  {
    id: 6,
    category: "Exhibitions",
    title: "Cultural & Art Showcase",
    image: eventArtExhibition,
    detail: "Attentive gallery hosts ensuring courteous guest guidance and crowd flow.",
  },
  {
    id: 7,
    category: "Corporate",
    title: "Conference & Summit",
    image: eventConference,
    detail: "Delegate registration, seating coordination, and refreshment service crew.",
  },
  {
    id: 8,
    category: "Exhibitions",
    title: "Regional Trade Fair",
    image: eventTradeFair,
    detail: "Multi-booth hospitality staff supporting high-footfall exhibition days.",
  },
  {
    id: 10,
    category: "Our Team",
    title: "Formal Event Crew",
    image: eventTeamFormal,
    detail: "Uniformed event captains and hospitality staff aligned for service excellence.",
  },
  {
    id: 11,
    category: "Our Team",
    title: "Precision Catering Service",
    image: eventCateringService,
    detail: "Trained dining staff delivering synchronized tray and table hospitality.",
  },
  {
    id: 12,
    category: "Our Team",
    title: "Pre-Event Floor Briefing",
    image: eventStaffBriefing,
    detail: "Every deployment begins with disciplined on-site briefing and role assignment.",
  },
  {
    id: 13,
    category: "Our Team",
    title: "Beverage Service Crew",
    image: eventBeverageService,
    detail: "Dedicated welcome drink and refreshment hospitality team.",
  },
];
