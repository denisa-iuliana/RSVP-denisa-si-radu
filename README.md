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

| field              | type      | notes                                               |
| ------------------ | --------- | --------------------------------------------------- |
| name               | string    |                                                     |
| email, phone       | string    | optional                                            |
| attending          | boolean   |                                                     |
| guests             | number    | everyone coming (adults + children), 0 if declining |
| children           | number    | 0 to 5, included in guests, 0 if declining          |
| plusOneName        | string    | only when guests = 2                                |
| menu               | string    | `standard`, `vegetarian`, `vegan` (attending only)  |
| transport          | boolean   | attending only                                      |
| allergies, message | string    | optional                                            |
| createdAt          | timestamp | server time                                         |

## Security checklist

The Firebase web config (apiKey, appId, …) is meant to be public: it ends up in
the built site anyway. What protects the data is `firestore.rules`, plus the
steps below.

1. **Deploy the rules** (`firebase deploy --only firestore:rules`) and check in
   Firestore > Rules that they are live. Guests can only create a valid RSVP;
   only accounts listed in the `admins` collection can read or delete.
2. **Restrict the API key.** Google Cloud console > APIs & Services >
   Credentials > the "Browser key" of project `rsvp-180927` > Application
   restrictions: _Websites_, and add `https://<your-github-username>.github.io/*`
   (plus `http://localhost:5173/*` for local testing).
3. **Authorized domains.** Firebase console > Authentication > Settings >
   Authorized domains: add `<your-github-username>.github.io`. Remove any you
   don't use.
4. **Never commit** admin/service-account key files, `.env.local`, or CSV
   exports from `/admin` (they contain guests' personal data). `.gitignore`
   already blocks the usual file names.
5. **Keep admin emails out of the repo.** Admins live only in the Firestore
   `admins` collection (document ID = lowercase Google email).
