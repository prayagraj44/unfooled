/*
 * Copies the built extension into the demo, so the page always shows what the extension does.
 * Run `npm run build` in unfooled-src first, then here:
 *   npm run sync-extension -- ../unfooled-src/dist
 */
import { copyFile, readFile } from "node:fs/promises";
import { join } from "node:path";

const from = process.argv[2] ?? "../unfooled-src/dist";
const files = [
  "content.js",
  "tricks.css",
  "notes.css",
  "honest-price.css",
  "caveat-LICENSE.txt", // the font is inside content.js
];

try {
  for (const file of files)
    await copyFile(join(from, file), join("public/demo/extension", file));
  const { version } = JSON.parse(
    await readFile(join(from, "manifest.json"), "utf8"),
  );
  console.log(
    `Copied Unfooled ${version}. Update "Version" in content/site.yaml if it changed.`,
  );
} catch (error) {
  console.error(`Could not copy the extension from ${from}: ${error.message}`);
  process.exit(1);
}
