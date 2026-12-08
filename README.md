# Small-business booking sites (Next.js)

Five one-page sites for local businesses, each with a working booking or order form. Built with Next.js 16 (App Router) and TypeScript, no UI library, and tested on real phones.

| Site | Live | What it shows |
|---|---|---|
| `salt-lotus-spa` | https://salt-lotus-spa.vercel.app | Treatment menu with category filter, date and time picker, booking API |
| `brightway-dental` | https://brightway-dental.vercel.app | Services, FAQ, appointment card with taken slots |
| `ember-hill-coffee` | https://ember-hill-coffee.vercel.app | Menu and order-ahead with pickup time |
| `spa-vn` | https://salt-lotus-spa-vn.vercel.app | Vietnamese version of the spa: VND prices, vi-VN dates |
| `nha-khoa-vn` | https://nha-khoa-brightway-vn.vercel.app | Vietnamese version of the dental site, with fonts that support Vietnamese |

## Details worth a look

- **Owner edits prices in Google Sheets.** The spa and dental sites read a shared sheet as CSV (`lib/csv.ts`, `lib/sheet.ts`), revalidated every 60 seconds. Headers can be English or Vietnamese. If the sheet is missing, broken or slow, the site falls back to the built-in data. `csv.test.ts` covers the parser: quoted fields, BOM, decomposed Vietnamese accents, and `1.200.000` vs `12.50` prices.
- **The server checks bookings too.** The booking API accepts only treatments and times the page actually offers, so a hand-made request can't book something that doesn't exist.
- **Worst-case data toggle.** Each site has a data switch that swaps in long names, missing fields and huge lists (`lib/worst.ts`) to check that the layout holds.
- **Mobile first.** Checked down to 360 px wide.

## Run one

```bash
cd salt-lotus-spa
npm install
npm run dev
```

Copy `.env.example` to `.env.local` to connect a Google Sheet or a form webhook. Without it, the site runs in demo mode.

```bash
node csv.test.ts   # CSV parser self-test, Node 22+
```
