import { faqPageSchema } from "../content/discoverability";

export function FaqStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema()) }}
    />
  );
}