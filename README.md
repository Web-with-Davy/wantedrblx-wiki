# 🤠 Wanted Wiki

Welcome to the repository for the **Wanted** Wiki! This project is dedicated to documenting everything within the Roblox game "Wanted" from weapons and vehicles to map locations.

## 📖 About the Project
This wiki serves as the central hub for players to learn about game mechanics and stay updated on latest patches.

## 🗂️ Page Files
The root `index.html` is the app shell. Top-level route folders such as `weapons/` and `store/` contain generated `index.html` files so static hosting can serve clean URLs directly. Do not edit those generated files by hand; update `scripts/build-static-routes.js` and run `./build-bundle.sh` to regenerate them. Shared app code, styles, data, and assets live in `js/`, `css/`, `js/data/`, and `images/`.

## 📁 Data Folder Organization

All wiki records live under `js/data/`. Folder names use lowercase kebab-case with no spaces:

```text
js/data/
  weapons/light/*.js
  weapons/medium/*.js
  weapons/heavy/*.js
  vehicles/flying/davis/*.js
  vehicles/ground/bayview/*.js
  missions/sir-b/*.js
  items/tools/*.js
  valuables/*.js
```

Rules:

- Category folders use lowercase names, for example `heavy`, `ground`, or `dropables`.
- Record files use lowercase kebab-case, for example `golden-deagle.js` or `diamond-ring.js`.
- Mission issuers use lowercase folder slugs, for example `sir-b`, not `Sir B`.
- Generated folders such as `js/data-bundle.js`, `js/data-bundles/`, registry manifests, static routes, and sitemap files must not be edited manually.
- Add or move a source record, then run `./build-bundle.sh` to refresh registries and generated files.

## Record Provenance

Source records may include a `provenance` object with `source`, `verifiedAt`, and `verifiedBy` fields. Add these only when the record has actually been checked in-game; use an ISO date for `verifiedAt` and do not infer verification dates from file or commit timestamps. Detail pages display the available provenance and clearly label missing verification dates.

## 🤝 How You Can Help
We are always looking for dedicated players and contributors to help us keep the information up to date! If you have knowledge about the game, data on items, or want to help with formatting, here is how you can get involved:

### 1. Contact the Lead Developer
You can reach out directly to **DavyDevv** on Discord for instructions on what needs to be documented.

### 2. Join the Community
Join our official Discord server to chat with the team and other contributors:
👉 **[Join the Wanted Wiki Discord Server](https://discord.com/invite/3NqFCz5sRx)**

*Developed by Davy. Thank you for helping us make the Wanted Wiki the best resource for the community!*
