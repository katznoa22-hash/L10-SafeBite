# L10-SafeBite: Product Requirements Document

| | |
|---|---|
| Course assignment | Lesson 10, Full Stack with Cloudflare (individual) |
| Student | Noa |
| Field of study | Technology Management |
| Repository | `L10-SafeBite` (private during development, public since 2026-12-26) |

## 1. Overview

SafeBite is a small full-stack demo around a future AI agent for intelligent
restaurant management and allergen identification. It consists of a Hebrew RTL
website, a serverless API that answers whether a dish contains nuts, and a
temporary tunnel demonstration.

All restaurant data is fictional. The demo must not be used for real allergy
decisions.

## 2. Repository structure

```
site/index.html     Website (B1, B3)
worker/worker.js    Cloudflare Worker API (B2)
local/hello.html    Tunnel demo page (B4)
screens/            Submission screenshots (B5)
diagram.md          Mermaid architecture diagram (B3)
README.md           Submission document (B5)
PRD.md              This plan
ai-usage.md         AI usage record
CLAUDE.md           Working instructions for the AI assistant
.gitignore          Excluded files
```

## 3. Stages

### B0: Project initialization
Verify tools and GitHub account, create the structure, `.gitignore`, this plan,
a private repository and the initial commit.

### B1: Personal agent card
- Single-page website in Hebrew, RTL.
- Title: "הסוכן שלי".
- Student nickname: נועה.
- Field: ניהול טכנולוגיה.
- Describes a future AI agent for intelligent restaurant management and allergen identification.
- Presents exactly three tools the agent will need.
- Embedded CSS and JavaScript; no external libraries.
- Responsive, mobile-first design.
- Deployed to Cloudflare Pages (`pages.dev`).

**Design:** brand SafeBite; headline "טעם איטלקי, בחירה חכמה"; warm cream background with olive, burgundy and gold; system serif and sans fonts; olive-branch SVG ornaments in the logo and section headings; a large landscape hero photo fading into the background; embedded Unsplash photos with one crop and colour treatment; SVG icons for the tools, the agent goals and the walnut on the buttons; scroll reveal that respects reduced motion.

Sections: hero, menu (three dish cards with 4:3 photos and "יש בזה אגוזים?" buttons, disabled until B3), "הסוכן שלי – SafeBite" (student line, description linking data management, automation and data-driven decisions to Technology Management, and three tool cards with SVG icons, each marked as a future capability: ingredient information database, smart allergen identification, personal recommendations subject to staff verification), disclaimer footer. Only the first name נועה appears on the site.

**Build order:** first built and reviewed locally; deployment only after the student's explicit approval.

**Done when:** the design is approved, and the public `pages.dev` URL loads correctly on desktop and mobile.

**Deployment (2026-12-23):** https://l10-safebite.pages.dev. The live page is byte-identical to `site/index.html`. Checked by the student on a physical iPhone on 2026-12-23, including all three dish responses (`screens/01-iphone-*.webp`).

### B2: Cloudflare Worker
- File: `worker/worker.js`.
- Three fictional Italian restaurant dishes.
- Endpoints `?dish=1`, `?dish=2`, `?dish=3`.
- JSON response with the dish name, a `nuts` boolean and a short Hebrew answer.
- Unknown dishes return a Hebrew error.
- Header `Access-Control-Allow-Origin: *`.
- Deployed to `workers.dev`.

**Done when:** all three endpoints and an unknown dish return the expected JSON from the public URL.

**Result (2026-12-23):** done. https://l10-safebite-api.safebite-demo.workers.dev passed the three dishes and eight invalid inputs. The account subdomain `safebite-demo` was chosen to contain no personal details.

### B3: Full stack integration
- The website displays the same three dishes.
- Each dish has a button labeled exactly "יש בזה אגוזים?".
- Each button performs a real `fetch` request to its Worker endpoint.
- The returned answer is shown next to the dish.
- `diagram.md` contains a Mermaid diagram of the architecture.

**Done when:** all three buttons work on the deployed website.

**Result (2026-12-23):** done. All three buttons were clicked on the public site; each made a cross-origin `GET` that returned 200 with `Access-Control-Allow-Origin: *`, with no console errors. Error state checked by blocking the API in the test browser.

Analysis: the page treats any failed or mismatched response as an error, so a failure can never read as "no nuts". Insight: the integration is simple technically; keeping dish data identical and accurate is the harder, organisational part.

### B4: Cloudflare Tunnel
- `local/hello.html` contains "You are now inside my laptop" and a live JavaScript clock.
- A local server runs on port 8080 and serves **only** the `local/` folder.
- The folder is exposed through a temporary Cloudflare Tunnel.
- Accessibility is verified, then the tunnel is shut down and unavailability is verified.

**Done when:** the page was reachable through the tunnel address and is unreachable after shutdown.

**Result (2026-12-23):** done. Reached from a desktop browser and from an iPhone over 4G; after the tunnel was stopped at 19:41:01 the address returned Error 1033 while localhost still answered; the server was then stopped.

Analysis: exposure lasted only while the tunnel process ran, and was limited to one folder. Insight: a temporary tunnel is quick for showing work, but it is not hosting; it depends on the laptop and offers no access control.

### B5: Documentation and submission
- `README.md` with both active public URLs.
- Technical explanations, analysis and insights.
- Tunnel address and time of the demonstration.
- One genuine issue encountered and its solution.
- What must never be exposed, and why.
- Accurate `ai-usage.md`.
- Five genuine screenshots in `screens/`:

| # | Content | Capture method |
|---|---|---|
| 01 | Public website on a real phone | Manual, by the student |
| 02 | Worker JSON response | Automatic where possible |
| 03 | Working button and its response | Automatic where possible |
| 04 | Local page accessed through the tunnel | Automatic where possible |
| 05 | Page unavailable after tunnel shutdown | Automatic where possible |

**Status (2026-12-26):** final audit completed and the repository made public. The personal submission PDF is handled outside the repository.

## 4. Project rules
- Free services only.
- Never fabricate screenshots or results.
- Never commit secrets or `cloudflared.exe`.
- Never close unrelated applications.
- Never expose the entire project directory.
- Capture genuine screenshots automatically wherever technically possible.
- Keep the repository private during development (published on 2026-12-26 after the final audit).
- Commit and push after every completed stage.
