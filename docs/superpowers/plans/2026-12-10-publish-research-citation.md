# Publish the ResQLink research citation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish the already-built landing and the IPOPHL citation page so https://resqlink.org/research/ shows registration 2026-03752-A and the corrected copyright notice.

**Architecture:** The citation is a static file at `public/research/index.html`, rewritten by `vercel.json` ahead of the SPA catch-all. The landing footer and homepage JSON-LD point at that URL. The landing redesign and the citation are one uncommitted tree on `feat/landing-frame`, so they ship as one pull request to `Iron-Mark/ResQLink-Web` `main`. `upstream` (`UMakLumen/ResQLinkWeb`) is stale and is not the publish target. Local `HEAD` and `origin/main` are both `54c002b`.

**Tech Stack:** Vite 6.4.6, React 18, TypeScript, Tailwind 4, Vitest 4. `npm run check` is `vitest run` then `vite build`. CI on pull requests to `main` runs `npm ci`, `npm audit --audit-level=high`, and `npm run check` on Node 24.

## Global Constraints

- Do not commit, push, or open a pull request until the user explicitly says so in the execution session. The ownership gate is already answered.
- No `Co-Authored-By` line. No force push. No `--no-verify`.
- Registration `2026-03752-A` is the class A writing. Issued 21 May 2026. Status Active. It is not a patent and it does not register the software.
- Authors and holders, registry spelling: Jam Emmanuel Arevalo Villarosa; Rallon Philip Amazona Tenorio; Mary Antoinette Piernes Cuizon; Mark Angelo Daet Siazon. CCIS is the degree home, not a copyright owner.
- Naming the authors does not permit copying. Copying or adapting the paper, source, or screens needs written permission from the copyright holders.
- Do not publish the manuscript. Do not add a PDF, a Google Drive link, or a `drive.google.com` URL.
- Do not add Join Waitlist, Early Access Benefits, an APK, `.apk`, or “Download App”.
- Web app URL stays `https://app.resqlink.org/`. Demo stays on the device and must never send a live SOS. A real emergency is 911. No public Android release.
- Do not edit the Flutter app, the portfolio, `LICENSE`, or `C:/Users/Admin/.cursor/plans/resqlink-landing-redesign.plan.md`.
- Do not print secrets or run `vercel env pull`.
- This page states the public record. It is not a legal opinion.
- Keep the five public answers in `src/content/discoverability.ts` unchanged.

## Ownership gate

Answered 2026-12-10 by the authors. The four authors are the copyright owners. CCIS is the college whose bachelor’s degree requirement the thesis fulfills. That role is not a copyright assignment, and the college is not a copyright owner. Do not add CCIS to `copyrightHolder`. Advisers stay off the holder list. A later written assignment would reopen this gate.

---

### Task 1: Lock the citation wording with a test

The page and `llms.txt` already contain the corrected sentences. This test stops a later edit from turning credit back into a licence.

**Files:**
- Create: `src/content/research-notice.test.ts`
- Test: `src/content/research-notice.test.ts`
- Read only: `public/research/index.html`, `public/llms.txt`, `index.html`, `public/sitemap.xml`, `vercel.json`

**Interfaces:**
- Consumes: the static files above. No new exports.
- Produces: a Vitest case named `research citation` that later tasks must keep passing.

- [ ] **Step 1: Write the test**

```ts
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
```

- [ ] **Step 2: Run the test**

Run: `npx vitest run src/content/research-notice.test.ts`

Expected: PASS. The wording is already on disk. If a sentence is missing, restore that sentence in the named file. Do not weaken the test.

- [ ] **Step 3: Do not commit yet**

An explicit commit request is still required. The ownership gate is already answered.

### Task 2: Scan the branch for claims that must not ship

**Files:**
- Read only: the `feat/landing-frame` working tree

**Interfaces:**
- Consumes: Task 1’s passing test
- Produces: a recorded scan with no forbidden hits

- [ ] **Step 1: Scan**

Run from the repo root:

```powershell
git grep -n -i -e "JOIN THE WAITLIST" -e "draws on" -e "Download App" -e "drive.google.com" -e ".apk" -e "Early Access Benefits" -- . ":(exclude)docs/superpowers/plans"
```

Expected: no matches. `git grep` searches tracked files only, so also scan untracked public files:

```powershell
Select-String -Path public/research/index.html, public/llms.txt, public/sitemap.xml, index.html, vercel.json -Pattern "JOIN THE WAITLIST","draws on","Download App","drive.google.com",".apk","Early Access Benefits"
```

Expected: no matches.

- [ ] **Step 2: Confirm the manuscript is absent**

```powershell
Get-ChildItem public -Recurse -Include *.pdf | Select-Object FullName
```

Expected: no rows.

### Task 3: Run the repository check

**Files:**
- Test: `src/content/discoverability.test.ts` and `src/content/research-notice.test.ts`

**Interfaces:**
- Consumes: Tasks 1 and 2
- Produces: a green `npm run check`

- [ ] **Step 1: Run the full check**

Run: `npm run check`

Expected: Vitest passes, including `public answers` and `research citation`, then `vite build` exits 0. The five answers stay exactly:

- What is ResQLink?
- Where do I open the web app?
- Does Demo send a real emergency request?
- Is there a public Android app?
- What should I do in a real emergency?

- [ ] **Step 2: Serve the built citation**

Run: `npx vite preview --port 3011 --strictPort`

Then request `http://127.0.0.1:3011/research/` and `http://127.0.0.1:3011/research`.

Expected: both responses are HTTP 200, the title contains `2026-03752-A`, and the body contains `Naming the authors does not permit copying`. Stop the preview when both pass.

### Task 4: Check the pages in a browser

**Files:** none

**Interfaces:**
- Consumes: the preview from Task 3, or `npm run dev -- --port 3010 --strictPort` if the preview was stopped
- Produces: notes that the landing and the citation page behave as specified

- [ ] **Step 1: Landing**

Open `/`. Click Dark, then Light. Follow footer Resources → Research Paper and Legal → Copyright notice.

Expected: Research Paper opens `/research/`. Copyright notice opens `/research/#notice`. No Join Waitlist control. Primary web-app links go to `https://app.resqlink.org/`.

- [ ] **Step 2: Citation page**

On `/research/`, read the first paragraph and the notice box.

Expected: class A, the four names, the IPOPHL search link for `2026-03752-A`, the sentence that credit does not permit copying, and the sentence that this is not a legal opinion. The page does not offer a manuscript download.

### Task 5: Commit only after both approvals

**Files:** the existing landing and citation files. Do not stage `docs/superpowers/plans/`. Do not stage `.env` or any PDF.

**Interfaces:**
- Consumes: the answered ownership gate, Tasks 1–4 green, and a user message that explicitly asks for the commit
- Produces: one commit on `feat/landing-frame`

- [ ] **Step 1: Review status and diff**

```powershell
git status -sb
git diff --stat
git log -5 --oneline
```

Expected: branch `feat/landing-frame`, parent remains `54c002b`, no secrets in the diff.

- [ ] **Step 2: Stage the product files**

```powershell
git add index.html public/llms.txt public/sitemap.xml public/research public/landing src vercel.json vite.config.ts
```

Leave `docs/superpowers/plans/` unstaged.

- [ ] **Step 3: Commit**

```powershell
git commit -m @"
Publish the landing frame and the IPOPHL research citation.

The class A record is public, credit is not a licence to copy, and the manuscript stays offline.
"@
```

- [ ] **Step 4: Verify**

```powershell
git status -sb
git log -1 --format="%s%n%b"
```

Expected: the subject is the line above, the body has no `Co-Authored-By`, and the plan file is still untracked.

### Task 6: Open the pull request

**Files:** none

**Interfaces:**
- Consumes: Task 5’s commit and an explicit request to push and open the PR
- Produces: a PR into `Iron-Mark/ResQLink-Web` `main`

- [ ] **Step 1: Push**

```powershell
git push -u origin HEAD
```

Expected: `feat/landing-frame` on `https://github.com/Iron-Mark/ResQLink-Web`. Do not push to `upstream`.

- [ ] **Step 2: Create the PR**

```powershell
gh pr create --repo Iron-Mark/ResQLink-Web --base main --title "Publish the landing frame and research citation" --body @"
## Summary
- Ships the landing frame already reviewed locally, including the footer links to the research page.
- Publishes IPOPHL copyright registration 2026-03752-A for the written paper. The record is class A, not a patent, and it does not register the software.
- States that naming the authors does not permit copying. The manuscript is not hosted.

## Test plan
- [ ] npm run check passes
- [ ] /research/ shows 2026-03752-A, the four holders, and the notice that credit is not a licence
- [ ] Footer Research Paper and Copyright notice land on that page
- [ ] No waitlist, APK, Drive, or manuscript link
- [ ] Web app links still go to https://app.resqlink.org/
- [ ] Landing light and dark screenshots attached
"@
```

Expected: a PR URL against `main`. CI `verify` must go green (`npm ci`, high audit, `npm run check`).

### Task 7: Confirm production after merge

**Files:** none

**Interfaces:**
- Consumes: the merged PR. Merging is a separate user approval. Do not merge in this plan.
- Produces: evidence that the live host serves the citation

- [ ] **Step 1: Wait until `main` contains the commit and Vercel has finished the production deployment for `resqlink-ph`.**

Do not run `vercel deploy --prod` unless the user asks after the git deployment did not update the host.

- [ ] **Step 2: Fetch the live pages**

```powershell
$r = Invoke-WebRequest https://resqlink.org/research/ -UseBasicParsing
$r.Content.Contains("2026-03752-A")
$r.Content.Contains("Naming the authors does not permit copying")
```

Expected: both expressions are `True`, and the title is the citation title rather than `ResQLink - AI-Powered Disaster Response & Community Resilience`.

Also fetch `https://resqlink.org/` and confirm the homepage contains `2026-03752-A`. Fetch `https://resqlink.org/sitemap.xml` and confirm `https://resqlink.org/research/`. Leave `https://app.resqlink.org/` unchanged.
