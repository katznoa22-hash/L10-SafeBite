# L10-SafeBite

Individual university assignment, Lesson 10: Full Stack with Cloudflare.

- **Student:** Noa
- **Field of study:** Technology Management
- **Status:** B1, B2 and B3 done (2026-12-23). B4 (tunnel) and B5 (submission) are not started.

## Public URLs

| Component | URL |
|---|---|
| Website (Cloudflare Pages) | https://l10-safebite.pages.dev |
| API (Cloudflare Worker) | https://l10-safebite-api.safebite-demo.workers.dev/?dish=1 |

## Website (B1)

`site/index.html` is a single self-contained Hebrew RTL page (embedded CSS, JavaScript, SVG and photos; no libraries). To view it, open the file in a browser.

Sections: hero, menu with three fictional dishes, "הסוכן שלי – SafeBite" (description and three future AI tools), and a disclaimer footer. Each dish has a "יש בזה אגוזים?" button that asks the API; the page itself holds no allergen answers.

All restaurant data is fictional. Do not rely on it for real allergy decisions.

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

## API (B2)

Source: [worker/worker.js](worker/worker.js). Every response is JSON with `Access-Control-Allow-Origin: *`.

| Request | Status | `dish` | `nuts` | `answer` / `error` |
|---|---|---|---|---|
| `?dish=1` | 200 | פסטה פסטו | `true` | כן, יש במנה אגוזים. |
| `?dish=2` | 200 | פיצה מרגריטה | `false` | לא, אין במנה אגוזים. |
| `?dish=3` | 200 | עוגת שוקולד ואגוזים | `true` | כן, יש בעוגה אגוזים. |
| anything else | 404 | | | המנה לא נמצאה. יש לבחור מנה 1, 2 או 3. |

Invalid inputs tested on the public URL: `4`, `0`, `abc`, empty, `01`, `constructor`, `__proto__` and a missing parameter.

Deployment:

```
npx wrangler@4 deploy worker/worker.js --name l10-safebite-api --compatibility-date 2026-12-01
```

## How the parts work together (B3)

See the sequence diagram in [diagram.md](diagram.md).

1. Cloudflare Pages serves one static HTML file.
2. Clicking a button runs `fetch` to the Worker with the dish number.
3. The Worker looks the dish up and returns JSON.
4. The page shows the returned Hebrew answer under that dish.

Button states: **loading** (spinning walnut, dashed box), **success** (burgundy when the dish contains nuts, olive when it does not; the text carries the meaning, not only the colour) and **error** (amber, shown on network failure, an 8 second timeout, a non-200 status or unexpected data; the button stays usable).

## Analysis and insights

- **Two origins, so CORS matters.** The page is on `pages.dev` and the API on `workers.dev`. Without `Access-Control-Allow-Origin` the browser would hide the response from the page even though the Worker answered.
- **`*` is acceptable only because the data is public and fictional.** An API with private data or user accounts should allow specific origins and require authentication. CORS is enforced by browsers and does not stop other clients from calling the API.
- **A failed check must never look like "no nuts".** In an allergen tool the dangerous mistake is a false negative, so every failure shows an error. The page also rejects an answer whose dish name does not match the card.
- **Separating data from presentation.** A recipe change needs only a Worker deployment. The cost is that dish names now appear in two places and must stay identical.
- **Limits of the demo.** The data is hard-coded, there is no database, no staff verification and no handling of cross-contamination. A real system needs all of these.
- **Management view.** The free serverless tier removes server maintenance and fits a small restaurant prototype; the real effort would be keeping ingredient data accurate, which is a process and ownership question more than a technical one.

## Screenshots

### 01: Public website on a real iPhone (primary mobile evidence)

Taken by the student on a physical iPhone from https://l10-safebite.pages.dev. The files are unedited copies of the images as shared with the AI assistant (WebP).

#### The three dish responses

| Dish | Response shown on the phone | `nuts` |
|---|---|---|
| פסטה פסטו | כן, יש במנה אגוזים. | `true` |
| פיצה מרגריטה | לא, אין במנה אגוזים. | `false` |
| עוגת שוקולד ואגוזים | כן, יש בעוגה אגוזים. | `true` |

| Pesto pasta: contains nuts | Margherita pizza: no nuts | Chocolate walnut cake: contains nuts |
|---|---|---|
| <img src="screens/01-iphone-2-pasta-answer.webp" alt="iPhone: pesto pasta answer" width="240"> | <img src="screens/01-iphone-3-pizza-answer.webp" alt="iPhone: Margherita pizza answer" width="240"> | <img src="screens/01-iphone-4-cake-answer.webp" alt="iPhone: chocolate walnut cake answer" width="240"> |

#### The rest of the page

| Home | The agent |
|---|---|
| <img src="screens/01-iphone-1-home.webp" alt="iPhone: home screen" width="240"> | <img src="screens/01-iphone-5-agent-section.webp" alt="iPhone: agent description" width="240"> |

| Tools: ingredient database | Tools: personal recommendations |
|---|---|
| <img src="screens/01-iphone-6-tools-ingredients.webp" alt="iPhone: first two agent tools" width="240"> | <img src="screens/01-iphone-7-tools-recommendations.webp" alt="iPhone: last two agent tools" width="240"> |

## Automated captures

Captured automatically on 2026-12-23 from the public URLs, using Microsoft Edge with a temporary empty profile. The website images come from headless Edge with real mouse events and network requests.

### Worker JSON response
![Worker JSON response in the browser, with the address bar](screens/02-worker-json.png)

### The three buttons on the public website
| פסטה פסטו | פיצה מרגריטה | עוגת שוקולד ואגוזים |
|---|---|---|
| ![Pasta answer](screens/03-button-1-pasta.png) | ![Pizza answer](screens/03-button-2-pizza.png) | ![Cake answer](screens/03-button-3-cake.png) |

![All three answers together](screens/03-buttons-all.png)

### Public website on desktop (1366 × 850)
![Desktop view](screens/00-website-desktop.png)

### Supplementary: mobile browser **emulation** (390 × 844)
Not a physical phone; the iPhone screenshots above are the mobile evidence. Files: [top of page](screens/00-website-mobile-emulation.png), [pizza answer](screens/00-website-mobile-emulation-answer.png).

### Still required
- **04 and 05:** the tunnel demonstration (stage B4).

See [PRD.md](PRD.md) for the project plan. Full documentation is written in stage B5.
