# DV. — Freelance Developer Portfolio

A premium, light-themed portfolio site for a freelance web & software developer, built to
convert visitors into project enquiries.

**Stack:** React 19 · Vite 8 · Tailwind CSS v4 · React Router · Framer Motion ·
Lucide React (UI glyphs) · React Icons (brand/tech logos)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build
```

---

## Make it yours

All copy and content lives in `src/data/` — you should rarely need to touch a component.

| File | What it controls |
| --- | --- |
| **`src/data/site.js`** | **Start here.** Name, logo, email, phone, WhatsApp, socials, nav links |
| `src/data/services.js` | The 8 service cards |
| `src/data/projects.js` | Portfolio grid + filter categories |
| `src/data/testimonials.js` | Client reviews (currently placeholders) |
| `src/data/process.js` | "How I work" timeline + the featured case study |
| `src/data/techStack.js` | Technology wall, grouped by category |
| `src/data/faqs.js` | FAQ accordion |
| `src/data/whyMe.js` | "More than just development" cards |
| `src/data/stats.js` | Hero stats and the animated counters |
| `src/data/formOptions.js` | Contact form dropdown options |

### Before you publish — the placeholder checklist

Every item below ships as an obvious placeholder. Search the repo for `TODO`.

1. **`src/data/site.js`** — real name, logo, email, phone, WhatsApp number, social URLs.
2. **`index.html`** — `<title>`, meta description, and the three `https://example.com` URLs
   (canonical + Open Graph). Add an `og-image.png` to `public/` for link previews.
3. **`src/data/testimonials.js`** — replace the sample reviews with real, permission-granted
   feedback, then set `testimonialsArePlaceholders = false` to hide the amber warning banner
   that currently appears above the slider. If you have no reviews yet, delete
   `<Testimonials />` from `src/pages/Home.jsx` instead of shipping fake ones.
4. **Project images** — see below.
5. **Contact form** — see below.

### Project images

The project grid in `src/data/projects.js` lists **real repositories** from
github.com/Deepaktechsamy. Each card links to its source; a "Live Demo" button
appears automatically for any project whose `liveUrl` is set.

Right now every `liveUrl` is `null` because the Vercel deployments for `eDrive`,
`ecom` and `portfo` all return 404. Redeploy them and paste the URLs in.

The images in `public/projects/*.svg` are **illustrative mockups, not
screenshots** of these projects. Replace each with a real screenshot once the
sites are live — keep `width`/`height` matching the real pixel dimensions so the
grid never shifts while images load.

To regenerate or restyle the mockups: `node scripts/generate-mockups.mjs`

### Contact form → Google Sheet + email

Submissions are appended as a row to your Google Sheet **and** emailed to you as
a formatted table. The site is static, so the work happens in a Google Apps
Script bound to the Sheet — free, no server, no third-party form service.

**Until you complete the setup below**, the form falls back to opening the
visitor's own mail client (and says so honestly), so it is never broken.

#### One-time setup

1. Open the Sheet → **Extensions → Apps Script**
2. Delete the sample code, paste all of [`apps-script/Code.gs`](apps-script/Code.gs), **Save**
3. In that file, change `SHARED_TOKEN` to any random string
4. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**  ← required; "Anyone with Google account" will not work
5. Authorise when prompted (Google shows an "unverified app" warning for your
   own scripts — *Advanced → Go to … (unsafe)*)
6. Copy the deployment URL, ending in `/exec`
7. Open that URL in a browser. You should see `{"ok":true,...}` — that confirms
   the deployment before you touch the site
8. Add both variables in **Vercel → Settings → Environment Variables**, then
   redeploy so the new build picks them up:

   ```
   VITE_LEAD_ENDPOINT = https://script.google.com/macros/s/…/exec
   VITE_LEAD_TOKEN    = the same string you set as SHARED_TOKEN
   ```

For local testing, put the same two lines in `.env.local` (see `.env.example`).

> **Important:** anything prefixed `VITE_` is compiled into the public
> JavaScript bundle. `VITE_LEAD_TOKEN` is therefore **not a secret** — it is a
> spam speed bump that stops bots hitting the endpoint at random, nothing more.
> Never put an API key or password in a `VITE_` variable.

#### What happens on submit

| Step | Where |
| --- | --- |
| Client-side validation | `src/components/Contact.jsx` |
| POST as `text/plain` (avoids a CORS preflight Apps Script can't answer) | `src/lib/submitLead.js` |
| Row appended, header row auto-created on first submission | `apps-script/Code.gs` |
| HTML table email sent, `Reply-To` set to the prospect | `apps-script/Code.gs` |

Sheet columns are `Timestamp, Name, Email, Phone, Company, Service, Budget,
Message, Source`. Change `COLUMNS` and the matching `appendRow_` call to adjust.

Because `Reply-To` is the prospect's address, hitting reply in Gmail answers
them directly.

#### Spam protection

A hidden honeypot field (`website`) is off-screen, `aria-hidden`, and skipped by
keyboard tabbing, so no real visitor can fill it. Anything that arrives with it
filled is silently discarded. Combined with the shared token this stops ordinary
form spam; for a serious volume problem, add Cloudflare Turnstile.

#### If it stops working

- **Nothing arrives:** open Apps Script → **Executions** to see the error.
- **Every submission fails with "Couldn't reach the server":** you redeployed
  the script and got a new `/exec` URL, or access is not set to *Anyone*.
- **Emails stop:** consumer Gmail allows ~100 `MailApp` sends per day.
- **You changed `Code.gs`:** you must **Deploy → Manage deployments → Edit →
  Version: New version**. Saving alone does not update the live web app.

---

## Structure

```
src/
  components/
    ui/            Reveal · SectionHeading · Button · Counter · Aurora
    Navbar · Hero · HeroVisual · SocialProof · About · Services · Projects
    CaseStudy · WhyChooseMe · Process · TechStack · Achievements
    Testimonials · FAQ · CTA · Contact · Footer
  data/            all content (see table above)
  hooks/           useActiveSection — IntersectionObserver navbar scroll-spy
  pages/           Home · NotFound
```

## Design system

Light and professional: an off-white page, white cards with soft layered shadows, and a
violet → indigo → blue accent. The CTA band and the footer stay dark navy on purpose —
they anchor the page and make the closing call to action stand out. To make those light
too, swap `bg-[linear-gradient(150deg,#0d0a2b,…)]` in `src/components/CTA.jsx` and
`bg-navy-950` in `src/components/Footer.jsx`, then flip their text colours back to
`text-ink` / `text-body`.

Tokens live in `@theme` at the top of `src/index.css`:

| Token group | Purpose |
| --- | --- |
| `--color-page` / `--color-card` / `--color-soft` | Page ground, raised cards, subtle bands |
| `--color-line` / `--color-line-strong` | Hairline and hover borders |
| `--color-ink` / `--color-body` / `--color-muted` / `--color-faint` | Heading, body, supporting, decorative text |
| `--color-brand-50…700` | Accent ramp, deepened for contrast on white |
| `--color-navy-*` | The inverse surfaces used by the CTA band and footer |

Reusable primitives sit just below: `.card` / `.card-hover` (the standard raised card),
`.glass`, `.gradient-text`, `.gradient-text-on-dark` (for the inverse bands),
`.gradient-ring`, `.grid-lines` / `.grid-lines-dark`. Change the palette there and it
propagates everywhere.

**Text contrast** (measured against white): ink 18.7:1, body 7.6:1, muted 4.8:1,
brand-600 6.2:1 — all clear WCAG AA for body text. `--color-faint` is 3.6:1 and is
reserved for decorative chrome (code line numbers, separators), never body copy.

## Notes on performance & accessibility

- Images are lazy-loaded with explicit `width`/`height`, so there is no layout shift.
- Vendor code is split into `motion` / `icons` / `vendor` chunks for long-term caching.
- Icons are imported by name so unused ones are tree-shaken out.
- Every animation is transform/opacity only, and the whole site honours
  `prefers-reduced-motion` (both in CSS and via Framer Motion's `useReducedMotion`).
- One `<h1>`, no heading-level skips, semantic landmarks, a skip link, labelled inputs,
  and visible focus rings throughout.

## Deploying to Vercel

`npm run build` outputs a static `dist/`. `vercel.json` is already committed and provides
the SPA rewrite React Router needs (without it, any path other than `/` returns a 404),
plus long-lived cache headers for hashed assets.

**1 — create the GitHub repo** at https://github.com/new (name it e.g. `portfolio`,
leave it empty — no README, no .gitignore).

**2 — push:**

```bash
git remote add origin https://github.com/Deepaktechsamy/portfolio.git
git push -u origin main
```

**3 — import to Vercel:** go to https://vercel.com/new, pick the repo, and accept the
detected settings — Framework **Vite**, build `npm run build`, output `dist`. No
environment variables are needed.

Every push to `main` redeploys automatically; pull requests get preview URLs.

### After the first deploy

Vercel gives you a `*.vercel.app` URL. Update the three placeholder URLs in `index.html`
so search engines and link previews point at the real site:

- `<link rel="canonical" href="…">`
- `<meta property="og:url" content="…">`
- `<meta property="og:image" content="…">` — and add the image at `public/og-image.png`
  (1200×630) so shared links show a preview card.

Also update `"url"` in the JSON-LD block near the bottom of `<head>`.

### Other hosts

`public/_redirects` covers Netlify. Cloudflare Pages needs the same single line in a
`_redirects` file, which is already there.
