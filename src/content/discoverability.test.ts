import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { THESIS_PARTNER_FACEBOOK } from "./partners";
import { PUBLIC_ANSWERS, faqPageSchema } from "./discoverability";

const repositoryRoot = process.cwd();

describe("public answers", () => {
  const index = readFileSync(join(repositoryRoot, "index.html"), "utf8");
  const llms = readFileSync(join(repositoryRoot, "public/llms.txt"), "utf8");

  it("keeps each answer in the static page and the llms.txt file", () => {
    const schema = JSON.stringify(faqPageSchema());
    for (const item of PUBLIC_ANSWERS) {
      expect(index, item.question).toContain(item.question);
      expect(index, item.answer).toContain(item.answer);
      expect(schema).toContain(item.question);
      expect(schema).toContain(item.answer);
      expect(llms, item.question).toContain(item.question);
    }
    expect(llms).toContain("https://app.resqlink.org/");
    expect(llms).toContain("https://resqlink.org/");
    expect(index).toContain('"@type": "FAQPage"');
    expect(index).toContain('"@type": "WebSite"');
  });

  it("publishes thesis partner Facebook links in partners and footer blurb", () => {
    const blurb = readFileSync(join(repositoryRoot, "src/components/FooterThesisBlurb.tsx"), "utf8");
    const partners = readFileSync(join(repositoryRoot, "src/content/partners.ts"), "utf8");
    for (const href of Object.values(THESIS_PARTNER_FACEBOOK)) {
      expect(partners).toContain(href);
    }
    expect(blurb).toContain("THESIS_PARTNER_FACEBOOK");
    expect(blurb).toContain("CCIS_ACADEMIC_URL");
  });

  it("publishes the Facebook and LinkedIn pages", () => {
    const footerNav = readFileSync(join(repositoryRoot, "src/content/footer-nav.ts"), "utf8");
    for (const url of [
      "https://www.facebook.com/resqlink.umak",
      "https://www.linkedin.com/company/resqlink",
    ]) {
      expect(index).toContain(url);
      expect(llms).toContain(url);
      expect(footerNav).toContain(url);
    }
    expect(index).toContain('rel="me" href="https://www.facebook.com/resqlink.umak"');
    expect(index).toContain('rel="me" href="https://www.linkedin.com/company/resqlink"');
  });
});
