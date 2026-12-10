/**
 * SEO Utilities for Managing Meta Tags and Structured Data
 */

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: "website" | "article" | "product";
  author?: string;
  publishedDate?: string;
  modifiedDate?: string;
}

/**
 * Update document title and meta tags for SEO
 */
export const updateSEO = (config: SEOConfig) => {
  const {
    title,
    description,
    keywords,
    image = "https://resqlink.org/resqlink-icon.png",
    url = typeof window !== "undefined"
      ? window.location.href
      : "https://resqlink.org",
    type = "website",
    author = "ResQLink",
  } = config;

  // Update title
  document.title = title;
  updateOrCreateLink("canonical", url);

  // Update meta tags
  updateOrCreateMetaTag("description", description);
  if (keywords) updateOrCreateMetaTag("keywords", keywords);

  // Open Graph
  updateOrCreateMetaTag("og:title", title, "property");
  updateOrCreateMetaTag("og:description", description, "property");
  updateOrCreateMetaTag("og:image", image, "property");
  updateOrCreateMetaTag("og:url", url, "property");
  updateOrCreateMetaTag("og:type", type, "property");

  // Twitter
  updateOrCreateMetaTag("twitter:title", title, "name");
  updateOrCreateMetaTag("twitter:description", description, "name");
  updateOrCreateMetaTag("twitter:image", image, "name");
  updateOrCreateMetaTag("twitter:card", "summary", "name");
  updateOrCreateMetaTag("og:image:alt", "ResQLink icon", "property");

  // Article specific
  if (config.publishedDate) {
    updateOrCreateMetaTag("article:published_time", config.publishedDate, "property");
  }
  if (config.modifiedDate) {
    updateOrCreateMetaTag("article:modified_time", config.modifiedDate, "property");
  }
  if (author) {
    updateOrCreateMetaTag("article:author", author, "property");
  }
};

const updateOrCreateLink = (rel: string, href: string) => {
  let tag = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!tag) {
    tag = document.createElement("link");
    tag.rel = rel;
    document.head.appendChild(tag);
  }
  tag.href = href;
};

const updateOrCreateMetaTag = (
  name: string,
  content: string,
  type: "name" | "property" = "name"
) => {
  let tag = document.querySelector(
    `meta[${type}="${name}"]`
  ) as HTMLMetaElement;

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(type, name);
    document.head.appendChild(tag);
  }

  tag.content = content;
};

/**
 * Add JSON-LD structured data to the page
 */
export const addStructuredData = (data: Record<string, any>) => {
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
};

/**
 * Generate breadcrumb structured data
 */
export const generateBreadcrumbSchema = (
  breadcrumbs: Array<{ name: string; url: string }>
) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
};

/**
 * Default SEO configuration for pages
 */
export const DEFAULT_SEO = {
  home: {
    title: "ResQLink - AI-Powered Disaster Response & Community Resilience",
    description:
      "Transform disaster response with AI-powered intelligence. ResQLink empowers communities with offline-first technology and intelligent coordination for emergency management.",
    keywords:
      "disaster response, emergency management, AI triage, community resilience, Philippines, emergency coordination",
    url: "https://resqlink.org/",
  },
  termsAndConditions: {
    title: "Waitlist & Beta Tester Terms and Conditions - ResQLink",
    description:
      "Archived ResQLink beta terms. This site has no waitlist enrollment and no public Android release. The dashboard demo uses simulated data.",
    keywords: "terms and conditions, privacy policy, beta testing, waitlist",
    url: "https://resqlink.org/terms-and-conditions",
  },
};
