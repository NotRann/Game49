# 🎄 Christmas tree + 💬 world chat · Firebase setup (Realtime Database)

Your config, including the Realtime Database URL, is already inside `g49net.js`.

## 1. Turn on anonymous sign-in
Firebase console → project `game49-b9e97` → **Build → Authentication → Get started** → **Sign-in method** → **Anonymous** → Enable → Save.

## 2. Paste the security rules
**Build → Realtime Database → Rules** tab → delete everything → paste the whole of `database.rules.json` → **Publish**.

Chat clears itself every day at 00:00 Bangkok time: the first visitor after midnight deletes yesterday's messages (allowed by the rules). Gifts on the tree are kept.
If you already pasted the rules before, paste the new `database.rules.json` again and Publish.

## 3. Allow your GitHub site
**Authentication → Settings → Authorized domains → Add domain** → `notrann.github.io`.

## 4. Make yourself the owner (so you can delete posts)
1. Open `notrann.github.io/Game49/xmas.html`. The bottom shows `device ID: ...` — copy it.
2. **Realtime Database → Data** → hover the top line → **+** → key `config` → inside it add key `admins` → inside that add your device ID as the key, value `true`.
   (Result: `config / admins / <your device ID> : true`)
3. Reload the tree page: the footer shows 👑 owner, and gifts and chat messages get a delete button.

To block someone: add `config / blocked / <their device ID> : true` the same way.

## Files to upload to GitHub
`index.html`, `xmas.html`, `chat.js`, `g49net.js` — top level of the repo.
`database.rules.json` is only for step 2; it doesn't need to be on GitHub.

Test without Firebase: `xmas.html?mock=1` (your own browser only).
