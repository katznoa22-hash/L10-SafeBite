# L10-SafeBite

Individual university assignment, Lesson 10: Full Stack with Cloudflare.

- **Student:** Noa
- **Field of study:** Technology Management
- **Status:** all stages (B1 to B5) completed.
- **Repository:** public since 2026-12-26: https://github.com/katznoa22-hash/L10-SafeBite

## Public URLs

| Component | URL |
|---|---|
| Website (Cloudflare Pages) | https://l10-safebite.pages.dev |
| API (Cloudflare Worker) | https://l10-safebite-api.safebite-demo.workers.dev/?dish=1 |

## Overview: three ways of putting something online

| Part | Where it runs | Lifetime | Works with the laptop off |
|---|---|---|---|
| Website, `site/index.html` | Cloudflare Pages: static files served from Cloudflare's network | Permanent, until deleted | Yes |
| API, `worker/worker.js` | Cloudflare Workers: code that runs on each request | Permanent, until deleted | Yes |
| Demo page, `local/hello.html` | A server on the laptop, reached through a Quick Tunnel | Temporary; closed on 2026-12-23 | No |

Pages and Workers are *hosting*: a copy of the work lives on Cloudflare. A tunnel is only *access*: the file stays on the laptop and Cloudflare forwards requests to it.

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
| any other `dish` value, or none | 404 | | | המנה לא נמצאה. יש לבחור מנה 1, 2 או 3. |

Invalid inputs tested on the public URL: `4`, `0`, `abc`, empty, `01`, `constructor`, `__proto__` and a missing parameter.

The Worker reads only the `dish` parameter. It does not check the HTTP method or the path, so for example a `POST` or `/x?dish=1` gets the same kind of answer. This is acceptable for a read-only public demo; a real API would reject them.

Deployment:

```
npx wrangler@4 deploy worker/worker.js --name l10-safebite-api --compatibility-date 2026-12-01
```

## How the parts work together (B3)

See [diagram.md](diagram.md) for two sequence diagrams: the website and API, and the tunnel demonstration.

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

<div dir="rtl" lang="he">

### תובנה אישית

במהלך התרגיל הבנתי את ההבדל בין אתר המאוחסן בענן לבין שרת מקומי המחובר באמצעות מנהרה. הבדיקה שביצעתי מהטלפון באמצעות רשת סלולרית המחישה לי כיצד ניתן לגשת לדף שנמצא במחשב האישי שלי מכל מקום, וכיצד סגירת המנהרה מפסיקה את הגישה החיצונית, גם כשהשרת המקומי ממשיך לפעול.

</div>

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

| Tools: database and allergen detection | Tools: allergen detection and recommendations |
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

## Cloudflare Tunnel demonstration (B4)

[local/hello.html](local/hello.html) shows "You are now inside my laptop" and a live JavaScript clock. It was served from the laptop and opened from the internet through a temporary Cloudflare Quick Tunnel. **The tunnel and the local server are now closed.**

**Temporary address (no longer active):** `https://payment-numerical-agent-dimensions.trycloudflare.com/hello.html`

```
py -m http.server 8080 --bind 127.0.0.1          (run inside local/)
cloudflared tunnel --no-autoupdate --url http://127.0.0.1:8080
```

### Timeline (2026-12-23, Israel time, UTC+2)

| Time | Event |
|---|---|
| 18:57 | Local server running; first tunnel opened |
| 19:02 | Second tunnel opened (the first hostname did not resolve) |
| 19:13:42 | Third tunnel opened (the one used) |
| 19:30:04 | First successful request through the public address |
| 19:30:57 | Desktop screenshot through the tunnel |
| 19:39 | iPhone screenshot over 4G |
| 19:41:01 | Tunnel process stopped |
| 19:41:09 | Public address returns HTTP 530; localhost returns 200 |
| 19:44 | iPhone screenshot of Error 1033 over 4G |
| 19:46 | Local server stopped; nothing listens on port 8080 |

### iPhone over 4G: before and after closing the tunnel

| Tunnel open (19:39) | Tunnel closed (19:44) |
|---|---|
| <img src="screens/04-iphone-tunnel-page.webp" alt="iPhone: page served from the laptop" width="300"> | <img src="screens/05-iphone-tunnel-closed.webp" alt="iPhone: Cloudflare Error 1033" width="300"> |

The phone was on the mobile network, not on the laptop's Wi-Fi, so the page really was reached from outside. Safari shortens the address in the first picture to `.trycloudflare.com`; the full hostname appears in the second.

### Desktop captures

Through the tunnel:

![Page through the tunnel, with the address bar](screens/04-tunnel-local-page.png)

Public address after shutdown:

![Cloudflare Error 1033 after shutdown](screens/05-tunnel-closed.png)

Localhost at 19:42, tunnel already closed:

![The page on 127.0.0.1 after the tunnel was closed](screens/05-localhost-still-works.png)

### Why Error 1033 is expected

The tunnel works because `cloudflared` on the laptop opens an outbound connection to Cloudflare, and Cloudflare forwards visitors' requests over that connection. When the process stopped, Cloudflare still recognised the hostname but had no connected tunnel to forward to. It answered with error 1033 ("Cloudflare Tunnel error", HTTP 530). This is the evidence that the laptop is no longer reachable through that address. A Quick Tunnel address is not reused: a new run gets a new random name.

### Why localhost still worked

`127.0.0.1` is the laptop itself. A browser on the laptop talks to the Python server directly and never passes through Cloudflare. The web server and the tunnel are two separate processes, so stopping the tunnel only removed the outside route. The page stopped working locally only after the server was stopped as well.

### Security, analysis and insights

- **Only one folder was exposed.** The server was started inside `local/`, which holds one file, and listened on `127.0.0.1` only. Requests for other files (`CLAUDE.md`, `.git/config`, `..` paths) returned 404, and 400 or 404 through the tunnel.
- **A tunnel opens a door without changing the router.** No inbound port or firewall rule was needed. That is convenient and also a risk: whoever has the address can reach the service.
- **A Quick Tunnel is for demonstrations.** It has no login and no uptime guarantee, and HTTPS ends at Cloudflare, so Cloudflare can read the traffic. A real service needs a named tunnel with access control, or proper hosting.
- **The clock shows the visitor's time,** not the laptop's: JavaScript runs in the visitor's browser. The server only sends the file.
- **Compared with Pages and Workers,** which keep running with the laptop off, the tunnelled page existed only while the laptop, the server and the tunnel were all running.

## What must never be exposed, and why

| Never expose | Why |
|---|---|
| The whole project or user folder | A web server hands out any file under its folder, including `.git` (the full history) |
| Passwords, API keys, tokens, `.env` files | Whoever copies them can act as the owner; deleting the file later does not undo it, so they must be revoked |
| Personal documents and identifiers | A downloaded copy cannot be taken back |
| Local tools such as an MCP server or admin panel | They can run actions on the computer and often assume that only the local user can reach them |

## Issue encountered and solution

**Problem (B4).** `cloudflared` reported a registered connection and printed a public address, but the address could not be opened: the hostname did not exist in DNS.

**Diagnosis.** The request failed with "could not resolve host". Two public DNS services returned `NXDOMAIN` for the name while other Cloudflare names resolved, and the local server answered normally on `127.0.0.1`. So the fault was not in the page, the server or this computer's DNS cache, but in the publication of the tunnel's DNS record.

**Solution.** A second and then a third tunnel behaved the same way at first. When checked again at 19:19, the two earlier names did resolve, which showed that the records were delayed rather than missing. The third tunnel was therefore left open instead of restarted again, and its name resolved about 16 minutes after it was opened. The cause of the delay is not known.

**Lesson.** "The tunnel is connected" and "the address is reachable" are different checks; only a request from outside proves the second. Other issues met during the project are listed in [ai-usage.md](ai-usage.md).

See [PRD.md](PRD.md) for the project plan.
