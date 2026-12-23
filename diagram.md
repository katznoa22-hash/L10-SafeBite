# SafeBite: client-server interaction

What happens from opening the website to seeing an answer under a dish.

```mermaid
sequenceDiagram
    autonumber
    actor U as Visitor
    participant B as Browser (site/index.html)
    participant P as Cloudflare Pages<br/>l10-safebite.pages.dev
    participant W as Cloudflare Worker<br/>l10-safebite-api.safebite-demo.workers.dev

    U->>B: Open the website
    B->>P: GET /
    P-->>B: 200 text/html (one self-contained file)
    B->>B: Render the menu and enable the buttons

    U->>B: Click "יש בזה אגוזים?" on dish N
    B->>B: Loading state ("בודקים את המרכיבים…")
    B->>W: GET /?dish=N (fetch, cross-origin)

    alt N is 1, 2 or 3
        W-->>B: 200 JSON {dish, nuts, answer}<br/>Access-Control-Allow-Origin: *
        B->>B: Check that dish matches the card
        B-->>U: Show the Hebrew answer under the dish
    else Unknown dish
        W-->>B: 404 JSON {error}<br/>Access-Control-Allow-Origin: *
        B-->>U: Show a Hebrew error message
    else Network failure, 8 s timeout or unexpected data
        B-->>U: Show a Hebrew error message, button stays usable
    end
```

Pages only serves a static file. The dish data lives in the Worker, so the page itself contains no allergen answers.
