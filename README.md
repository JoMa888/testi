# Sidelyn
Player tracking starter: real player data and photos via TheSportsDB, AI summaries via the Anthropic API.

## Run it
1. Install Node.js (nodejs.org) and VS Code.
2. In this folder: `npm install`
3. Copy `.env.example` to `.env.local` (works as is for search; add an Anthropic key for AI summaries).
4. `npm run dev` then open http://localhost:3000

## Put it on GitHub and host it free
`git init && git add . && git commit -m "start"`, push to your repo, then import it at vercel.com and add the same env vars.

## Notes
- TheSportsDB's free key "3" is for testing; get your own key before launch and read its terms for image use.
- Never put API keys in front-end code. They are only read in `app/api/*`.
- Next steps: sport and tour pages, news (RSS/API), advanced stats from a provider like API-Sports or Sportmonks, and a database to cache lookups.
