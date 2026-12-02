# CougarGeoSports

A BYU-themed daily geography game — five clues a day, tap where it happened.

**Live:** https://austinhallz.github.io — static build, no server required.
A dynamic build with a shared daily leaderboard also runs here: `node server.js`.

## Two ways to run it

### Static (GitHub Pages — what the live site is)

```bash
node build-static.js      # writes ./dist  (question bank bundled into js/data.js)
./deploy.sh               # builds and force-pushes ./dist to the gh-pages branch
```

GitHub Pages serves the `gh-pages` branch. Scores live in `localStorage`, so the leaderboard is
per-browser rather than shared — that is the trade-off for having no server.

### Dynamic (Node, shared leaderboard)

```bash
PORT=3000 node server.js
```

No dependencies. Node 18+. Adds a real leaderboard (`data/scores.json`) and keeps answers off the
client until a guess is locked in.

## Layout

```
server.js              zero-dependency HTTP server + JSON API
build-static.js        static exporter for GitHub Pages
deploy.sh              build + publish to gh-pages
static/static-api.js   in-browser stand-in for the API (only in the static build)
data/questions.js      the question bank (answer coords, story, source URL)
data/rounds.js         date-seeded round selection + distance scoring
public/                the site (index, play, results, stats, archive, how-it-works)
```

## API (dynamic build)

- `GET /api/meta` – today's date (America/Denver), 14-day archive range
- `GET /api/round?date=YYYY-MM-DD` – the five clues for a day (no answers)
- `POST /api/guess` `{date,id,lat,lng}` – distance, points, answer, story, source
- `POST /api/score` `{date,name,score}` – posts to the day's leaderboard
- `GET /api/leaderboard?date=YYYY-MM-DD` – top 50 scores

The static build answers the same five endpoints locally from `js/data.js`.

## Scoring

`points = round(100 * exp(-(km / 1200) ^ 0.9))` per question, multiplied by `[1, 1, 2, 3, 3]`,
so a perfect day is 1,000.

## Adding questions

Append to `data/questions.js`:

```js
{
  id: 'unique-id',
  kind: 'sports' | 'culture',
  cat: 'Football' | 'Basketball' | 'Other sports' | 'Campus' | 'Culture',
  prompt: 'The clue. Never name the place.',
  place: 'City, State',
  lat: 0, lng: 0,
  story: 'What happened, in 2–3 sentences.',
  src: 'https://source.url',
  srcLabel: 'Short source name'
}
```

Rounds are seeded from the date, so adding questions reshuffles future days only. Rebuild and
`./deploy.sh` to publish.

## Custom domain

Point a domain here and let GitHub Pages serve it:

1. DNS: `CNAME` for the subdomain → `austinhallz.github.io`.
2. `CUSTOM_DOMAIN=cougargeosports.example ./deploy.sh` (writes the `CNAME` file).
3. Repo → Settings → Pages → set the custom domain, tick **Enforce HTTPS**.
