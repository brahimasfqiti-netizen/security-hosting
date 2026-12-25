# Secu Hosting

Clean game server hosting site for **Minecraft**, **FiveM**, **Rust**, Discord bots and VPS.

## Features
- Specific packages for Minecraft / FiveM / Rust
- Clean dark UI
- Panel option removed from navigation
- Ready for the purple server shield logo

## Setup
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Logo
Upload your logo as `public/logo.png` (the purple futuristic shield works great).

## Deploy on Vercel
Connect this repository and set the environment variables from `.env.example`.

Edit prices in `lib/plans.js`.
