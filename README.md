# Unfooled

A free Chrome extension that shows shopping tricks for what they are.

₹24,999 becomes ₹25,000. Countdowns, "only 2 left" and extra fees get marked, with a short note on what each one is trying to do.

[Try it on the product page](https://unfooled.prayag.me), no install needed.

![A made-up shop page with Unfooled on. ₹6,499 is shown as ₹6,500, and the countdown, low stock and fee lines are marked.](images/marks.png)

## What it looks for

| Trick | Example |
| --- | --- |
| 99-style prices | 19.99 instead of 20 |
| EMI and instalments | "₹1,999/month" |
| Rush | "Ends in 02:13" |
| Low stock | "Only 2 left" |
| Extra fee | "Convenience fee" |
| Pre-ticked extra | A protection plan already added for you |
| Auto-renewal | "Renews by itself" |
| Paid spot | "Sponsored" |
| Crowd pressure | "23 viewing now" |
| Guilt trip | "No, I hate saving" |

Prices are rounded. The rest are only marked. Each one has its own switch.

![The Unfooled panel, with a count and a switch for each trick.](images/panel.png)

When a shop says how many months an EMI runs, Unfooled adds up the full amount.

![A made-up shop page. ₹2,349 a month for 12 months is marked, with the note: ₹28,188 over 12 months.](images/emi.png)

## Install

Coming soon to the Chrome Web Store. Until then, you can try it on the [product page](https://unfooled.prayag.me).

You need Chrome 123 or newer, on a computer.

## Good to know

- You still pay the listed price. Only the way it reads changes.
- Payment pages keep exact prices.
- A mark does not mean the shop is lying. A page can't prove that "only 2 left" is false.
- It reads ₹, $, €, £ and other currencies. The other tricks are found in English only.

## Your data

Nothing leaves your browser. The extension has no account and no tracking. Chrome will say the extension can read the sites you visit, because it has to read a page to find the prices on it. The [privacy policy](https://unfooled.prayag.me/privacy) has the details.

## Something wrong?

[Open an issue](https://github.com/prayagraj44/unfooled/issues) with the shop, what you saw and what you expected. Please hide your name, address and order details in screenshots.

## What is in this repo

The product page is in `site/`.

The extension's source code is kept in a private repo. Unfooled is free to use, but it is not open source.

The handwritten notes use [Caveat](https://github.com/googlefonts/caveat), under the SIL Open Font License. [Its licence](site/public/fonts/caveat-LICENSE.txt) is included.

Unfooled is not connected to any shop.

Made by [Prayag](https://prayag.me).
