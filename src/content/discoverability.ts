import { WEB_APP_URL } from "../utils/availability";

export const SITE_ORIGIN = "https://resqlink.org";

export const PUBLIC_ANSWERS = [
  {
    question: "What is ResQLink?",
    answer:
      "ResQLink is a disaster-response platform from a University of Makati thesis, developed with UMak KALASAG DRRM. It is for citizens, rescuers, and local government units.",
  },
  {
    question: "Where do I open the web app?",
    answer: `The web app is at ${WEB_APP_URL} This landing page is ${SITE_ORIGIN}/.`,
  },
  {
    question: "Does Demo send a real emergency request?",
    answer:
      "No. Demo on the web app stays on the device and does not send a live SOS. The dashboard preview on this page uses simulated data and cannot request emergency assistance.",
  },
  {
    question: "Is there a public Android app?",
    answer: "No. There is no public Android release.",
  },
  {
    question: "What should I do in a real emergency?",
    answer:
      "Contact 911 or your local responders. ResQLink is not a substitute for emergency services.",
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
