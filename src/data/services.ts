import eventTeamFormal from "@/assets/event-team-formal.png";
import eventBeverageService from "@/assets/event-beverage-service.png";
import eventConference from "@/assets/event-conference.jpg";
import eventCateringService from "@/assets/event-catering-service.png";

export interface CoreServicePillar {
  id: string;
  title: string;
  summary: string;
}

export interface ServiceShowcaseCard {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  iconName: "users" | "sparkles" | "compass" | "settings";
}

/** First entry is the featured/hero card in the editorial showcase; the rest are supporting cards. */
export const homeServiceShowcaseCards: ServiceShowcaseCard[] = [
  {
    id: "event-manpower",
    title: "Event Manpower",
    description:
      "Reliable and well-coordinated event personnel to support smooth and efficient event operations.",
    image: eventTeamFormal,
    alt: "Uniformed Hiwa event crew formally lined up before a function",
    iconName: "users",
  },
  {
    id: "hospitality-services",
    title: "Hospitality Services",
    description:
      "Professional hospitality support focused on creating welcoming and comfortable guest experiences.",
    image: eventBeverageService,
    alt: "Hospitality staff presenting welcome drinks to guests",
    iconName: "sparkles",
  },
  {
    id: "guest-coordination",
    title: "Guest Coordination",
    description:
      "Organized guest assistance and coordination to ensure a smooth experience throughout the event.",
    image: eventConference,
    alt: "Event staff managing guest registration and seating coordination",
    iconName: "compass",
  },
  {
    id: "event-operations",
    title: "Event Operations",
    description:
      "Dedicated operational support to help event organizers manage every detail effectively.",
    image: eventCateringService,
    alt: "Trained catering and operations crew delivering synchronized table service",
    iconName: "settings",
  },
];

export interface DetailedServiceItem {
  id: string;
  name: string;
  desc: string;
  category: "Service" | "Hospitality" | "Coordination";
  idealFor: string;
  iconName: "utensils" | "user-check" | "sparkles" | "crown" | "compass" | "users";
}

export const homeServicePillars: CoreServicePillar[] = [
  {
    id: "dependable-manpower",
    title: "Dependable Event Manpower",
    summary: "Organized support staff for dinner service, buffets, and VIP tables.",
  },
  {
    id: "hospitality-coordination",
    title: "Structured Hospitality Coordination",
    summary: "Smooth guest reception, seating guidance, and active dining hall flow.",
  },
  {
    id: "stress-free-execution",
    title: "Stress-Free Execution",
    summary: "Captain-led supervision so you focus completely on welcoming your guests.",
  },
  {
    id: "flexible-support",
    title: "Flexible Event Support",
    summary: "Tailored crew sizes matched to your venue, schedule, and occasion.",
  },
];

export const detailedServicesData: DetailedServiceItem[] = [
  {
    id: "catering-staff",
    name: "Catering Staff",
    desc: "Organized, polite dinner service professionals for plated dining, buffet lines, welcome drinks, and VIP tables.",
    category: "Service",
    idealFor: "Weddings, Receptions & Banquets",
    iconName: "utensils",
  },
  {
    id: "hosts-hostesses",
    name: "Hosts & Hostesses",
    desc: "Poised, welcoming hosts and hostesses for guest reception, seating guidance, and front-of-house care.",
    category: "Hospitality",
    idealFor: "Corporate Galas & VIP Welcomes",
    iconName: "user-check",
  },
  {
    id: "event-captains",
    name: "Event Captains",
    desc: "Experienced floor leaders managing crew briefings, shift timings, dining turnaround, and venue coordination.",
    category: "Coordination",
    idealFor: "Large Gatherings & Multi-Zone Venues",
    iconName: "crown",
  },
  {
    id: "floor-coordination",
    name: "Floor & Guest-Flow Crew",
    desc: "Dedicated hospitality coordinators ensuring smooth entry, queue comfort, dining rotation, and zero bottlenecks.",
    category: "Coordination",
    idealFor: "Exhibitions, Conventions & Marriages",
    iconName: "compass",
  },
  {
    id: "hospitality-ambassadors",
    name: "Hosting Boys & Girls",
    desc: "Energetic, presentable young professionals for brand activations, corporate launches, and guest engagement.",
    category: "Hospitality",
    idealFor: "Launches, Exhibitions & Brand Events",
    iconName: "sparkles",
  },
  {
    id: "custom-event-crew",
    name: "Tailored Event Crew",
    desc: "Flexible manpower teams scaled to your exact guest count from family functions to large gatherings.",
    category: "Service",
    idealFor: "Custom Occasions Across Kerala",
    iconName: "users",
  },
];
