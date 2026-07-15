# UniformDirect — Marketing Website

A production-ready marketing website for **UniformDirect**, a uniform
programme being developed for independent international schools. Built with
Next.js (App Router), TypeScript and Tailwind CSS, ready to push to GitHub
and deploy on Vercel.

## 1. Project overview

- **Business:** UniformDirect — a proposed uniform service connecting
  garment manufacturing in Bangladesh with independent international
  schools in the Middle East.
- **Stage:** Pre-launch / market validation. All copy is written honestly
  for a company that does not yet have live customers or operations.
- **Goal:** Generate discovery calls and pilot-partner interest from school
  leaders, operations directors and procurement teams.
- **Pages:** Home, Solutions, How It Works, Pilot Programme, About,
  Contact, Privacy Policy, Terms of Use, and a custom 404.

## 2. Technology stack

- [Next.js 14](https://nextjs.org) (App Router, `next/font`, Metadata API)
- TypeScript (strict mode)
- Tailwind CSS
- [Lucide React](https://lucide.dev) icons
- [Zod](https://zod.dev) for form validation
- [Resend](https://resend.com) for transactional email
- ESLint + Prettier

> This project pins Next.js to `14.2.35`, the latest patched release on the
> 14.x line, which includes a fix for a known security advisory. You can
> upgrade to Next.js 15/16 later — see "Upgrading Next.js" below.

## 3. Local setup

```bash
npm install
cp .env.example .env.local   # then fill in the values you have
npm run dev
```

Visit `http://localhost:3000`.

If `RESEND_API_KEY` is not set, the contact and pilot forms will still
work in the UI, but email sending is skipped and a warning is printed to
the server console instead of the page breaking.

## 4. Environment variables

Set these in `.env.local` for development and in your Vercel project
settings for production.

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | For email | API key from your Resend account |
| `CONTACT_TO_EMAIL` | For email | Inbox that receives form submissions |
| `CONTACT_FROM_EMAIL` | For email | A sender verified in your Resend domain, e.g. `UniformDirect <no-reply@getuniformdirect.com>` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommended | Public email shown in the site UI |
| `NEXT_PUBLIC_BOOKING_URL` | Optional | External booking link (Calendly, Cal.com, etc.) for "Discuss a Pilot" / "Book a discovery call" |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical site URL, used in metadata, sitemap and structured data |

Never expose `RESEND_API_KEY` or `CONTACT_TO_EMAIL`/`CONTACT_FROM_EMAIL` on
the client — they are only read inside server-side API routes
(`src/app/api/**/route.ts`) and are not part of any `NEXT_PUBLIC_*` variable.

## 5. Development commands

```bash
npm run dev     # start local dev server
npm run lint    # run ESLint
npm run build   # production build
npm run start   # run the production build locally
```

## 6. Production build

```bash
npm run build
```

This project has been verified to build and lint cleanly. Note: the build
step fetches `Fraunces` and `Instrument Sans` from Google Fonts at build
time via `next/font/google`. This requires outbound internet access during
`npm run build` — this is available in normal local, CI and Vercel
environments.

## 7. GitHub deployment workflow

```bash
git init
git add .
git commit -m "Initial UniformDirect website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## 8. Deploying to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub
   repository you just pushed.
2. Vercel will auto-detect the Next.js framework — no build settings need
   to change.
3. Under **Project Settings → Environment Variables**, add the variables
   listed in section 4 above (for Production, and Preview if desired).
4. Deploy. Every subsequent push to `main` will trigger a new deployment.

### Connecting your domain

1. In the Vercel project, go to **Settings → Domains** and add
   `getuniformdirect.com` (and `www.getuniformdirect.com` if desired).
2. Update your DNS provider with the records Vercel shows you (typically an
   `A` record for the apex domain and a `CNAME` for `www`).
3. Update `NEXT_PUBLIC_SITE_URL` to match your live domain and redeploy so
   metadata, the sitemap and structured data use the correct URL.

## 9. Configuring Resend

1. Create an account at [resend.com](https://resend.com) and verify a
   sending domain (e.g. `getuniformdirect.com`).
2. Create an API key and set it as `RESEND_API_KEY`.
3. Set `CONTACT_FROM_EMAIL` to an address on your verified domain, e.g.
   `UniformDirect <no-reply@getuniformdirect.com>`.
4. Set `CONTACT_TO_EMAIL` to the inbox that should receive enquiries.
5. Email templates live in `src/lib/email.ts`:
   - `contactInternalEmail` — internal notification for a contact form
     submission
   - `pilotInternalEmail` — internal notification for a pilot programme
     submission
   - `acknowledgementEmail` — automatic acknowledgement sent to the person
     who submitted the form

## 10. Updating content

- **General site text, nav links, FAQs, benefits, process steps:**
  `src/lib/constants.ts` — most repeated content is centralised here as
  data arrays.
- **Page-specific copy** (headlines, intros): edit the relevant file in
  `src/app/<page>/page.tsx`.
- **Contact details:** update `NEXT_PUBLIC_CONTACT_EMAIL` and
  `CONTACT_TO_EMAIL` in your environment variables — do not hardcode email
  addresses in components.
- **Booking link:** set `NEXT_PUBLIC_BOOKING_URL`. When empty, the "Book a
  discovery call" link is automatically hidden from the Contact page and
  footer.
- **Metadata (titles/descriptions):** each page exports its own `metadata`
  object using the `buildMetadata()` helper in `src/lib/metadata.ts`. Global
  defaults (site name, Open Graph image behaviour, etc.) are set in
  `src/app/layout.tsx`.

## 11. Project structure

```
uniformdirect/
├── public/
│   ├── favicon.svg
│   └── icon-mark.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx            # root layout, fonts, header/footer, JSON-LD
│   │   ├── globals.css
│   │   ├── page.tsx               # Home
│   │   ├── not-found.tsx          # custom 404
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── manifest.ts
│   │   ├── solutions/page.tsx
│   │   ├── how-it-works/page.tsx
│   │   ├── pilot-programme/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   ├── terms-of-use/page.tsx
│   │   └── api/
│   │       ├── contact/route.ts
│   │       └── pilot/route.ts
│   ├── components/
│   │   ├── layout/                # Header, MobileNav, Footer, Container,
│   │   │                          # SectionHeading, Breadcrumbs, PageHero, CtaBanner
│   │   ├── ui/                    # Logo, Button
│   │   ├── home/                  # Home-page sections
│   │   ├── forms/                 # ContactForm, PilotForm
│   │   └── mockups/                # FabricSwatch, SizingMockup, InventoryMockup,
│   │                                # OrderStatusMockup, WorkflowTimeline
│   └── lib/
│       ├── constants.ts           # nav, FAQs, benefits, stages, etc.
│       ├── validation.ts          # Zod schemas
│       ├── email.ts               # Resend client + email templates
│       ├── rate-limit.ts          # basic in-memory request throttle
│       └── metadata.ts            # per-page metadata helper
├── .env.example
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 12. Accessibility notes

- Skip-to-content link at the top of every page.
- Visible focus states on all interactive elements (`focus-ring` utility).
- Mobile navigation is a focus-trapped dialog with `Escape`-to-close and
  `aria-expanded`/`aria-modal` attributes.
- FAQ accordion uses `aria-expanded`, `aria-controls` and a labelled
  `role="region"` panel.
- All form fields have associated `<label>` elements; errors are announced
  via `role="alert"`, success states via `role="status"`.
- `prefers-reduced-motion` is respected globally in `globals.css`.
- Colour palette is chosen for strong contrast against the ivory (`#F7F5F0`)
  and white backgrounds used throughout.

## 13. Security notes

- Contact and pilot forms are validated server-side with Zod — client-side
  validation is not trusted on its own.
- Both forms include a hidden honeypot field (`company`); non-empty
  submissions are silently accepted without sending email, which discourages
  simple bots without revealing the mechanism to them.
- `src/lib/rate-limit.ts` provides a basic in-memory per-IP request
  throttle on both API routes. This resets on redeploy and is per-instance,
  so for stricter protection at scale, replace it with a shared store such
  as Upstash Redis.
- Secrets (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) are
  only referenced in server-side files (`route.ts`, `email.ts`) and are
  never exposed to the client bundle.
- No third-party analytics, tracking pixels or ad scripts are included.

## 14. Upgrading Next.js

This project is pinned to Next.js `14.2.35` for stability with the App
Router patterns used throughout (synchronous `params`/`searchParams`). To
move to Next.js 15 or 16:

1. Update the `next` and `eslint-config-next` versions in `package.json`.
2. Review the official Next.js upgrade guide for breaking changes,
   particularly around `params`/`searchParams` becoming asynchronous in
   route handlers and pages.
3. Re-run `npm run build` and `npm run lint` and fix any reported issues.

## 15. Content honesty

All copy on this site was written to reflect UniformDirect's actual stage:
pre-launch and validating the model with pilot partners. There are no fake
customer logos, testimonials, statistics, partner names or office
addresses anywhere in the codebase. If you update copy, keep this
consistent — the Privacy Policy and Terms of Use pages are placeholders and
should be reviewed by qualified legal counsel before commercial launch.
