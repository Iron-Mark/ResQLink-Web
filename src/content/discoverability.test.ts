import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PUBLIC_ANSWERS } from "./discoverability";

const repositoryRoot = process.cwd();

describe("public answers", () => {
  const index = readFileSync(join(repositoryRoot, "index.html"), "utf8");
  const llms = readFileSync(join(repositoryRoot, "public/llms.txt"), "utf8");

  it("keeps each answer in the static page and the llms.txt file", () => {
    for (const item of PUBLIC_ANSWERS) {
      expect(index, item.question).toContain(item.question);
      expect(index, item.answer).toContain(item.answer);
      expect(llms, item.question).toContain(item.question);
    }
    expect(llms).toContain("https://app.resqlink.org/");
    expect(llms).toContain("https://resqlink.org/");
    expect(index).toContain('"@type": "FAQPage"');
    expect(index).toContain('"@type": "WebSite"');
  });
});
