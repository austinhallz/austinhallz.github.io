# CougarGeoSports

A BYU-themed daily geography game — five clues a day, tap where it happened.

## Run

```bash
PORT=3000 node server.js
```

No dependencies. Node 18+.

## Layout

```
server.js            zero-dependency HTTP server + JSON API
data/questions.js    the question bank (answer coords, story, source URL)
data/rounds.js       date-seeded round selection + distance scoring
data/scores.json     daily leaderboard (auto-created, plain JSON)
public/              static site (index, play, results, stats, archive, how-it-works)
public/js/           cg.js shared helpers, plus one script per page
```

## API

- `GET /api/meta` – today's date (America/Denver), 14-day archive range
- `GET /api/round?date=YYYY-MM-DD` – the five clues for a day (no answers)
- `POST /api/guess` `{date,id,lat,lng}` – returns distance, points, answer, story, source
- `POST /api/score` `{date,name,score}` – posts to the day's leaderboard
- `GET /api/leaderboard?date=YYYY-MM-DD` – top 50 scores

## Scoring

`points = round(100 * exp(-(km / 1200) ^ 0.9))` per question, multiplied by
`[1, 1, 2, 3, 3]` so a perfect day is 1,000. Keys never leave the server until
a guess is locked in.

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

Rounds are seeded from the date, so adding questions reshuffles future days only.
