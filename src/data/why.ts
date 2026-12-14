export interface WhyItem {
  id: string;
  numeral: string;
  question: string;
  answer: string;
}

export const whyData: WhyItem[] = [
  {
    id: "customer-centric",
    numeral: "I",
    question: "How do you adapt to our event traditions?",
    answer:
      "We brief our crew around your family customs and guest priorities. Every interaction stays warm, attentive, and respectful.",
  },
  {
    id: "hospitality-management",
    numeral: "II",
    question: "Who manages dining service and floor coordination?",
    answer:
      "Every dining hall has a lead who keeps guest flow smooth. Service stays calm, even at peak hours.",
  },
  {
    id: "reliability-punctuality",
    numeral: "III",
    question: "When does your team arrive before the event?",
    answer:
      "Our crew reaches the venue before guests do. Everyone is in position and ready when the first guest walks in.",
  },
  {
    id: "accountability-standards",
    numeral: "IV",
    question: "How do you maintain consistent grooming and discipline?",
    answer:
      "Every shift follows strict uniform standards and active supervisor checks. Nothing on the floor is left to guesswork.",
  },
];
