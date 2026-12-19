# LUXORA Hotels — Premium Hotel Booking Front-End

A production-quality, fully responsive hotel reservation experience built with **React 18, Vite 5, Tailwind CSS 3, React Router 6 and Lucide icons**. LUXORA pairs a luxury visual identity (white, charcoal and warm gold; Cormorant Garamond + Manrope) with a complete booking flow: search, filters, hotel details, room selection, checkout, confirmation, authentication and a user dashboard.

**🔗 Live demo:** https://luxora-hotels-iota.vercel.app

> **Portfolio demo:** there is no backend. Accounts, bookings, favourites and newsletter sign-ups are stored in the browser's `localStorage`. No real reservations are made and no payments are processed.

---

## ✨ Features

| Area | What's included |
| --- | --- |
| **Home** | Full-screen hero with animated photography, search form with destination autocomplete, date pickers and guest/room counter, popular destinations, featured hotels with category tabs, special offers with copyable promo codes, "Why LUXORA", testimonial carousel, newsletter with validation, footer |
| **Search** | Live results from 12 realistic hotels, filter by price range (dual slider), guest rating, star category, property type, amenities and deals, facet counts, active-filter chips, 5 sort options, grid/list views, mobile filter drawer, loading skeletons and empty states. All filters live in the URL, so results are shareable and survive refresh/back |
| **Hotel details** | Photo mosaic + keyboard-navigable lightbox, sticky section nav, description and policies, room cards with capacity checks, amenities, sortable guest reviews with category scores, OpenStreetMap location embed + nearby places, sticky booking widget with live price breakdown, mobile booking bar, favourites, share, similar stays |
| **Booking** | Guest details form with validation, country/arrival selects, special requests with character counter, promo codes with real eligibility rules, transparent pricing (offer discount, promo, 12% tax, 4% service fee) |
| **Confirmation** | Confirmation number, full stay summary, add-to-calendar (`.ics`), print view |
| **Auth** | Sign in / register tabs, validation, password strength meter, show/hide password, "keep me signed in", redirect back to the page you came from, one-click **demo account** |
| **Dashboard** | Stats, upcoming reservations, booking history (completed / cancelled filters), saved hotels, editable profile, cancellation with confirmation modal |
| **Quality** | Route-level code splitting, lazy images with shimmer + graceful fallback, scroll-reveal animations (respects `prefers-reduced-motion`), accessible labels/roles/focus states, toast notifications, 404 page |

### Demo promo codes

| Code | Rule |
| --- | --- |
| `EARLY20` | 20% off hotels in Dubai or Paris when check-in is 30+ days away |
| `ISLAND4` | Every 4th night free in the Maldives, Bali or Santorini |
| `UNWIND` | $150 credit at Spa Retreat properties |

### Demo account

Click **"Explore with a demo account"** on the sign-in page. It signs you in as *Alex Morgan* and adds two sample reservations (one upcoming, one past) so the dashboard has content.

---

## ⚡ Quick start (Windows)

- **Just look at the site:** double-click **`LUXORA-Hotels-Demo.html`**. It's a self-contained build that opens in any browser with no install.
- **Run the source code:** install [Node.js LTS](https://nodejs.org), then double-click **`start.bat`**. It installs dependencies the first time and opens the dev server at http://localhost:5173.

> Opening `index.html` directly does **not** work. It's the Vite source entry and needs `npm run dev` (or a build).

To regenerate the double-click demo after changing code: `npm run build:demo`.

## 🚀 Getting started

**Requirements:** Node.js 18 or newer and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens http://localhost:5173)
npm run dev

# 3. Build for production (outputs to /dist)
npm run build

# 4. Preview the production build locally (http://localhost:4173)
npm run preview
```

---

## 📁 Project structure

```
luxora-hotels/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── home/          # Hero, PopularDestinations, FeaturedHotels, SpecialOffers, WhyLuxora, Testimonials, Newsletter
│   │   ├── hotel/         # HotelCard, Gallery, RoomCard, Reviews, LocationMap, BookingSummary
│   │   ├── layout/        # Layout, Navbar, Footer, Logo
│   │   ├── search/        # SearchForm, DestinationInput, GuestPicker, FilterPanel
│   │   └── ui/            # Button, SmartImage, Rating, Counter, Modal, Skeleton, EmptyState, Reveal, AmenityIcon, SectionHeading
│   ├── context/           # AuthContext, BookingContext, ToastContext
│   ├── data/              # hotels, content (destinations/offers/testimonials), images, demoBookings
│   ├── hooks/             # useReveal, useDocumentTitle, useClickOutside
│   ├── pages/             # Home, Search, HotelDetails, Booking, Confirmation, Auth, Dashboard, NotFound
│   ├── routes/            # ProtectedRoute
│   ├── utils/             # helpers (format, dates, pricing, storage, validation), promos, calendar
│   ├── App.jsx            # Routes + lazy loading
│   ├── main.jsx           # Providers + router
│   └── index.css          # Tailwind layers and design tokens
├── index.html
├── tailwind.config.js
├── vite.config.js
├── vercel.json            # SPA rewrites for client-side routing
└── package.json
```

### Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/search?destination=&checkIn=&checkOut=&adults=&children=&rooms=` | Search results (+ filter params) |
| `/hotels/:id` | Hotel details |
| `/booking/:hotelId?room=…` | Checkout |
| `/booking/confirmation/:bookingId` | Confirmation |
| `/auth` · `/auth?mode=register` | Sign in / Register |
| `/dashboard` | User dashboard (protected) |

---

## ☁️ Deploy

### GitHub

```bash
git init
git add .
git commit -m "Initial commit: LUXORA Hotels"
git branch -M main
git remote add origin https://github.com/<your-username>/luxora-hotels.git
git push -u origin main
```

### Vercel

**Fastest (Windows):** double-click `deploy.bat`. It runs the Vercel CLI, opens the browser for sign-in the first time, and prints your live `https://…vercel.app` link.

**From GitHub:**

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
2. Vercel detects **Vite** automatically — keep the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Click **Deploy**.

`vercel.json` rewrites every path to `index.html`, so deep links such as `/hotels/aurelia-grand-paris` work on refresh.

**Other static hosts** (GitHub Pages, S3) that cannot rewrite URLs: build with hash-based routing instead:

```bash
VITE_ROUTER=hash npm run build
```

---

## 🧩 Customisation

- **Brand colours & fonts:** `tailwind.config.js` (`ink`, `gold`, `ivory`) and the Google Fonts link in `index.html`.
- **Hotels, rooms & reviews:** `src/data/hotels.js`.
- **Destinations, offers, testimonials:** `src/data/content.js`.
- **Pricing rules (tax / fees):** `src/utils/helpers.js` → `TAX_RATE`, `SERVICE_FEE_RATE`.
- **Promo codes:** `src/utils/promos.js`.

### Connecting a real backend

The data layer is isolated so it can be swapped for an API:

- Replace `src/data/hotels.js` lookups with fetch calls (e.g. React Query).
- Replace `AuthContext` methods with your auth provider (Supabase, Firebase, Auth0, custom JWT).
- Replace `BookingContext.addBooking/cancelBooking` with API requests, and add a payment provider (e.g. Stripe Checkout) on the booking page.

---

## 📸 Credits

- Photography: [Unsplash](https://unsplash.com) (free to use under the Unsplash License), loaded from the Unsplash CDN.
- Icons: [Lucide](https://lucide.dev).
- Maps: [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- Hotels, reviews and testimonials are fictional sample content for demonstration.

## 📄 License

MIT — free to use for personal and commercial projects.
