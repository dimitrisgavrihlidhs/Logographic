# Logographic Jobs

Booking app: website orders -> admin approves -> photographers/videographers accept.
Rules: hourly calendar, no overlapping jobs, fair turns (fewest jobs first),
open to everyone after 1 hour (fastest wins), "Όχι" costs 5 reputation,
low reputation = jobs reach you later. Penalty fee: planned for v2.

## Setup
1. supabase.com -> new free project -> SQL editor -> run `supabase-schema.sql`.
2. Sign up in the app, then in Supabase Table editor > profiles set your row `role` = `admin`.
   Set each crew member's `skill` (photo / video / both).
3. Copy `.env.example` to `.env` and fill in URL + anon key (Project Settings > API).
4. Put `website-order-form.html` on logographic.xyz with the same URL + key.

## Android / Google Play
    npm install
    npx cap add android
    npm run android        # opens Android Studio
In Android Studio: Build > Generate Signed App Bundle -> upload the .aab to Google Play Console.

## Lovable
Push this folder to GitHub, then in Lovable connect the GitHub repo.
