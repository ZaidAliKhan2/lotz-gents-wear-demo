# LOTZ Gents Wear sample catalog

Run `npm ci` and `npm run dev` with Node.js 20 or later. Run `npm run build` and `npm start` to preview the production server at http://localhost:3000 under the base path defined in `next.config.mjs`.

- Edit `lib/site-config.ts` for shop details, the theme, copy and links. Change the single `orderWhatsappNumber` field for test orders.
- Replace the sample catalog in `data/products.ts`. Each product can declare one or more known colours. If no colour is supplied, the enquiry asks the shop to confirm it.
- Store approved WebP photography in `public/lotz/` and supply the image paths and alt text in the config or product file. Keep originals and research notes in `reference/`.
- Run `npm run lint`, `npm test`, and `npm run build` before publishing. For the browser tests, install Chromium with `npx playwright install chromium`, then run `npm run test:e2e` after building. Screenshots are written to `reference/screenshots/`.

The demo has no checkout or server-side form handling. It opens WhatsApp with an enquiry draft so the customer can send it there.
