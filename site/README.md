# unfooled.prayag.me

The product page for Unfooled. Static, built with Astro.

- `content/site.yaml`: every word, link and switch. Paste the Chrome Web Store address into `links.store` and the button becomes a link.
- `content/privacy.md`: the privacy policy at `/privacy`. The Chrome Web Store listing links to it, so keep the address.
- `src/styles/theme.css`: colours and fonts by role, light and dark.
- `src/pages/demo/index.astro`: the made-up shop page in the frame.
- `public/item/`: one made-up item page with the extension on, in a wide and a phone size, and one EMI table from a real shop without names.
- `public/panel/`: pictures of the extension's panel (0.13.0) over made-up shops. Retake them when the panel changes.
- `public/demo/extension/`: the built extension, unchanged. `public/demo/shim.js` stands in for the parts of Chrome it needs.
- `src/scripts/motion.ts`: Lenis and all scroll effects. Not loaded with reduced motion.

## Commands

- `npm install`, then `npm run dev` to work on it
- `npm run build` writes the site to `dist/`
- `npm run sync-extension -- ../unfooled-src/dist` updates the demo after a new extension build

## Upload

Put the contents of `dist/` in the `unfooled.prayag.me` folder in cPanel, outside `public_html`.
