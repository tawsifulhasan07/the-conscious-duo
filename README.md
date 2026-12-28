# THE CONSCIOUS DUO

Intro website (v1) for **THE CONSCIOUS DUO**, a two-person studio in Dhaka, Bangladesh.

## Editing content

All text, links, contact details, and image paths live in [`content.js`](./content.js). Edit values inside quotes without touching `index.html`, `styles.css`, or `app.js`.

## Swapping placeholders

1. Place images inside the `assets/` folder:
   - `assets/qr-chukti.png`
   - `assets/portrait-1.jpg`
   - `assets/portrait-2.jpg`
2. Update these fields in `content.js`:
   - `hero.qrCard.qrImageSrc` -> `"./assets/qr-chukti.png"`
   - `about.portraits[0].imageSrc` -> `"./assets/portrait-1.jpg"`
   - `about.portraits[1].imageSrc` -> `"./assets/portrait-2.jpg"`

## Publishing

This is a static site (no build step required). Pushing to `main` updates GitHub Pages automatically.
