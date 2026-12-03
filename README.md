# Fieldnotes — sports intelligence platform

A multi-sport athlete discovery, tracking and scouting experience. The working title is provisional and will be validated before launch.

## Stack
- React 18 + Vite
- React Router
- Lucide icons
- Responsive CSS design system

## Run locally

```bash
npm install
npm run dev
```

## Current prototype
- Overview dashboard with athlete discovery, sports navigation, stories and event calendar
- Sport hubs for golf, ice hockey, basketball, football, tennis and motorsport
- Global athlete search with suggestions and filtered results
- Athlete profiles with overview and scouting tabs
- Following watchlist (currently in-memory demo state)
- Scouting desk with sport filter and player selector

## Data integrity
The current dataset is illustrative prototype content. It is not a live feed and should not be used for betting, recruitment or performance decisions. The production architecture should add provider adapters, source attribution, freshness timestamps, sport-specific metric definitions and licensing checks before publishing live data. AI-generated summaries should cite the underlying verified sources and clearly distinguish facts from interpretation.

## Next milestones
1. Persist user accounts and watchlists in a backend.
2. Add licensed sports-data provider adapters and competition/event schedules.
3. Add source-linked athlete histories and sport-specific performance models.
4. Add AI research workflows for lesser-known athletes with source citations and human review.
5. Validate product name, domain and trademark availability before launch.
