# Engagement Invitation — Gasser & Habiba

A single-page digital invitation for the engagement of Gasser & Habiba (جاسر & حبيبة) on **Saturday, 26 December 2026, 7:00 PM**.

## Features

- **Curtain opening** intro that reveals the invitation
- **Hero, invitation message, event details, closing and location** sections with Motion animations (respects the user's reduced-motion setting)
- **Live countdown** to the event
- **Add to calendar** — downloads an `.ics` file for the event
- **Location** link to Google Maps
- **Background music** — plays a Spotify track from 0:19, with an HTML5 audio preview as fallback; starts on the first interaction if the browser blocks autoplay

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · Motion · lucide-react

## Getting started

**Prerequisites:** Node.js 20+

```bash
npm install
npm run dev       # http://localhost:3000
```

No environment variables are needed to run the site.

## Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the dev server on port 3000 |
| `npm run build`   | Production build into `dist/`     |
| `npm run preview` | Preview the production build      |
| `npm run lint`    | Type-check with `tsc --noEmit`    |

## Project structure

```
src/
  App.tsx                             Page layout and curtain reveal state
  components/                         One component per section (Hero, EventDetails, Location, …)
  contexts/BackgroundMusicContext.tsx Spotify embed + audio fallback
  utils/calendar.ts                   .ics calendar invite generator
  assets/images/                      Section imagery
```

## Customizing the event

| What              | Where |
| ----------------- | ----- |
| Countdown target  | `TARGET_DATE_MS` in [CountdownTimer.tsx](src/components/CountdownTimer.tsx) |
| Calendar invite   | [calendar.ts](src/utils/calendar.ts) |
| Map location      | `GOOGLE_MAPS_URL` in [LocationSection.tsx](src/components/LocationSection.tsx) |
| Song & start time | `SPOTIFY_TRACK_URI`, `SPOTIFY_PREVIEW_AUDIO_URL`, `SONG_START_SECONDS` in [BackgroundMusicContext.tsx](src/contexts/BackgroundMusicContext.tsx) |
| Names & text      | The section components in [src/components](src/components) |

When changing the date, keep the countdown, the calendar invite and the section text in sync.

## Deployment

The site is deployed to GitHub Pages at https://taha-khaled.github.io/engagement-invitation/ by the [deploy workflow](.github/workflows/deploy.yml) on every push to `main` (it can also be run manually from the Actions tab).

One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

The site is served from the `/engagement-invitation/` subpath, set by `base` in [vite.config.ts](vite.config.ts). If the repo is renamed or the site moves to a custom domain, update `base` to match. Import images in components rather than hardcoding `/src/...` paths so they get the correct prefix.
