import { LEGAL_CONSTANTS, LegalDocument } from "./constants";

export const privacyDocument: LegalDocument = {
  seoTitle: "Privacy Policy | Hiwa Events Manpower Solution",
  seoDescription:
    "Privacy Policy for the Hiwa Events Manpower Solution mobile app: what data we collect, permissions used, security practices, and how to delete your account.",
  title: "Privacy Policy",
  metaLine: `${LEGAL_CONSTANTS.companyName} · Last updated: ${LEGAL_CONSTANTS.lastUpdated}`,
  intro: [
    [
      `${LEGAL_CONSTANTS.companyName} (“we”, “us”, “our”) operates the ${LEGAL_CONSTANTS.companyName} mobile app (the “app”). The app is an internal operations app for a catering and event-staffing company. Staff (crew) and administrators use it to manage events, assign crew to counters, record attendance by QR check-in and check-out, and calculate earnings, travel allowance, fines and advance payments. It is not a public consumer app and does not show ads.`,
    ],
    [
      "This policy explains what information the app collects, why, and what choices you have.",
    ],
  ],
  layout: "sections",
  sections: [
    {
      id: "information-we-collect",
      heading: "1. Information we collect",
      blocks: [
        { type: "subheading", text: "Account and identity" },
        {
          type: "list",
          items: [
            ["Name, mobile number and alternate mobile number"],
            ["Email address (where given)"],
            ["Date of birth, gender and blood group"],
            ["Home address, district and state"],
            ["Profile photo"],
          ],
        },
        { type: "subheading", text: "Identity verification" },
        {
          type: "list",
          items: [
            ["The ID document number (for example Aadhaar, or another ID type you choose)"],
            ["Photos of the front and back of the ID"],
          ],
        },
        {
          type: "paragraph",
          segments: [
            "This is collected at registration so that administrators can verify staff before approving their account.",
          ],
        },
        { type: "subheading", text: "Work and attendance" },
        {
          type: "list",
          items: [
            ["Assigned events and roles"],
            ["Check-in and check-out times"],
            ["A personal QR identification code"],
          ],
        },
        { type: "subheading", text: "Location" },
        {
          type: "list",
          items: [
            [
              "Your saved home location, used to show nearby events and to estimate travel distance and travel allowance.",
            ],
            [
              "Your precise device location at check-in and check-out, used to confirm that you are present at the venue.",
            ],
          ],
        },
        {
          type: "paragraph",
          segments: ["The app does not track your location in the background."],
        },
        { type: "subheading", text: "Payments" },
        {
          type: "list",
          items: [
            ["Earnings, travel allowance, fines, penalties and advance payments"],
            ["Payment status"],
          ],
        },
        { type: "subheading", text: "Device and notifications" },
        {
          type: "list",
          items: [
            ["A push-notification token (Firebase Cloud Messaging)"],
            ["Device type"],
          ],
        },
      ],
    },
    {
      id: "permissions",
      heading: "2. Permissions the app asks for",
      blocks: [
        {
          type: "list",
          items: [
            [
              { type: "strong", text: "Camera" },
              " – to scan QR codes and to take profile or ID photos.",
            ],
            [
              { type: "strong", text: "Photos / gallery" },
              " – to choose a profile or ID image from your device.",
            ],
            [
              { type: "strong", text: "Location" },
              " – for check-in and check-out and to show nearby events.",
            ],
            [
              { type: "strong", text: "Notifications" },
              " – to send event and payment alerts.",
            ],
          ],
        },
      ],
    },
    {
      id: "how-we-use",
      heading: "3. How we use your information",
      blocks: [
        {
          type: "list",
          items: [
            ["To verify your identity before your account is approved"],
            ["To run events and record attendance"],
            ["To calculate pay, travel allowance, fines and advances"],
            ["To send you notifications about events and payments"],
            ["For support and security"],
          ],
        },
        {
          type: "paragraph",
          segments: [
            "We do not sell your personal data and we do not use it for advertising.",
          ],
        },
      ],
    },
    {
      id: "who-we-share-with",
      heading: "4. Who we share it with",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "We share data only with service providers that help us run the app, and only for these purposes:",
          ],
        },
        {
          type: "list",
          items: [
            [
              { type: "strong", text: "Cloud hosting" },
              " – to run the app and store its data.",
            ],
            [{ type: "strong", text: "Cloudinary" }, " – image storage."],
            [{ type: "strong", text: "Firebase" }, " – push notifications."],
            [
              { type: "strong", text: "Google Maps" },
              " – distance calculation and place search.",
            ],
            [
              { type: "strong", text: "Our email provider" },
              " – sign-in and password-reset emails.",
            ],
          ],
        },
        {
          type: "paragraph",
          segments: [
            "Administrators of the company can see staff data as needed to run events. We do not sell data.",
          ],
        },
      ],
    },
    {
      id: "security",
      heading: "5. Security",
      blocks: [
        {
          type: "list",
          items: [
            ["Data is sent over HTTPS."],
            ["Passwords are stored hashed."],
            ["Access to data is limited by role."],
          ],
        },
      ],
    },
    {
      id: "rights-and-choices",
      heading: "6. Your rights and choices",
      blocks: [
        {
          type: "list",
          items: [
            ["You can update your details in the app."],
            ["You can ask us to correct your information."],
            [
              "You can delete your account. See ",
              {
                type: "link",
                label: "how to delete your account",
                to: "/delete-account",
              },
              ".",
            ],
          ],
        },
      ],
    },
    {
      id: "children",
      heading: "7. Children",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "The app is not intended for people under 18, and we do not knowingly collect information from them.",
          ],
        },
      ],
    },
    {
      id: "changes",
      heading: "8. Changes to this policy",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "We may update this policy from time to time. The “Last updated” date at the top shows when it last changed.",
          ],
        },
      ],
    },
    {
      id: "contact-us",
      heading: "9. Contact us",
      blocks: [
        { type: "contact" },
        {
          type: "paragraph",
          segments: [
            "See also our ",
            {
              type: "link",
              label: "Terms of Service",
              to: "/terms-of-service",
            },
            ".",
          ],
        },
      ],
    },
  ],
};
