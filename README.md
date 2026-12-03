# Sidelyn

Sidelyn is a multi-sport player discovery and tracking MVP built with **Next.js App Router** and React.

## Run locally

1. Install Node.js (LTS).
2. In this directory, run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Run `npm run dev` and open http://localhost:3000.

## Current structure

- `app/page.js` — the single Sidelyn application interface.
- `app/globals.css` — shared responsive design system.
- `app/api/players` — Wikipedia player biography and image lookup.
- `app/api/search` — TheSportsDB player detail lookup.
- `app/api/news` — Google News RSS headlines.
- `app/api/summary` — optional Anthropic-powered biography summary.

The old, separate Vite/React implementation has been removed. The project now has one application entry point: Next.js.

## Data accuracy and limitations

- Homepage sport-card photos are from Unsplash and used under its [license](https://unsplash.com/license), which permits free commercial use without requiring attribution. They are licensed, not public domain; review the license restrictions before launch.
- Wikipedia is used for player biographies and thumbnail images, not performance statistics.
- TheSportsDB currently supplies additional player details where available. It is not treated as a verified hockey or golf performance-statistics provider. Its shared key is for development; current terms require a paid subscription for app-store publishing, and artwork rights must be checked image by image.
- The AI overview is explicitly labelled as biography-based until verified performance data is connected.
- No performance numbers are fabricated or displayed as real statistics.
- Following is stored in this browser using `localStorage`; account-based synchronization is not implemented yet.
- Google News RSS provides external headline links. Sidelyn does not reproduce article text.

## Environment variables

See `.env.example`. API keys are read only by server-side route handlers and must never be exposed in client components.

## Before commercial use

Review each data provider's coverage, request limits, licensing, image rights and commercial-use terms. TheSportsDB's shared key is for development, not a production guarantee. Its current terms distinguish public website use from publishing an app through an app store, and third-party image rights remain separate.
