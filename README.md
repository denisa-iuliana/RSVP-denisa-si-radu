# Wedding RSVP site

React (Vite) invitation page with an RSVP form. Answers are saved to Firestore
with the Firebase client SDK, in the `rsvps` collection.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in your Firebase web app config
npm run dev                  # http://localhost:5173
npm run build                # production files in dist/
```

Without `.env.local` the page still works in dev mode, but submissions are only
logged to the browser console, not saved.

## Firebase setup (one time)

1. Create a project at https://console.firebase.google.com.
2. Add a **Web app** and copy its config values into `.env.local`.
3. Create a **Firestore database** (production mode).
4. Paste `firestore.rules` into Firestore > Rules (or `firebase deploy --only firestore:rules`).
   Guests can only create RSVPs; only the admin emails can read them.
   To make yourself an admin, open Firestore > Data, create a collection called
   `admins`, and add a document whose **Document ID is your Google email in
   lowercase** (it needs no fields). No email address is stored in this repo.
5. Turn on Authentication > Sign-in method > Google, then open `/admin` to see all answers.

## Editing the invitation

All names, dates, venues, menu options and texts are in `src/content.js`.
Lines marked `PLACEHOLDER` or `GUESS` need your real details.
To use a photo in the hero, put it in `public/hero.jpg` and add
`--hero-image: url('/hero.jpg');` inside `:root` in `src/index.css`.

## Saved document shape (`rsvps` collection)

| field | type | notes |
|---|---|---|
| name | string | |
| email, phone | string | optional |
| attending | boolean | |
| guests | number | everyone coming (adults + children), 0 if declining |
| children | number | 0 to 5, included in guests, 0 if declining |
| plusOneName | string | only when guests = 2 |
| menu | string | `standard`, `vegetarian`, `vegan` (attending only) |
| transport | boolean | attending only |
| allergies, message | string | optional |
| createdAt | timestamp | server time |
