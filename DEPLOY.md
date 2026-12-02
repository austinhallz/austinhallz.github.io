# Putting CougarGeoSports on its own domain

`cougargeosports.com` has to be owned and routed by you — a domain cannot be created from this
instance, and there is no free `.com`. Below: what *is* free, then the three ways to attach a name.

Domain status checked 2026-12-02 (RDAP): **available** — `cougargeosports.com`,
`cougargeosports.app`, `cougargeo.com`, `cougargeo.app` (~$10–12/year at Cloudflare Registrar,
Porkbun, or Namecheap).

---

## Free names that actually exist

| Name | Cost | Catch |
|---|---|---|
| `cougargeosports.pp.ua` | free forever (renew annually) | NIC.UA signup + SMS verification; real registrable domain, works with Cloudflare |
| `cougargeosports.is-a.dev` | free | GitHub pull request approved in days; it is a **subdomain**, so it can only point at an external host (Render/Netlify/Vercel), not at this instance |
| `cougargeosports.eu.org` | free | request queue measured in weeks-to-months |
| `cougargeosports.onrender.com`, `.netlify.app`, `.pages.dev` | free | still a subdomain of the host, but you pick the name and it works today |

A `.com`/`.app` is never free. If "normal" means *bare* `cougargeosports.com`, budget ~$10/year;
if it means "not a random hash", a free subdomain above does the job.

---

## Option A — keep it running here, point a domain at it (no migration)

Works with any domain you control, free with Cloudflare.

1. Get the domain and add it to Cloudflare (free plan); switch the registrar's nameservers to the
   two Cloudflare gives you.
2. Cloudflare dashboard → **Workers & Pages → Create → Worker** → paste the code below → **Deploy**.
3. Worker → **Settings → Domains & Routes → Add → Custom domain** → `cougargeosports.com`.
4. Open `https://cougargeosports.com` — it proxies to the live app.

```js
// worker.js — reverse proxy for cougargeosports.com
const TARGET = "https://f17f06bb043136e1bd8c.agent37.app";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const upstream = new URL(url.pathname + url.search, TARGET);
    const res = await fetch(new Request(upstream, request));
    const headers = new Headers(res.headers);
    // a daily game must never serve a cached round from the edge
    headers.set("cache-control", "no-store");
    return new Response(res.body, { status: res.status, headers });
  }
};
```

Every URL inside the app is relative, so nothing else needs changing. Verified: pages, `/api/*` and
CSS all survive an origin rewrite.

**Trade-off:** the Agent37 link must stay alive. If this instance is migrated the link changes —
update `TARGET`.

### Agent37's own custom-domain API (why it doesn't replace the Worker here)

The platform *can* host a domain natively: `POST https://api.agent37.com/v1/domains` with a
workspace key returns two nameservers; delegate the domain to them and every platform URL mirrors
under it. Limits from the docs (2026-12): paid workspaces only (total top-ups of $50), up to 10
domains, registrable domains only (subdomains return `400`), and the whole domain's DNS is delegated
so it can't carry anything else. The catch for this use case: it mirrors URLs *under a subdomain* —
`https://<port-hostname>.cougargeosports.com` — so the bare apex still isn't the game. The Worker is
what puts the game on the bare domain.

---

## Option B — host it yourself (independent of this instance)

The app is a zero-dependency Node server (`node server.js`, no `npm install`), so it runs anywhere.

**Render (free tier):**
1. Push `/home/node/cougargeo` to a GitHub repo.
2. Render → New → **Web Service** → pick the repo → runtime Node → build command blank →
   start command `node server.js`.
3. Service → **Settings → Custom Domains → Add** the domain, then create the CNAME/A records Render
   shows (keep Cloudflare records **DNS only**, not proxied — the host issues its own certificate).
4. Free instances sleep after ~15 min idle; the first load takes ~30–50s.

**Fly.io / Railway:** a `Dockerfile` is included — `fly launch`, or point Railway at the repo.
`PORT` is read from the environment.

**Data note:** the daily leaderboard is `data/scores.json`. On an ephemeral filesystem it resets on
every deploy/idle-restart — attach a persistent volume, or swap the two handlers in `server.js`
(`/api/score`, `/api/leaderboard`) for a small database if that matters.

---

## Either way

- No absolute URLs are baked into the app (share cards use `location.origin`), so the domain works.
- **Apex vs `www`:** decide which one people will type (`cougargeosports.com` or
  `www.cougargeosports.com`). 301 the other — serving both duplicates the game and splits the leaderboard.
- **Verify after DNS lands** (minutes, occasionally hours):
  `curl -sI https://cougargeosports.com/` → 200 · `curl -s https://cougargeosports.com/api/meta` →
  real JSON · fetch `/css/app.css` through the domain too, which proves relative assets survive the hop.
