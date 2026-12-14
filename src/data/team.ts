import eventTeamFormal from "@/assets/event-team-formal.png";
import eventCateringService from "@/assets/event-catering-service.png";
import eventStaffBriefing from "@/assets/event-staff-briefing.png";

export interface TeamShowcaseItem {
  id: string;
  image: string;
  title: string;
  roleTag: string;
  desc: string;
}

export const teamShowcaseData: TeamShowcaseItem[] = [
  {
    id: "formal-event-staff",
    image: eventTeamFormal,
    title: "Formal Event Staff",
    roleTag: "Hosts & Captains",
    desc: "Impeccably dressed hosts and captains for weddings and formal galas.",
  },
  {
    id: "service-excellence",
    image: eventCateringService,
    title: "Service Excellence",
    roleTag: "Catering Crew",
    desc: "Trained catering crew delivering synchronized dining and beverage service.",
  },
  {
    id: "team-briefings",
    image: eventStaffBriefing,
    title: "Team Briefings",
    roleTag: "Floor Discipline",
    desc: "Every shift starts with a clear briefing on venue zones.",
  },
];
