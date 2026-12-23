# AI Usage Log

This log records only what actually happened.

| Date | Stage | Tool | What the AI did | What the student did |
|---|---|---|---|---|
| 2026-12-23 | B0 | Claude Code (Claude Sonnet 5.6) | Checked installed tools and the GitHub account, created the folder structure, `.gitignore`, `PRD.md`, `CLAUDE.md` and placeholder files, created the private repository and pushed the first commit. | Defined the assignment requirements, project name, stages and rules in the opening prompt. |
| 2026-12-23 | B1 | Claude Code (Claude Sonnet 5.6) | Searched Openverse for CC0 food photos and chose four; wrote the Hebrew copy, HTML, CSS, JavaScript and SVG logo and icons; embedded the photos; tested RTL, anchors, images, console errors and horizontal overflow in the built-in browser at 1366, 375 and 320 px; updated the documentation. | Set the concept, content, design requirements and dish names. Design review pending. |
| 2026-12-23 | B1 revision | Claude Code (Claude Sonnet 5.6) | Redesigned the page: landscape hero, larger headline, olive-branch SVG ornaments, walnut icon on the buttons, new icons and Technology Management text in "הסוכן שלי"; replaced all four photos with Unsplash photos; removed the surname from project documentation; re-tested at 1366, 900, 375 and 320 px. A reference image was mentioned but did not reach the assistant, so the written list was followed. | Reviewed the first design and wrote the 12-point change list. Reviewed and approved the new design. |
| 2026-12-23 | B1 agent section | Claude Code (Claude Sonnet 5.6) | Replaced the "הסוכן שלי" content with the student's exact Hebrew text, merged the separate tools section into it, added a "יכולת עתידית" label to each card, fixed icon alignment, tested at 1366, 375 and 320 px. | Wrote the Hebrew text and design requirements; reviewed and approved the result. |
| 2026-12-23 | B1 deployment | Claude Code (Claude Sonnet 5.6) | Started the Cloudflare login, created the Pages project, uploaded only `site/`, and checked that the live page is identical to the local file. | Approved the deployment and completed the Cloudflare login personally. |
| 2026-12-23 | B2 | Claude Code (Claude Sonnet 5.6) | Wrote `worker/worker.js`, checked the account for a `workers.dev` subdomain through the Cloudflare API, registered `safebite-demo`, deployed the Worker and tested it locally and publicly. | Specified the dishes and response rules; approved the deployment and chose the subdomain name. |
| 2026-12-23 | B3 | Claude Code (Claude Sonnet 5.6) | Added the `fetch` logic and loading, success and error states, redeployed the site, tested it in headless Edge, captured the screenshots, wrote `diagram.md` and the README explanations, analysis and insights. | Specified the integration, test and screenshot requirements. Review of the result pending. |

## Issues encountered

- **2026-12-23, B0:** GitHub rejected the first push with error `GH007` (the push would publish a private email address). Fix: set the GitHub `noreply` address as the commit author email for this repository only, amended the unpushed commit and pushed again.
- **2026-12-23, B1:** `wrangler login` failed twice: first it timed out waiting for approval, then it rejected a callback whose state value did not match the request (most likely an approval in a tab left over from the first attempt; not verified). Fix: closed the old tabs and ran the login again.
- **2026-12-23, B1:** `wrangler pages project create` delegated to Cloudflare Workers, failed with `Missing entry-point` and deployed nothing. The assignment requires Pages, so the project was created once with the `--force` flag named in the error message.
- **2026-12-23, B2:** the new account had no `workers.dev` subdomain, so the Worker had no address to deploy to (API error 10007). A subdomain is public and could be derived from personal details. Fix: registered the neutral name `safebite-demo` chosen by the student.
- **2026-12-23, B3:** right after redeploying, the main `pages.dev` address still served the previous version for a short time. Fix: waited and compared the live file with the local one before testing.
