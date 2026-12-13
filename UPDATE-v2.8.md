# v2.8 · 🃏 การ์ด 49 (Trading Card Game)
New file: tcg.js. Changed: index.html, g49net.js, database.rules.json.

IMPORTANT: copy database.rules.json into Firebase console → Realtime Database → Rules → Publish.
It adds the `tcg/` path (market, pay, inbox, rooms, battles, show). Without it, the 🤝 trading tab will fail to save.

Card collections are stored on each player's device (localStorage `g49tcg`). Online trading trusts players — real anti-cheat would need Cloud Functions (Blaze plan).
Birthday cards: fill `BD` in tcg.js with {"full name":"MM-DD"} when ready.
