import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (path: string) => readFileSync(join(root, path), "utf8");

describe("research citation", () => {
  const page = read("public/research/index.html");
  const llms = read("public/llms.txt");
  const home = read("index.html");
  const sitemap = read("public/sitemap.xml");
  const vercel = read("vercel.json");

  it("cites the class A registration and refuses a copy licence", () => {
    for (const file of [page, llms, home]) {
      expect(file).toContain("2026-03752-A");
      expect(file).toContain("does not register the software");
    }
    expect(page).toContain("Naming the authors does not permit copying");
    expect(page).toContain("It is not a legal opinion.");
    expect(page).toContain("Jam Emmanuel Arevalo Villarosa");
    expect(page).toContain("Rallon Philip Amazona Tenorio");
    expect(page).toContain("Mary Antoinette Piernes Cuizon");
    expect(page).toContain("Mark Angelo Daet Siazon");
    expect(page).toContain("The college is not a copyright owner.");
    expect(llms).toContain("The college is not a copyright owner.");
    expect(llms).toContain("Naming the authors does not permit copying");
    expect(home).not.toContain("draws on");
    expect(page).not.toContain("draws on");
    expect(llms).not.toContain("draws on");
  });

  it("publishes the citation URL ahead of the SPA rewrite and omits a manuscript", () => {
    expect(sitemap).toContain("https://resqlink.org/research/");
    const rewrites = JSON.parse(vercel).rewrites as { source: string; destination: string }[];
    expect(rewrites[0]).toEqual({ source: "/research", destination: "/research/index.html" });
    expect(rewrites[1]).toEqual({ source: "/research/", destination: "/research/index.html" });
    expect(rewrites.at(-1)?.source).toBe("/(.*)");
    for (const file of [page, llms, home, sitemap]) {
      expect(file.toLowerCase()).not.toContain("drive.google.com");
      expect(file.toLowerCase()).not.toContain(".apk");
      expect(file).not.toContain("JOIN THE WAITLIST");
    }
  });
});
