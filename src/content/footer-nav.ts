import { WEB_APP_URL } from "../utils/availability";
import { SITE_ORIGIN } from "./discoverability";

export type FooterLink = { label: string; href: string };

export const FOOTER_NAV_COLUMNS: { title: string; items: FooterLink[] }[] = [
  {
    title: "Navigation",
    items: [
      { label: "Features", href: "/#features" },
      { label: "Mesh Network", href: "/#mesh" },
      { label: "Platform", href: "/#platforms" },
      { label: "SDG Impact", href: "/#impact" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Web App", href: WEB_APP_URL },
      { label: "Simulated Demo", href: "/#dashboard" },
      { label: "FAQ", href: "/#faq" },
      { label: "Research Paper", href: "/research/" },
    ],
  },
];

export const FOOTER_DISCOVER_LINKS: FooterLink[] = [
  { label: "Facebook Page", href: "https://www.facebook.com/resqlink.umak" },
  { label: "LinkedIn Page", href: "https://www.linkedin.com/company/resqlink" },
  { label: "ResQLink — Case Study", href: "https://marksiazon.dev/projects/resqlink" },
];

export const FOOTER_LEGAL_LINKS: FooterLink[] = [
  { label: "Archived Beta Terms", href: "/terms-and-conditions" },
  { label: "Copyright notice", href: "/research/#notice" },
];

/** Canonical absolute URL for JSON-LD and crawlers. */
export function footerLinkAbsolute(href: string): string {
  if (href.startsWith("http")) return href;
  return `${SITE_ORIGIN}${href.startsWith("/") ? href : `/${href}`}`;
}