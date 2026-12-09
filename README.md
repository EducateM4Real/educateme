# EducateMe: How Systems Work

Animated diagrams that follow one request at a time through common systems.

- `index.html`: overview with three diagrams (life of a database query, Kubernetes, SAML single sign-on), linking to the series pages
- `containers.html`: container orchestration series (Docker, Kubernetes), with deep dives in `docker-deep.html` and `kubernetes-deep.html`
- `databases.html`: a six-chapter database series, from basics to scale
  1. Tables, keys and joins
  2. Indexes: from scan to seek
  3. The life of a query
  4. Transactions and ACID
  5. Replication
  6. Sharding
- `auth.html`: a six-chapter series on authentication and authorization
  1. Passwords, sessions and cookies
  2. JSON Web Tokens
  3. OAuth 2.0: delegated access
  4. OpenID Connect
  5. SAML single sign-on
  6. Access control: RBAC, ABAC and policy engines

  Each chapter has a deep-dive page (`auth-sessions.html`, `auth-jwt.html`, `auth-oauth.html`, `auth-oidc.html`, `auth-saml.html`, `auth-access.html`) with 3–4 more diagrams, reference tables, code samples and sources.

Open any HTML file in a browser. There is no build step and no dependencies apart from a Google Font.

## Files

| File | Purpose |
|---|---|
| `data.js` | Every diagram's nodes, zones and steps, in `window.DIAGRAMS` |
| `engine.js` | Draws and animates any `.fig[data-k]` on the page |
| `diagrams.css` | Shared look: survey-map colours, light and dark themes |

## Adding a diagram

1. Add an entry to `window.DIAGRAMS` in `data.js`:
   - `zones`: background regions `{x, y, w, h, t}` in a 720×440 viewBox (add `end:1` to right-align the title)
   - `nodes`: boxes `{x, y, w, h, t, s}` (title, subtitle)
   - `init`: optional starting node states, e.g. `{s4: 'off'}`
   - `steps`: `{a, b, m, h, p}` = from node, to node, message on the token, step title, explanation.
     Optional `also: [[a, b, m], ...]` sends parallel tokens; `mark: {id: 'bad'|'warn'|'lead'|'off'|''}` changes node states from that step on.
     `{ph: 'Heading'}` starts a new phase in the step list.
2. Add a `<section>` containing `<div class="card fig" data-k="yourKey">` (copy an existing section).
