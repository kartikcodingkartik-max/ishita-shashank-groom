# Ishita & Shashank — Royal Wedding Invitation

A zero-dependency, Cloudflare Pages-ready royal Hindu wedding invitation website with two dedicated URLs:
- **Bride Side (Default):** `/` and `/bride` (*Ishita Weds Shashank*)
- **Groom Side:** `/groom` (*Shashank Weds Ishita*)

---

## 1. Quick Local Preview
Simply double-click `index.html` (Bride side) or `groom/index.html` (Groom side) in your browser, or run:
```bash
npx serve .
```

## 2. Easy Customization (All in `config.js`)
1. **Use the Royal Ganesha PNG:** Save the generated royal Ganesha image into `assets/ganesha.png` and change `ganeshaImage` in `config.js` to `"assets/ganesha.png"`. (The white background blends seamlessly into the Ivory card automatically!)
2. **Add Wedding Music:** Drop your MP3 file into `assets/` and name it `music.mp3`. It will auto-play the moment guests click **Tap to Open**, with a floating mute/unmute disc button at the bottom-right.
3. **Add Couple Photos:** Drop your photos into `assets/photos/` (e.g., `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg`) and update the `gallery` paths in `config.js`.
4. **Update Groom-Side Events Later:** Open `config.js` → scroll to `sides.groom.events` → add or edit the groom-side functions & timings.

## 3. Deploy Free on Cloudflare Pages (2 Minutes)
1. Go to **[dash.cloudflare.com](https://dash.cloudflare.com)** → **Workers & Pages** → **Create** → **Pages**.
2. Choose **Direct Upload** (drag and drop the unzipped `ishita-shashank-wedding` folder) **OR** connect a GitHub repository (leave *Build command* empty and *Build output directory* as `/`).
3. Click **Deploy site**!
4. Share your two links:
   - **Bride side:** `https://your-site.pages.dev/` (or `/bride`)
   - **Groom side:** `https://your-site.pages.dev/groom`
