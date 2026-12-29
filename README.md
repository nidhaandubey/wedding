# Nidhi & Dilip — Banaras Wedding Invitation

A responsive React + Vite wedding invitation with a Banaras-inspired visual theme, scrolling sections, a walking elephant guide, countdown, event timeline, venue map link, WhatsApp RSVP, and section-based music switching.

## Run locally
1. Install Node.js LTS: https://nodejs.org/
2. Extract this ZIP and open the folder in VS Code.
3. In the terminal run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (usually http://localhost:5173).

## Photos
Your photos are in `public/photos/`. Banaras photos load from Wikimedia Commons; keep the credit links.

## Use your own songs
Replace these files in `public/audio/`, keeping the same names: tilak.mp3, mehendi.mp3, haldi.mp3, wedding.mp3 (the four functions) and banaras-theme.mp3 (the one song for all other sections).

Hindi wording is in `src/hindi.js`.

## Change wedding details
Edit only `src/data/wedding.json` for names, dates, event timings, function venues, dress codes, descriptions, phone number, map link, and gallery images.

- WhatsApp number is currently set to `918299797855` (India country code + 8299797855).
- Wedding venue is set to Shiv Aangan Banquet & Resorts using the Google Maps link supplied.
- Other function venues/timings are intentionally marked "to follow" because they were not provided. Replace them when confirmed.
- Wedding date/time currently uses 15 Feb 2027 at 7 PM as a countdown target; confirm the ceremony time and edit `wedding.date` if different.

## Guest-specific greeting
Append a guest name to the URL:
`?guest=Sharma%20Family`

Example: `http://localhost:5173/?guest=Sharma%20Family`

## Build and deploy
```bash
npm run build
```
Deploy the project to Vercel as a Vite app. Build command: `npm run build`; output directory: `dist`.

## Notes
- RSVP opens WhatsApp with a pre-filled message; guests must press Send. No RSVP database is configured.
- Photos are not of the couple or the venue. Replace with your own licensed wedding photos or suitable Varanasi/venue images for a truly personal result.
