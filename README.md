# GhostMyBook

Frontend website for **GhostMyBook**, a department of ConVo Neighborhood: ghostwriting and creative document services, plus a bookstore and publishing platform where authors sell their books.

Old-world (1700s–1900s) design: parchment, letterpress type, ornaments and wax seals.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `services.html` | Services |
| `packages.html` | Packages and prices |
| `how-it-works.html` | Process |
| `bookstore.html` | Bookstore (sample listings) |
| `publish.html` | Publish with us (author register) |
| `rights.html` | Confidentiality and rights |
| `faq.html` | FAQ |
| `consultation.html` | Book a 55-minute consultation |

## Structure

- `css/style.css` — all styles
- `js/main.js` — shared header, footer, satchel (cart) and forms
- `js/bookstore.js` — bookstore catalogue, search, filters and book detail

Plain HTML, CSS and JavaScript. No build step.

## Run locally

Open `index.html` in a browser, or run `npx serve .` in this folder.

## Deploy on Vercel

Import this repository in Vercel. Framework preset: **Other**. No build command, output directory is the root. `vercel.json` turns on clean URLs (`/packages` instead of `/packages.html`).

## Frontend only

Forms, the satchel and checkout are front-end previews. These come with the backend:

- Consultation booking delivery and scheduling
- Author accounts, uploads and royalties
- Real book catalogue, checkout and payments
