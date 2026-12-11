import { describe, expect, it } from "vitest";
import { footerStructuredDataGraph } from "./footer-schema";
import { FOOTER_DISCOVER_LINKS, footerLinkAbsolute } from "./footer-nav";

describe("footer structured data", () => {
  it("lists every discover URL with absolute navigation links for crawlers", () => {
    const graph = footerStructuredDataGraph();
    const payload = JSON.stringify(graph);
    for (const { href } of FOOTER_DISCOVER_LINKS) {
      expect(payload).toContain(href);
    }
    expect(payload).toContain(footerLinkAbsolute("/#faq"));
    expect(payload).toContain('"@type":"Organization"');
    expect(graph["@graph"].length).toBeGreaterThanOrEqual(6);
  });
});