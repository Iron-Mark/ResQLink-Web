import { footerStructuredDataGraph } from "../content/footer-schema";

export function FooterStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(footerStructuredDataGraph()) }}
    />
  );
}