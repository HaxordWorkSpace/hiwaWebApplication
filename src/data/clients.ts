import budgetHyperMarketLogo from "@/assets/client-budget-hyper-market.png";
import ajfanKuttikkaHomeLogo from "@/assets/client-ajfan-kuttikka-home.png";

export interface ClientItem {
  id: string;
  name: string;
  category: "Company" | "Business" | "Family/Home" | "YouTuber" | "Celebrity" | "Personality" | "Politician";
  initials: string;
  image?: string;
}

/**
 * Clients served by Hiwa Events Manpower Solution.
 * NOTE: Please confirm exact spellings of all client names before final sign-off.
 * Optional `image` field can be added anytime if client portraits/logos are provided.
 */
export const clientsData: ClientItem[] = [
  { id: "toiba-travels", name: "Toiba Travels", category: "Company", initials: "TT" },
  {
    id: "budget-hyper-market",
    name: "Budget Hyper Market",
    category: "Business",
    initials: "BH",
    image: budgetHyperMarketLogo,
  },
  { id: "adil", name: "Adil", category: "YouTuber", initials: "AD" },
  { id: "abu-salim", name: "Abu Salim", category: "Celebrity", initials: "AS" },
  { id: "kunjali-kutty", name: "Kunjali Kutty", category: "Politician", initials: "KK" },
  { id: "pk-navas", name: "PK Navas", category: "Politician", initials: "PN" },
  { id: "muhammed-riyas", name: "Muhammed Riyas", category: "Politician", initials: "MR" },
  {
    id: "ajfan-kuttikka-home",
    name: "Ajfan Kuttikka Home",
    category: "Family/Home",
    initials: "AK",
    image: ajfanKuttikkaHomeLogo,
  },
  { id: "joy", name: "Joy", category: "Politician", initials: "JY" },
  { id: "kt-jaleel", name: "KT Jaleel", category: "Politician", initials: "KJ" },
  { id: "sarjano-khalid", name: "Sarjano Khalid", category: "Celebrity", initials: "SK" },
  { id: "saf-boy", name: "Saf Boy", category: "Celebrity", initials: "SB" },
];
