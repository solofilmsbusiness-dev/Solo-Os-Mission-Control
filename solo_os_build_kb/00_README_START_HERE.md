# Solo OS Mission Control — Start Here

## What This Is
Solo OS Mission Control is a multi-tenant operations dashboard for Hoodtorial University (and future clients). It ties together:
- **X (Twitter)** posting + engagement
- **Discord drops** (learning center, research lab, signal tower)
- **OpenClaw automations** running on Cam’s Mac mini
- Soon: centralized analytics + toggles backed by Supabase

## Current Live URL(s)
- (in progress) Vercel deploy: _placeholder_
- Development (local): `npm run dev` → http://localhost:3000

## Local Run Instructions
```bash
git clone <repo>
cd mission-control
npm install
npm run dev
```

## Data Sources
- STATE_SYSTEM.md, exports/*, reminders/* (legacy)
- Supabase tables (coming next): orgs, users, toggles, logs, budgets, platforms

## Automations
- Located on the OpenClaw Mac mini inside `/Users/solofilms/.openclaw/workspace/`
- Scripts under `scripts/` (autopost, x_engagement_cycle, etc.)
- Discord webhook posts via `scripts/public_brand_guard` + manual curl commands
