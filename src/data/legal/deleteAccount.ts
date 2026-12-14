import { LEGAL_CONSTANTS, LegalDocument } from "./constants";

export const deleteAccountDocument: LegalDocument = {
  seoTitle: "Delete Your Account | Hiwa Events Manpower Solution",
  seoDescription:
    "How staff and administrators can delete their Hiwa Events Manpower Solution mobile app account from inside the app or by email/phone request.",
  title: "Delete your account",
  metaLine: `${LEGAL_CONSTANTS.companyName} app, operated by ${LEGAL_CONSTANTS.companyName} · Last updated: ${LEGAL_CONSTANTS.lastUpdated}`,
  intro: [
    [
      `This page is for staff and administrators who use the ${LEGAL_CONSTANTS.companyName} app and want to delete their account.`,
    ],
  ],
  layout: "deleteCards",
  sections: [
    {
      id: "delete-from-inside-the-app",
      heading: "Delete from inside the app",
      cardIcon: "app",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            ["Open the app and sign in."],
            ["Go to the Profile screen."],
            ["Tap “Delete Account”."],
            ["Confirm by tapping “Delete”."],
          ],
        },
        {
          type: "paragraph",
          segments: [
            "You will be signed out and the account can no longer be used.",
          ],
        },
      ],
    },
    {
      id: "delete-without-the-app",
      heading: "Delete without the app (uninstalled, or cannot sign in)",
      cardIcon: "contact",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "Email ",
            {
              type: "external",
              label: LEGAL_CONSTANTS.email,
              href: LEGAL_CONSTANTS.deleteEmailHref,
            },
            " from any address with the subject “Account deletion request”. Include your full name and the mobile number registered on the account so we can verify it. Or call ",
            {
              type: "external",
              label: LEGAL_CONSTANTS.phoneDisplay,
              href: LEGAL_CONSTANTS.phoneHref,
            },
            ".",
          ],
        },
        {
          type: "paragraph",
          segments: [
            "We will confirm by email or call once your request is processed.",
          ],
        },
        { type: "deleteActions" },
      ],
    },
    {
      id: "what-gets-deleted",
      heading: "What gets deleted",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "Your account and the personal information listed in our ",
            { type: "link", label: "Privacy Policy", to: "/privacy-policy" },
            ", including:",
          ],
        },
        {
          type: "list",
          items: [
            ["Name and contact details"],
            ["Profile photo"],
            ["ID details and ID photos"],
            ["Location details"],
            ["Notification token"],
          ],
        },
      ],
    },
  ],
};
