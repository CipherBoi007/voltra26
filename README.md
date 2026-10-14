# VOLTRA 26: National Level Technical Symposium

A playful, illustrated website (in the style of Protothon) for VOLTRA 26, organised by the Department of ECE & BME, Syed Ammal Engineering College.

## Stack
Next.js 15 (App Router) · React 19 · framer-motion · Lenis smooth scroll · lucide-react icons · Figtree font (self-hosted via Fontsource) · plain CSS

## Run it
```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Where things live
| What | Where |
|---|---|
| All text: dates, fee, events, rules, team, phones, FAQ, steps | `lib/data.js` |
| Illustrations (drop-in, they replace the placeholders automatically) | `public/illustrations/`, see **ILLUSTRATIONS.md** |
| Team photos (otherwise initials are shown) | `public/team/<name>.jpg`, see ILLUSTRATIONS.md |
| Colours, fonts, layout | `app/globals.css` (tokens at the top) |
| Registration link | `.env.local` → `NEXT_PUBLIC_REGISTRATION_URL=https://forms.gle/...` |

Without a registration link, every "Register" button goes to the Register section, which lists the coordinators' phone numbers.

## Sections (home page `/`)
Hero → How does it work? (4 steps) → The Events (5) → The Team → Mark Your Calendar → Register Now → Have a Question? → Organised By. There is also a separate **FAQ** page at `/faq`.

## Motion
| Effect | File |
|---|---|
| **Sliding windows**: left half slides in from the left, right half from the right, and they meet with a spring (Hero, the 4 steps, Calendar, Register Now, Have a Question?, FAQ header) | `components/SlideSplit.jsx` |
| Stacked 3D letter blocks drop in and bounce into place, wobbling on hover | `components/BlockTitle.jsx` |
| Scroll-reveal pop-up for cards, team and headings | `components/Reveal.jsx` |
| FAQ accordion open and close | `components/Accordion.jsx` |
| Offset-shadow "press" buttons | `.btn` in `globals.css` |
| Floating doodles (bolt, spark) | `components/Doodles.jsx` + `.float` |
| Hide-on-scroll navbar, smooth scroll, back-to-top | `Navbar.jsx`, `SmoothScroll.jsx`, `BackToTop.jsx` |
| Reduced-motion support | all of the above |

## Deploy
Push to GitHub and import the repo on Vercel.
