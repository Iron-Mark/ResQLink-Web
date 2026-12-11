export type AppAuthor = {
  surname: string;
  role: string;
  portfolioUrl?: string;
  linkedInUrl: string;
};

/** Prefer portfolio when listed; otherwise LinkedIn. */
export function appAuthorHref(author: AppAuthor): string {
  return author.portfolioUrl ?? author.linkedInUrl;
}

/** Thesis authors — roles from the ResQLink app About screen. */
export const APP_AUTHORS: AppAuthor[] = [
  {
    surname: "Villarosa",
    role: "Project Leader & Developer",
    portfolioUrl: "https://www.jamthedev.com/",
    linkedInUrl: "https://www.linkedin.com/in/jamthedev2004/",
  },
  {
    surname: "Siazon",
    role: "UI/UX Designer & Developer",
    portfolioUrl: "https://marksiazon.dev/",
    linkedInUrl: "https://www.linkedin.com/in/mark-siazon/",
  },
  {
    surname: "Tenorio",
    role: "QA & Researcher",
    linkedInUrl: "https://www.linkedin.com/in/rallonphilliptenorio/",
  },
  {
    surname: "Cuizon",
    role: "QA & Researcher",
    linkedInUrl: "https://www.linkedin.com/in/mary-antoinette-cuizon-6aaa10370/",
  },
];