import { LEGAL_CONSTANTS, LegalDocument } from "./constants";

export const termsDocument: LegalDocument = {
  seoTitle: "Terms of Service | Hiwa Events Manpower Solution",
  seoDescription:
    "Terms of Service for using the Hiwa Events Manpower Solution mobile app for catering and event-staffing crew and administrators.",
  title: "Terms of Service",
  metaLine: `${LEGAL_CONSTANTS.companyName} · Last updated: ${LEGAL_CONSTANTS.lastUpdated}`,
  intro: [
    [
      `These terms apply to your use of the ${LEGAL_CONSTANTS.companyName} mobile app (the “app”), operated by ${LEGAL_CONSTANTS.companyName} (“we”, “us”, “our”). By using the app you agree to them. How we handle your information is described in our `,
      { type: "link", label: "Privacy Policy", to: "/privacy-policy" },
      ".",
    ],
  ],
  layout: "sections",
  sections: [
    {
      id: "about-the-app",
      heading: "1. About the app",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "The app is an internal operations app for a catering and event-staffing company. Staff and administrators use it to manage events, assign crew to counters, record attendance by QR check-in and check-out, and calculate earnings, travel allowance, fines and advance payments.",
          ],
        },
      ],
    },
    {
      id: "accounts",
      heading: "2. Accounts",
      blocks: [
        {
          type: "list",
          items: [
            [
              "You must give accurate information when you register, including your identity details.",
            ],
            ["Accounts are approved by administrators after verification."],
            [
              "Keep your sign-in details and personal QR code private. You are responsible for activity on your account.",
            ],
            ["The app is for people aged 18 or over."],
          ],
        },
      ],
    },
    {
      id: "acceptable-use",
      heading: "3. Acceptable use",
      blocks: [
        {
          type: "list",
          items: [
            ["Use the app only for your work with us."],
            [
              "Check in and out only at the venue and only for yourself. Do not give false attendance or location information.",
            ],
            [
              "Do not misuse, copy, interfere with or try to gain unauthorised access to the app or other users’ data.",
            ],
          ],
        },
      ],
    },
    {
      id: "attendance-and-payments",
      heading: "4. Attendance and payments",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "Earnings, travel allowance, fines, penalties and advance payments shown in the app are calculated from the attendance and event records the app holds. If you think a record is wrong, contact us so that we can correct it.",
          ],
        },
      ],
    },
    {
      id: "privacy-and-location",
      heading: "5. Privacy and location",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "The app collects precise location at check-in and check-out to confirm presence at the venue, and does not track your location in the background. Please read the ",
            { type: "link", label: "Privacy Policy", to: "/privacy-policy" },
            " for full details.",
          ],
        },
      ],
    },
    {
      id: "suspension-and-deletion",
      heading: "6. Suspension and deletion",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "We may suspend or remove an account that breaks these terms. You can delete your account at any time; see ",
            {
              type: "link",
              label: "Delete your account",
              to: "/delete-account",
            },
            ".",
          ],
        },
      ],
    },
    {
      id: "availability",
      heading: "7. Availability",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "We try to keep the app available and accurate, but we do not promise it will be uninterrupted or error-free.",
          ],
        },
      ],
    },
    {
      id: "changes",
      heading: "8. Changes to these terms",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "We may update these terms. The “Last updated” date above shows the latest version. Continuing to use the app means you accept the updated terms.",
          ],
        },
      ],
    },
    {
      id: "contact-us",
      heading: "9. Contact us",
      blocks: [{ type: "contact" }],
    },
  ],
};
