# L10-SafeBite

Individual university assignment, Lesson 10: Full Stack with Cloudflare.

- **Student:** Noa
- **Field of study:** Technology Management
- **Status:** B1 done: the website is deployed to Cloudflare Pages (2026-12-23). B2: the Worker is written and tested locally, not deployed yet.

## Public URLs

| Component | URL |
|---|---|
| Website (Cloudflare Pages) | https://l10-safebite.pages.dev |
| API (Cloudflare Worker) | Not deployed yet |

## Website (B1)

`site/index.html` is a single self-contained Hebrew RTL page (embedded CSS, JavaScript, SVG and photos; no libraries). To view it, open the file in a browser.

Sections: hero, menu with three fictional dishes, "הסוכן שלי – SafeBite" (description and three future AI tools), and a disclaimer footer. The nut buttons are disabled until stage B3; the page holds no allergen answers.

### Photo credits
All photos are illustrative, used under the [Unsplash License](https://unsplash.com/license), and embedded as base64. The licence statement was checked on each photo page on 2026-12-23.

| Use | Source |
|---|---|
| Hero | https://unsplash.com/photos/29aTVHQMNpw |
| Pesto pasta | https://unsplash.com/photos/n56ZKeW9bVM |
| Margherita pizza | https://unsplash.com/photos/x00CzBt4Dfk |
| Chocolate walnut cake | https://unsplash.com/photos/YsgHMllRWxc |

Deployment (only the `site/` folder is uploaded):

```
npx wrangler@4 pages deploy site --project-name l10-safebite --branch main
```

See [PRD.md](PRD.md) for the project plan. Full documentation is written in stage B5.
