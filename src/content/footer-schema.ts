import { APP_AUTHORS, appAuthorHref } from "./app-authors";
import { RESQLINK_PLATFORM_SUMMARY, THESIS_PARTNER_SAME_AS } from "./partners";
import {
  FOOTER_DISCOVER_LINKS,
  FOOTER_LEGAL_LINKS,
  FOOTER_NAV_COLUMNS,
  footerLinkAbsolute,
  type FooterLink,
} from "./footer-nav";
import { SITE_ORIGIN } from "./discoverability";

function footerItemList(name: string, links: FooterLink[]) {
  return {
    "@type": "ItemList",
    name,
    itemListElement: links.map((link, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: link.label,
      url: footerLinkAbsolute(link.href),
    })),
  };
}

/** Footer navigation + authors for answer engines (injected as JSON-LD). */
export function footerStructuredDataGraph() {
  const sameAs = [...FOOTER_DISCOVER_LINKS.map((link) => link.href), ...THESIS_PARTNER_SAME_AS];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "ResQLink",
        url: `${SITE_ORIGIN}/`,
        logo: `${SITE_ORIGIN}/resqlink-icon.png`,
        description: RESQLINK_PLATFORM_SUMMARY,
        sameAs,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "info@resqlink.org",
          availableLanguage: ["en", "fil"],
        },
        member: APP_AUTHORS.map((author) => ({
          "@type": "Person",
          name: author.surname,
          jobTitle: author.role,
          url: appAuthorHref(author),
        })),
      },
      ...FOOTER_NAV_COLUMNS.map((column) => footerItemList(column.title, column.items)),
      footerItemList("Discover", FOOTER_DISCOVER_LINKS),
      footerItemList("Legal", FOOTER_LEGAL_LINKS),
      {
        "@type": "ItemList",
        name: "ResQLink Authors",
        itemListElement: APP_AUTHORS.map((author, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${author.surname} — ${author.role}`,
          url: appAuthorHref(author),
        })),
      },
    ],
  };
}