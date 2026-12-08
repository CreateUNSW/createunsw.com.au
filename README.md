# createunsw.com.au

The website of CREATE UNSW (CREATE NSW Inc.), live at **https://www.createunsw.com.au**.

It's a static site built with [Astro](https://astro.build), styled with [Bootstrap 5](https://getbootstrap.com/docs/5.3/) and plain CSS, and hosted on GitHub Pages.
Most content is in Markdown and YAML files, so day-to-day edits don't need any coding.

> The site was migrated from Jekyll (Ruby/SCSS) to Astro (JavaScript) in December 2026.

---

## Contents

- [Getting started](#getting-started)
- [Publishing changes](#publishing-changes)
  - [Mapbox token](#mapbox-token)
- [How the project is organised](#how-the-project-is-organised)
- [Editing content](#editing-content)
  - [Executives (Team page)](#executives-team-page)
  - [Projects](#projects)
  - [Page text (About, Contact, Outreach, Store)](#page-text-about-contact-outreach-store)
  - [Navigation, footer, partners and cards](#navigation-footer-partners-and-cards)
  - [Site-wide settings](#site-wide-settings)
  - [Images](#images)
  - [Adding a new page](#adding-a-new-page)
  - [Media (archived newsletters)](#media-archived-newsletters)
  - [Kit pages](#kit-pages)
- [Writing Markdown for this site](#writing-markdown-for-this-site)
- [Styles](#styles)
- [JavaScript](#javascript)
- [Keeping dependencies up to date](#keeping-dependencies-up-to-date)
- [Troubleshooting](#troubleshooting)
- [Regular maintenance checklist](#regular-maintenance-checklist)

---

## Getting started

### What you need

- **[Node.js](https://nodejs.org) 26 (LTS)**. Version 22.23.4 or newer works; the exact version used for deploys is in `.nvmrc`.
  If you use [nvm](https://github.com/nvm-sh/nvm), run `nvm use` in the project folder.
- **[Git](https://git-scm.com)** and write access to the GitHub repository.
- Any code editor. [VS Code](https://code.visualstudio.com) with the official **Astro** extension gives syntax highlighting for `.astro` files.

### Run the site on your computer

```sh
git clone https://github.com/CreateUNSW/createunsw.com.au.git
cd createunsw.com.au
npm install        # first time, and whenever package.json changes
npm run dev        # starts a local server at http://localhost:4321
```

The dev server reloads the page as you save files. Stop it with `Ctrl + C`.

### Other commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server with live reload |
| `npm run build` | Builds the finished site into `dist/` (the same thing GitHub does when deploying) |
| `npm run preview` | Serves the `dist/` build locally so you can check it before pushing |

Run `npm run build` before pushing anything bigger than a text change. If it builds locally, it will build on GitHub.

---

## Publishing changes

The live site updates automatically: **every push to the `master` branch is built and deployed to GitHub Pages** by
`.github/workflows/deploy.yml`. It usually takes 1–2 minutes.

1. Make your changes on a branch and check them with `npm run dev`.
2. Run `npm run build` to make sure it builds.
3. Commit, push, and open a pull request into `master` (or push to `master` directly for small text fixes, if that's how the team works).
4. Watch the **Actions** tab on GitHub. A green tick means the new version is live; a red cross means the build failed and the old version stays up. Open the failed run to see the error.

### One-time GitHub settings

These should already be set. Check them if deploys ever stop working.

- **Settings → Pages → Build and deployment → Source** must be **GitHub Actions**.
- **Custom domain** is `www.createunsw.com.au`. It comes from `public/CNAME`; don't delete that file.
- **Settings → Secrets and variables → Actions → Variables** has `PUBLIC_MAPBOX_TOKEN` (see below).

### Mapbox token

The store map's Mapbox token is **not stored in the code**. GitHub blocks pushes that contain API tokens.

- **On GitHub:** add a repository *variable* (not a secret) named `PUBLIC_MAPBOX_TOKEN` with the token as its value. The deploy
  workflow passes it to the build.
- **On your computer (optional):** copy `.env.example` to `.env` and paste the token in. `.env` is git-ignored. Without it, the
  local map just shows OpenStreetMap tiles instead.

The token is a Mapbox *public* token (it starts with `pk.`), so it ends up visible in the site's JavaScript. That's expected.
To stop other sites using it, restrict it to `createunsw.com.au` under **URL restrictions** in the Mapbox account. Never put
a secret token (`sk.…`) here.

---

## How the project is organised

```
createunsw.com.au/
├── public/                  Files served as-is
│   ├── images/              All images (see "Images" below)
│   └── CNAME                Custom domain for GitHub Pages
├── src/
│   ├── content/             CONTENT: Markdown files
│   │   ├── people/          One file per executive (Team page)
│   │   ├── projects/        One file per project (/projects/...)
│   │   ├── pages/           Text of About, Contact, Outreach, Store and kit pages
│   │   ├── media/           Old newsletters (archived)
│   │   └── products/        Old store products (kept for reference, not published)
│   ├── data/                CONTENT: YAML lists (nav, footer links, partners, cards)
│   ├── pages/               One file per URL; decides what each page shows
│   ├── layouts/             Page skeletons shared by many pages
│   ├── components/          Reusable pieces: header, footer, hero cover, profiles…
│   ├── lib/                 Helper code (site settings, sorting, date formatting)
│   ├── scripts/             JavaScript that runs in the browser
│   ├── styles/              CSS
│   └── content.config.ts    Rules for what each Markdown file's front matter may contain
├── .github/workflows/       Automatic deploy
├── astro.config.mjs         Astro settings
├── package.json             Dependencies and npm commands
└── .nvmrc                   Node version
```

**Rule of thumb:** to change *what the site says*, edit `src/content/` or `src/data/`. To change *how the site looks or works*,
edit `src/pages/`, `src/layouts/`, `src/components/` or `src/styles/`.

### Which file makes which page

| URL | Page file | Content comes from |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | `src/data/home-cards.yml` |
| `/about/` | `src/pages/about.astro` | `src/content/pages/about.md`, `src/data/achievements.yml` |
| `/team/` | `src/pages/team/index.astro` | `src/content/people/` |
| `/team/past-executives/` | `src/pages/team/past-executives.astro` | `src/content/people/` |
| `/events/` | `src/pages/events.astro` | `src/data/our-events.yml` + Facebook events feed |
| `/projects/` | `src/pages/projects.astro` | `src/content/projects/` |
| `/projects/<slug>/` | `src/pages/projects/[slug].astro` | one file in `src/content/projects/` |
| `/outreach/` | `src/pages/outreach.astro` | `src/content/pages/outreach.md`, `src/data/outreach-events.yml` |
| `/store/` | `src/pages/store.astro` | `src/content/pages/store.md` |
| `/contact/` | `src/pages/contact.astro` | `src/content/pages/contact.md` |
| `/media/` and `/media/newsletters/<slug>/` | `src/pages/media.astro`, `src/pages/media/[...path].astro` | `src/content/media/` |
| Any other `/<name>/` | `src/pages/[page].astro` | `src/content/pages/<name>.md` |
| 404 page | `src/pages/404.astro` | — |

---

## Editing content

Content files are Markdown (`.md`) with a **front matter** block at the top: settings between two `---` lines,
written in YAML (`key: value`). The text below the second `---` is the page body.

```markdown
---
title: About
subtitle: Student-Led / Project Starters / Maker Club
---
## A heading

Some text.
```

YAML tips:

- Put text in quotes if it contains a colon, `#`, or starts with a special character: `role: "President: 2026"`.
- Leave a value empty if you don't need it (`image:`), rather than deleting the line.
- Indentation matters for lists. Use spaces, not tabs.

If a front matter value is the wrong type (e.g. a missing `title` or a badly formatted date), `npm run dev` / `npm run build`
shows an error naming the file. The rules are in `src/content.config.ts`.

### Executives (Team page)

Each person is one file in `src/content/people/`, named after them without spaces, e.g. `JaneCitizen.md`:

```markdown
---
title: "Jane Citizen"
role: "Director of Projects"
index: 5
year: "2027"
status: current_executive
image: /images/people/JaneCitizen.jpg
degree:
email:
linkedin-url:
---
```

| Field | Meaning |
| --- | --- |
| `title` | Full name, as displayed |
| `role` | Their position |
| `index` | Position on the Team page (1 = first). Only used for current executives and founders |
| `year` | The year they served, in quotes, e.g. `"2027"` |
| `status` | `current_executive`, `past_executive` or `founder` |
| `image` | Photo path (see [Images](#images)). Leave empty to use the default avatar |
| `degree`, `email`, `linkedin-url` | Optional, not currently shown on the site |

Anything written below the front matter isn't shown on the site.

**Ordering:**

- `/team/`: current executives, by `index`.
- `/team/past-executives/`: founders by `index`, then past executives grouped by `year` (newest first). Within a year
  they're listed by file name in reverse alphabetical order (this matches the old site).

**Handing over to a new executive team (once a year):**

1. For each outgoing executive, change `status: current_executive` to `status: past_executive`. Keep their `year`.
2. Add a file for each new executive with `status: current_executive`, the new `year` and an `index` for the order.
3. Put photos in `public/images/people/`. Square photos work best, because they're cropped into a circle.
4. Update the Team page banner (`image` in `src/pages/team/index.astro`) if there's a new team photo.

If someone serves again in a later year, create a second file (e.g. `JaneCitizen2027.md`) rather than editing the old one,
so their earlier role stays in the history.

### Projects

Each project is one file in `src/content/projects/`, published at `/projects/<slug>/`:

```markdown
---
title: DRC 2027
slug: drc-2027
categories:
- DRC (Droid Racing Competition)
date: 2027-06-01 12:00:00 +1000
author: CREATE DRC Team
image: /images/projects/drc/drc-2027.jpg
location: QUT, Brisbane
completedate: 1 July 2027
link:
teamlogo:
---
Write about the project here.

SECTION

## Another section

More text.
```

| Field | Meaning |
| --- | --- |
| `title` | Project name |
| `slug` | The URL part: lowercase, hyphens, no spaces. Must be unique |
| `categories` | One or more categories. The filter buttons on `/projects/` are made from these automatically, so reuse existing names exactly (e.g. `Project Illuminate`, `Starters`, `DRC (Droid Racing Competition)`) unless you want a new button |
| `date` | Controls the order on `/projects/` (newest first) and the "Written by … on …" line |
| `author` | Shown as "Written by …" |
| `image` | Tile image on `/projects/` and the project page's banner |
| `location`, `completedate` | Optional lines under the title in the banner |
| `link` | Optional. If set, the tile on `/projects/` links to this URL instead of the project page |
| `teamlogo` | Not currently used |

### Page text (About, Contact, Outreach, Store)

Edit the Markdown in `src/content/pages/`: `about.md`, `contact.md`, `outreach.md`, `store.md`.
The front matter sets the banner at the top of the page:

| Field | Meaning |
| --- | --- |
| `title` | Big heading in the banner, and the browser tab title |
| `subtitle` | Line under the heading |
| `description` | Text used by Google and link previews (optional) |
| `image` | Banner image |
| `btn-name`, `btn-url` | Optional yellow button in the banner |
| `btn2-name`, `btn2-url` | Optional second (outlined) button |

Some parts of these pages come from elsewhere: the achievement cards on About (`src/data/achievements.yml`), the workshop
cards on Outreach (`src/data/outreach-events.yml`) and the "Get Involved" cards on Contact (`src/components/GetInvolved.astro`).

The store map on `/store/` is drawn into `<div id="salesmap"></div>` in `store.md`; keep that line. The map markers are
in `src/scripts/store-map.js`. The map uses Mapbox tiles when a Mapbox token is set (see
[Mapbox token](#mapbox-token)), and free OpenStreetMap tiles otherwise.

### Navigation, footer, partners and cards

These lists live in `src/data/` as YAML:

| File | What it controls | Fields per item |
| --- | --- | --- |
| `nav.yml` | Top navigation bar | `name`, `link` |
| `about-create.yml` | Footer "About CREATE" links | `name`, `url` |
| `helpful-links.yml` | Footer "Helpful Links" | `name`, `url` |
| `partners.yml` | Partner logos above the footer | `name`, `logo`, `url` |
| `home-cards.yml` | "About CREATE" cards on the home page | `title`, `description`, `image`, `alt`, `btn-text`, `btn-link` |
| `our-events.yml` | Event cards on `/events/` | `title`, `image`, `list` (bullet points) |
| `outreach-events.yml` | Workshop cards on `/outreach/` | `title`, `image`, `alt`, `description` (list of paragraphs) |
| `achievements.yml` | Achievement cards on `/about/` | `title`, `description`, `icon` (file in `public/images/icons/`), `alt` |

Example: adding a partner.

```yaml
- name: New Sponsor
  logo: /images/logos/new-sponsor.png
  url: https://example.com/
```

### Site-wide settings

`src/lib/site.ts` holds the site title and description, the contact emails, social media links, the Arc membership signup
link and the logo paths. Change a value there and it updates everywhere it's used (header, footer, "Get Involved" cards…).

### Images

- Put images in **`public/images/`**, in a subfolder if it fits (`people/`, `projects/`, `logos/`, `banner/`…).
- Refer to them **without** `public`: `public/images/people/JaneCitizen.jpg` → `/images/people/JaneCitizen.jpg`.
- **File names are case-sensitive on the live site.** `Photo.JPG` and `photo.jpg` are different files; a mismatch works
  on some computers but shows a broken image online. Copy the exact name.
- Avoid spaces in new file names; use hyphens.
- Resize and compress photos before adding them (around 1600px wide and a few hundred KB is plenty for banners; ~600px for
  profile photos). Large images slow the site down and bloat the repository.

### Adding a new page

**A simple text page** (banner + Markdown): add `src/content/pages/<name>.md` with the front matter from
[Page text](#page-text-about-contact-outreach-store). It's published automatically at `/<name>/`. To use a different URL,
add `permalink: something` to the front matter. To link to it from the navigation bar, add it to `src/data/nav.yml`.

**A page with custom layout:** create `src/pages/<name>.astro`. Start by copying a similar page, e.g. `src/pages/events.astro`,
which uses `PageLayout` to get the header, banner and footer:

```astro
---
import PageLayout from '../layouts/PageLayout.astro';
---

<PageLayout title="My Page" subtitle="A subtitle" image="/images/banner/my-banner.jpg">
  <h2>Hello</h2>
  <p>Any HTML here.</p>
</PageLayout>
```

Use `BaseLayout` instead of `PageLayout` for a page without the banner (see `src/pages/index.astro`).

### Media (archived newsletters)

`/media/` lists the old 2017 newsletters in `src/content/media/`. It's archived, but new posts can be added the same way:
fields `title`, `slug`, `categories` (e.g. `newsletters`), `date`, `author`, `image`. Each post is published at
`/media/<category>/<slug>/`.

### Kit pages

`/sumobots/`, `/SOLA2051/` and `/illuminate-workshop/` are single-product pages from `src/content/pages/`. They use
`layout: productdetails` and the fields `title`, `image`, `price`, and optionally `out-of-stock: true` and
`out-of-stock-message`. The main store is at https://store.createunsw.com.au/, separate from this repository.

The `/catalogue/`, `/BIOM1010/` and `/motionlamp/` pages and `src/content/products/` are left over from the old on-site
store and aren't linked anywhere.

---

## Writing Markdown for this site

- **`SECTION`**: a line containing only the word `SECTION` (in capitals) starts a new section with spacing around it.
  Used in page text and project write-ups.
- **HTML is allowed** inside Markdown, e.g. Bootstrap alerts:
  `<div class="alert alert-primary" role="alert">Message</div>`.
- **Two images side by side:** `<img src="/images/a.jpg" class="contentimg">` twice in a row (they stack on phones).
- **Full-width image:** add `#post` to the end of the image URL: `![](/images/photo.jpg#post)`.
- Links to other pages on the site should start with `/`, e.g. `[our projects](/projects/)`.

---

## Styles

- **Bootstrap 5.3** is loaded from npm. Use Bootstrap 5 class names when writing HTML (`fw-bold`, `ms-auto`, `me-2`,
  `text-bg-light`, the `row` / `col-md-*` grid…). See the [Bootstrap docs](https://getbootstrap.com/docs/5.3/).
- **`src/styles/bootstrap-theme.css`** sets CREATE's colours on Bootstrap: `primary` is CREATE blue, `warning` is CREATE orange,
  `danger` is CREATE red. So `btn-primary`, `bg-primary`, `text-warning` etc. are already on-brand. The end of this file keeps some
  of Bootstrap 4's spacing (gutters, card and alert padding…), so the layout looks as it did before the migration.
- Brand colours are available as CSS variables anywhere: `var(--create-blue-02)`, `var(--create-orange-02)`,
  `var(--create-red-02)`, etc. (full list at the top of `bootstrap-theme.css`).
- Site styles: `general.css` (fonts, header, footer, cards, team grid), `cover.css` (banners), `projects.css` (project grid),
  `store.css` (map and product pages).
- **Icons** are [Font Awesome 7 Free](https://fontawesome.com/search?o=r&ic=free): `<i class="fa-solid fa-star"></i>` or
  `<i class="fa-brands fa-instagram"></i>`.
- The font is [Urbanist](https://fonts.google.com/specimen/Urbanist), loaded from Google Fonts in `src/components/Head.astro`.

---

## JavaScript

Browser scripts live in `src/scripts/` and are plain JavaScript (no jQuery):

| File | Does |
| --- | --- |
| `main.js` | Mobile menu, back-to-top button, opening external links in a new tab (every page) |
| `project-filters.js` | Category filter buttons on `/projects/` |
| `store-map.js` | Leaflet map on `/store/` |

The Facebook events feed on `/events/` is Facebook's own embed code, in `src/pages/events.astro`.

---

## Keeping dependencies up to date

Dependencies are listed in `package.json`: `astro`, `bootstrap`, `@fortawesome/fontawesome-free`, `leaflet`, `js-yaml`.
Dependabot opens pull requests for updates every week.

- **Minor and patch updates** (e.g. 7.4 → 7.5): usually safe. Merge after the pull request's build passes.
- **Major updates** (e.g. Astro 7 → 8, Bootstrap 5 → 6): read the project's upgrade guide first, update on a branch, and click through
  every page with `npm run dev` before merging. Bootstrap and Font Awesome major versions rename classes.
- To update by hand: `npm outdated` shows what's behind; `npm update` installs minor updates; commit the changed `package-lock.json`.

Always commit `package-lock.json`, so GitHub builds with exactly the versions you tested.

`astro.config.mjs` sets `compressHTML: true` so spaces between buttons, icons and links are kept. Leave it on unless you
check every page for elements that run together.

---

## Troubleshooting

**My change doesn't show up locally.** Save the file, then stop `npm run dev` (`Ctrl + C`) and start it again. Hard-refresh the
browser (`Cmd + Shift + R` / `Ctrl + Shift + R`). If that doesn't help, delete the `.astro/` and `dist/` folders and restart.

**A page keeps reloading or shows the wrong thing.** Check for a leftover file with the same name in `public/`. A file at
`public/x.html` clashes with a page at `/x/`. Copying a zip over an existing folder doesn't delete removed files, so old files
can linger.

**Build fails with a front matter / schema error.** The message names the file and the field. Usually a missing `title`,
a date not in `YYYY-MM-DD` format, or YAML indentation. Compare with a working file in the same folder.

**An image shows on my computer but not online.** The file name's capitalisation doesn't match (see [Images](#images)).

**The deploy failed.** Open the failed run in the repository's **Actions** tab and read the error. If `npm run build` works on
your computer, check the Node version matches `.nvmrc` and that `package-lock.json` is committed.

**The site is down or shows a GitHub 404.** Check **Settings → Pages**: the source must be "GitHub Actions" and the custom domain
`www.createunsw.com.au`.

---

## Regular maintenance checklist

**Every term**
- Update the sales stall time and place in `src/content/pages/store.md`.
- Check the event cards (`src/data/our-events.yml`) are still accurate.

**Every year**
- Hand over the Team page (see [Executives](#executives-team-page)).
- Update the exam periods in `src/content/pages/outreach.md`.
- Add new projects and update banners or photos that look dated.
- Merge pending Dependabot updates and check the site still builds.
- Check the partner logos and footer links are current.
