export const siteConfig = {
  brandName: "Hiwa – Manpower Solutions",
  shortName: "Hiwa",
  subtitle: "Manpower Solutions",
  legalName: "Hiwa Events Manpower Solution",
  tagline: "Trust the service. No tension.",
  founder: {
    name: "Mohammed Shafeeque",
    role: "Founder",
    location: "Vengara, Malappuram",
    yearsLegacy: 5,
  },
  contact: {
    phoneDisplay: "+91 81297 94377",
    phoneHref: "tel:+918129794377",
    whatsappNumber: "918129794377",
    whatsappHref: `https://wa.me/918129794377?text=${encodeURIComponent(
      "Hello Hiwa Manpower Solutions, I would like to enquire about event staff.\n\nEvent Date: \nLocation: \nStaff Needed (Catering / Hosts / Captains): \nEstimated Guests: "
    )}`,
    email: "hiwaevents1@gmail.com",
    emailHref: "mailto:hiwaevents1@gmail.com",
    location: "Vengara, Malappuram, Kerala, India",
    shortLocation: "Vengara, Kerala, India",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d4787.696966217697!2d75.95901532122025!3d11.048586020714513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTHCsDAyJzUzLjYiTiA3NcKwNTcnNDIuNyJF!5e0!3m2!1sen!2sin!4v1774695777395!5m2!1sen!2sin",
  },
  marqueeItems: [
    "Catering Staff",
    "Hosts & Hostesses",
    "Event Captains",
    "Floor Coordination",
    "Weddings",
    "Corporate Events",
  ],
} as const;
