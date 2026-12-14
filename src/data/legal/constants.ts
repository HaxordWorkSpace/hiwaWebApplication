import { siteConfig } from "@/data/site";

export const LEGAL_CONSTANTS = {
  eyebrow: "LEGAL",
  companyName: siteConfig.legalName,
  lastUpdated: "3 December 2026",
  location: "Kerala, India",
  email: siteConfig.contact.email,
  emailHref: siteConfig.contact.emailHref,
  phoneDisplay: siteConfig.contact.phoneDisplay,
  phoneHref: siteConfig.contact.phoneHref,
  deleteEmailSubject: "Account deletion request",
  deleteEmailHref: `${siteConfig.contact.emailHref}?subject=${encodeURIComponent(
    "Account deletion request"
  )}`,
} as const;

export type RichTextSegment =
  | string
  | { type: "strong"; text: string }
  | { type: "link"; label: string; to: string }
  | { type: "external"; label: string; href: string };

export type LegalBlock =
  | { type: "paragraph"; segments: RichTextSegment[] }
  | { type: "subheading"; text: string }
  | { type: "list"; ordered?: boolean; items: RichTextSegment[][] }
  | { type: "contact" }
  | { type: "deleteActions" };

export interface LegalSection {
  id: string;
  heading: string;
  cardIcon?: "app" | "contact";
  blocks: LegalBlock[];
}

export interface LegalDocument {
  seoTitle: string;
  seoDescription: string;
  title: string;
  metaLine: string;
  intro: RichTextSegment[][];
  layout: "sections" | "deleteCards";
  sections: LegalSection[];
}
