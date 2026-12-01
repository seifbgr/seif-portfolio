# Data, BI & AI Automation Consultant — one-page portfolio

React + Vite + Tailwind CSS v4 + Lucide icons. Static build, deployable for free.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## 1. Edit your details (one file)
Everything shown on the page lives in **`src/data/portfolioData.ts`**. Search for `TODO`:

| What | Field |
|---|---|
| Name, initials, location | `profile.name`, `profile.initials`, `profile.location` |
| Booking link (Calendly / Cal.com) | `profile.bookingUrl` |
| Email (with Copy button) | `profile.email` |
| LinkedIn | `profile.linkedinUrl` |
| Prices | `pilotOffers[].price` |
| Tools / industries | `tools`, `industries` |
| Bio | `about.bio` |

While a link still starts with `[`, buttons scroll to the contact section instead of breaking.

## 2. Photo, logos & Loom videos
- **Photo:** replace `src/assets/seif-bouguerra.webp` (portrait 4:5, ~720×900).
- **Logos:** SVGs in `src/assets/logos`, registered in `src/logos.ts`. Use them by key in `tools` and `caseStudies[].logos`.
- **Animated demos:** `src/components/demos/` (Power BI, Gmail → n8n → Excel, Slack). They are React animations, not video files, so they stay sharp and light. Texts and numbers are inside each file; all fictional.
- **Loom:** set `caseStudies[].loomUrl` to your Loom share link and a "Full walkthrough on Loom" link appears.

Only use anonymised or fictional data. Never publish employer or client data, screenshots or project names.

## 3. Deploy in 2 minutes
**Vercel:** push the folder to a GitHub repo → vercel.com → *Add New Project* → import the repo. Vercel detects Vite (build `npm run build`, output `dist`). Deploy.

**Netlify:** push to GitHub → app.netlify.com → *Add new site → Import from Git* → build command `npm run build`, publish directory `dist`.
No Git? Run `npm run build` and drag the `dist` folder onto app.netlify.com/drop.

**GitHub Pages:** already set up in `.github/workflows/deploy.yml`. In the repo, open Settings → Pages → Source and pick **GitHub Actions**. Every push to `main` then rebuilds and publishes the site at `https://<user>.github.io/<repo>/`. Asset paths are relative (`base: './'`), so the sub-path works.

Then connect your own domain (e.g. `yourname.eu`) in the host's domain settings.
