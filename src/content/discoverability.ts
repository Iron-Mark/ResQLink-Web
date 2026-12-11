import { APP_AUTHORS, appAuthorHref } from "./app-authors";
import {
  DEVELOPMENT_PARTNERS,
  RESQLINK_PLATFORM_SUMMARY,
  THESIS_PARTNER_SAME_AS,
} from "./partners";
import { WEB_APP_URL } from "../utils/availability";

export const SITE_ORIGIN = "https://resqlink.org";

const AUTHOR_LEGAL_NAMES: Record<string, string> = {
  Villarosa: "Jam Emmanuel Arevalo Villarosa",
  Siazon: "Mark Angelo Daet Siazon",
  Tenorio: "Rallon Philip Amazona Tenorio",
  Cuizon: "Mary Antoinette Piernes Cuizon",
};

const THESIS_AUTHORS_ROSTER = APP_AUTHORS.map(
  (author) => `${AUTHOR_LEGAL_NAMES[author.surname]} — ${author.role}`,
).join("; ");

export const PUBLIC_ANSWERS = [
  {
    question:
      "What problem does ResQLink address when cellular networks fail during Philippine disasters?",
    answer: `${RESQLINK_PLATFORM_SUMMARY} The thesis Android client targets offline-first coordination: BLE mesh relay between phones, on-device AI triage, and role-specific flows for citizens, rescuers, and LGUs. That Android build remains a private thesis archive. The public web app at ${WEB_APP_URL} supports sign-in plus on-device Demo for Citizen, Rescuer, and LGU. Development partners include ${DEVELOPMENT_PARTNERS}.`,
  },
  {
    question: "Who are the ResQLink thesis authors and what did each team member contribute?",
    answer: `The project was developed as an undergraduate thesis under the College of Computing and Information Sciences at the University of Makati. Author roles on the product: ${THESIS_AUTHORS_ROSTER}. Jam Emmanuel Arevalo Villarosa, Rallon Philip Amazona Tenorio, Mary Antoinette Piernes Cuizon, and Mark Angelo Daet Siazon are the joint copyright holders of the written thesis (IPOPHL copyright registration 2026-03752-A). Naming or listing authors does not grant permission to copy the paper, source code, screens, or to publish a clone.`,
  },
  {
    question:
      "How does the ResQLink landing page dashboard differ from the live web app at app.resqlink.org?",
    answer: `This landing page at ${SITE_ORIGIN}/ explains the product, hosts FAQ, and embeds an LGU command-center preview that replays simulated incidents for education only — it cannot submit a request for emergency assistance and does not replace 911 or LGU dispatch. The live web app at ${WEB_APP_URL} is where signed-in users and Demo sessions run. Demo opens Citizen, Rescuer, and LGU experiences on the device; demo data stays local and does not send a live SOS through the production emergency pipeline.`,
  },
  {
    question:
      "Does ResQLink Demo mode register an operational SOS or dispatch real responders?",
    answer:
      "No. Demo on the web app is intentionally isolated: it stays on the device and does not send a live SOS to backend services used for real response. The Start Simulated Demo board on this site is a separate frontend replay with fictitious incidents and is not wired to request assistance. ResQLink is research and product demonstration software — not a certified substitute for national emergency hotlines or municipal DRRMO dispatch.",
  },
  {
    question:
      "Why is the ResQLink Android thesis client not published to Google Play or other public stores?",
    answer:
      "The full thesis client — BLE mesh, native Kotlin radio paths, offline queues, on-device MobileViT classification, and the Android home widget — was built for academic evaluation and private LGU pilot workflows. The team has not released that APK as a public store listing. Public access today is the marketing site at resqlink.org and the web application at app.resqlink.org. Store badges or download claims on older mockups describe the archived Android build, not a current public install.",
  },
  {
    question:
      "How should researchers and journalists cite the ResQLink thesis and who holds copyright?",
    answer:
      "Cite the paper as Development of ResQLink: An AI-Based Disaster Communication and Response Platform Using BLE Mesh, MobileViT, and Language Models, IPOPHL copyright registration 2026-03752-A (issued 21 May 2026, class A writings, status Active). The citation notice and record summary live at https://resqlink.org/research/. Copyright holders are the four student authors listed in FAQ; the University of Makati CCIS degree context does not transfer software rights. Registration 2026-03752-A covers the written thesis, not a patent and not the computer program, which remains all rights reserved.",
  },
] as const;

export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PUBLIC_ANSWERS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ResQLink",
    description: RESQLINK_PLATFORM_SUMMARY,
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/resqlink-icon.png`,
    sameAs: [
      "https://www.facebook.com/resqlink.umak",
      "https://www.linkedin.com/company/resqlink",
      "https://twitter.com/ResQLinkPH",
      ...THESIS_PARTNER_SAME_AS,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "info@resqlink.org",
      availableLanguage: ["en", "fil"],
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "PH",
      addressRegion: "Metro Manila",
    },
    member: APP_AUTHORS.map((author) => ({
      "@type": "Person",
      name: author.surname,
      jobTitle: author.role,
      url: appAuthorHref(author),
    })),
  };
}

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "ResQLink",
    description: `Web client for ${RESQLINK_PLATFORM_SUMMARY} Live at ${WEB_APP_URL}.`,
    url: WEB_APP_URL,
    applicationCategory: "Emergency Management Software",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ResQLink",
    url: `${SITE_ORIGIN}/`,
    description: PUBLIC_ANSWERS[0].answer,
    publisher: {
      "@type": "Organization",
      name: "ResQLink",
      url: `${SITE_ORIGIN}/`,
    },
  };
}

function jsonLdScript(data: Record<string, unknown>) {
  const json = JSON.stringify(data, null, 2).replace(/^/gm, "      ");
  return `    <script type="application/ld+json">\n${json}\n    </script>`;
}

/** Static head blocks for index.html (excludes ScholarlyArticle). */
export function indexHeadJsonLdBlocks() {
  return [
    jsonLdScript(organizationSchema()),
    "",
    "    <!-- Additional JSON-LD for SoftwareApplication -->",
    jsonLdScript(softwareApplicationSchema()),
    "",
    jsonLdScript(webSiteSchema()),
    "",
    jsonLdScript(faqPageSchema()),
  ].join("\n");
}