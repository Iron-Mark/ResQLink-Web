import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { indexHeadJsonLdBlocks } from "../src/content/discoverability";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const indexPath = path.join(root, "index.html");
const html = fs.readFileSync(indexPath, "utf8");

const markerStart = "    <!-- JSON-LD Structured Data -->";
const scholarlyType = '"@type": "ScholarlyArticle"';

const start = html.indexOf(markerStart);
const scholarlyAt = html.indexOf(scholarlyType);
const end =
  scholarlyAt === -1
    ? -1
    : html.lastIndexOf('<script type="application/ld+json">', scholarlyAt);
if (start === -1 || end === -1 || end <= start) {
  throw new Error("Could not locate JSON-LD region in index.html");
}

const block = `${markerStart}\n${indexHeadJsonLdBlocks()}\n    \n`;
const next = html.slice(0, start) + block + html.slice(end);
fs.writeFileSync(indexPath, next);
console.log("Synced Organization, SoftwareApplication, WebSite, and FAQ JSON-LD to index.html");