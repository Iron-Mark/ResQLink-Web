import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const repositoryRoot = process.cwd();
const publicUrlFiles = [
  "README.md",
  "index.html",
  "public/robots.txt",
  "public/sitemap.xml",
  "src/components/AppAvailabilitySection.tsx",
  "src/utils/availability.ts",
  "src/components/HeroSection.tsx",
  "src/components/Navigation.tsx",
  "src/utils/seo.ts",
  "public/llms.txt",
];

describe("deployment configuration", () => {
  it("advertises the live ResQLink hosts", () => {
    for (const relativePath of publicUrlFiles) {
      const source = readFileSync(join(repositoryRoot, relativePath), "utf8");
      expect(source, relativePath).not.toMatch(/https:\/\/web\.resqlink\.org/i);
      expect(source, relativePath).not.toMatch(
        /https:\/\/resqlink-(?:ph|app)\.vercel\.app/i
      );
    }

    const index = readFileSync(join(repositoryRoot, "index.html"), "utf8");
    expect(index).toContain('href="https://resqlink.org/"');

    const availability = readFileSync(
      join(repositoryRoot, "src/utils/availability.ts"),
      "utf8"
    );
    expect(availability).toContain("https://app.resqlink.org/");
  });

  it("ships the public icon and Vercel SPA rewrite", () => {
    expect(
      existsSync(join(repositoryRoot, "public/resqlink-icon.png"))
    ).toBe(true);

    const vercel = JSON.parse(
      readFileSync(join(repositoryRoot, "vercel.json"), "utf8")
    );
    expect(vercel.outputDirectory).toBe("build");
    expect(vercel.rewrites).toContainEqual({
      source: "/(.*)",
      destination: "/index.html",
    });
  });
});
