# Motorcycle shop

"Ironvale Moto", a store for a motorcycle maker. The home page is a model
carousel on a grey stage: the bike slides in with its name and price, the
neighbouring bikes peek in at the edges, and a bento row underneath holds a
gear pick with Buy Now, six spec tiles and a colour picker that repaints the
bike. Behind it is a complete store:

- **Models** (`/models`): filter by family and A2 licence, sort by price; the
  filters live in the URL.
- **Model page** (`/models/:slug`): paint, packs, a finance estimate, reserve
  with a $500 deposit, add to cart, save to garage, book a test ride; specs,
  highlights and related bikes.
- **Gear** (`/gear`, `/gear/:slug`): helmets, apparel, luggage and parts with
  sizes, stock levels and a restock email form for sold-out items.
- **Cart and checkout** (`/cart`, `/checkout`): a slide-in cart drawer and page,
  then a three-step demo checkout (details, delivery or handover dealer,
  payment). No payment is taken; the demo card is 4242 4242 4242 4242 and only
  its last four digits leave the page. The order confirmation is at `/orders/:id`.
- **Account** (`/account`): orders, the garage of saved bikes and bookings,
  with cancel.
- **Services** (`/services`), **Test ride** (`/test-ride`) and **Experience**
  (`/experience`): booking forms for a service, a test ride (licence rules
  apply) and academy days, tours and track days.
- A 404 page and a live style guide at [`/styleguide`](http://localhost:5307/styleguide),
  also linked in the footer.

Cart, orders, garage and bookings are kept in `localStorage`, so a reload
keeps them. There is no sign-in.

## Run it

```sh
bun install
bun run dev        # http://localhost:5307 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/motorcycle_shop/index.js (Worker)
bun run typecheck
```

## Edit it

- **`src/data.ts` holds every string, price and piece of seed data.**
  `SITE`, `PAINTS`, `BIKES` (specs, packs, highlights), `GEAR`, `DEALERS`,
  `SERVICE_TYPES`, `EXPERIENCES`, `FAQS`, `HOME` and `SHIPPING`.
- **Every image goes through one constant, `PHOTOS`, at the end of
  `src/data.ts`.** The defaults are generated studio shots in `public/images/`
  (WebP): one side-on shot per bike per paint (`bike-<slug>-<paint>.webp`),
  head-on shots for the colour card (`front-<paint>.webp`), gear cut-outs
  (`gear-<slug>.webp`) and two scenes. To use real photography, point an entry
  at your own file or URL. Bike shots are side-on, facing right, on a
  transparent 1500x900 canvas with the tyres 40px above the bottom edge, so
  every bike sits on the same line. Set an entry to `null` and the site draws
  the SVG illustration in `src/components/art/` instead.
- **Pages** are in `src/pages/`; routes are in `src/App.tsx` (react-router).
- **The design system** is in `src/styles.css` (tokens) and
  `src/components/` (components), documented at `/styleguide`.
- **`src/worker/index.ts`** is the Cloudflare Worker:
  - `POST /api/orders` reprices the cart from the catalogue (the browser
    cannot set prices), checks stock, address, dealer and payment method and
    returns `201` with an order id and totals; `409` when an item is gone or
    short, `422` with `fieldErrors` for bad fields.
  - `POST /api/test-rides`, `POST /api/service-bookings`,
    `POST /api/experiences` and `POST /api/subscribe` validate and return a
    reference (`201`), or `422` with `fieldErrors`. Bad JSON is `400`.
  - `GET /api/health` returns `{ ok: true }`; any other `/api/*` is a JSON `404`.

  The rules live in `src/shared/validation.ts` and the pricing in
  `src/shared/pricing.ts`; the pages and the Worker share both. To keep
  orders and bookings, send them to email, a CRM or a D1 table, and swap the
  demo card for Stripe Checkout (secret key in Sites → Secrets).

### Tokens (`src/styles.css`)

| Group | Tokens |
| --- | --- |
| Colour | `canvas` #e8e8e8 (page), `canvas-2`, `surface` #fff (cards, pills), `line`, `line-strong`, `ink` #1a1a1a, `ink-2`, `muted` #5c5c5c, `faint` (decoration only), `red` #e4252f (display type, fills), `red-ink` #b3121b (red text, focus), `red-soft`, `success`, `success-soft`, `warning`, `warning-soft`, `scrim` |
| Type | Outfit (Google Fonts); utilities `font-display` (600, −3.5%), `text-display` |
| Radius | `sm` 8px, `md` 14px (cards), `lg` 20px (drawer, dialogs), `xl` 28px; pills use `rounded-full` with `.round` |
| Shadow | `pill`, `card`, `float`, `focus` |
| Motion | `--duration-fast/base/slow/slide`, `--ease-out-soft`, `--ease-in-out-soft`; keyframes `fade-up`, `shimmer`, `wheel-spin`, `float` |

Light theme only. With `prefers-reduced-motion`, the carousel slide, drag and
wheel spin stop; colour and fade changes remain.

### Components (`src/components/`)

| Group | Components |
| --- | --- |
| Primitives | `Button` / `ButtonLink` (solid, white, red, outline, ghost; sm/md/lg; loading; `force` pins hover/focus/pressed), `IconButton` / `IconLink` (white, ink, bare; badge), `Field` + `Input` / `Select` / `Textarea` / `Check`, `FormMessage` |
| Primitives (`Primitives.tsx`) | `Card`, `Badge`, `Chip`, `Segmented`, `QuantityStepper`, `SwatchPicker`, `SpecTile`, `Skeleton`, `EmptyState`, `PageHeader`, `Steps`, `Accordion`, `Price` |
| Layout | `Header` (+ `NavPill`, mobile menu), `Footer`, `NewsletterForm`, `Toast` |
| Overlays | `Modal`, `Drawer` and `useFocusTrap` (Tab trapped, Esc closes, focus restored) |
| Store | `BikeCard`, `GearCard`, `GarageButton`, `CartDrawer`, `CartLines`, `SummaryRows`, `DateTimeFields`, `BookingDone` |
| Art (`art/`) | `BikeImage`, `FrontImage`, `GearImage` (photo or SVG), `Motorcycle`, `BikeFront`, `GearArt`, `Logo` |

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with
the `sites_deploy` tool from this directory.
