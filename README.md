# khamar-kunjo-frontend

Storefront for **খামার কুঞ্জ / Khamar Kunjo** — date palm gur, honey, ghee, dates and other natural food, delivered across Bangladesh.

React 19 + TypeScript on Vite, React Router v7, Tailwind CSS v4, zustand, react-hook-form + zod, sonner, lucide icons.
Structure and design language follow `brainxnext-learning-platform-frontend`, re-themed to the logo (forest green, gold, cream).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build to dist/
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero, promises, categories, best sellers, gur spotlight + video, process, wholesale CTA, FAQ |
| `/shop?cat=` | Catalogue with category filter, search, sort |
| `/products/:id` | Product detail — size, quantity, add to cart, order directly on WhatsApp |
| `/checkout` | Delivery form (validated) → order summary is sent to the shop's WhatsApp, cash on delivery |
| `/gur` | Date palm gur story, video, how to spot pure gur |
| `/about`, `/wholesale`, `/contact` | Story, wholesale enquiry form (→ WhatsApp), contact + FAQ |

Bangla is the default language; the বাং / EN switch and light / dark theme are remembered in `localStorage`.

## Where to edit

- `src/constants/site.ts` — phone numbers, WhatsApp, Facebook link, delivery charges, FAQ
- `src/constants/products.ts` — products, sizes and prices
- `src/index.css` — colour tokens and component classes (`.btn`, `.card`, `.eyebrow`, `.field`, …)
- `public/img/` — product photos (cropped from the brand banners in `images/`)

## Before going live

- [ ] Replace sample **prices** in `src/constants/products.ts`
- [ ] Confirm **delivery charges** (`SITE.delivery`) and the product list
- [ ] Swap the banner crops for real product photos when available
