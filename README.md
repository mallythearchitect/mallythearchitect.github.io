# malachicollins.org

Malachi Collins's personal site: who he is, his story, his service, his ventures and how to get involved.
Built from the design approved on Dec 27, 2026. Each section of the design is its own page, with a menu between them.

**Live at:** https://malachicollins.org (GitHub Pages, from this repo's `main` branch)

| Page | Address | What's on it |
|---|---|---|
| Home | `/` | Name, one-liner, mission lines, a door to each page, the Get involved band |
| Story | `/story/` | The chapters and the number tiles |
| Service | `/service/` | Student government, LEAD, CT Hacks |
| Ventures | `/ventures/` | Technically Enabled and AfterHours Academy (they link out) |
| Get involved | `/get-involved/` | The three doors and the contact buttons |
| Study hub | `/learn/` | Unlisted (not in the menu, hidden from search engines). Malachi picks what he's studying today, then works that path with check-offs: `#security-plus` (28-step SY0-701 path) and `#job-test` (a CodeSignal coding test: how it works, the stuck-question method, Python and SQL clue-word techniques). Shows progress, days left, pace and the last 14 days of check-offs. One self-contained file: `public/learn/index.html` |
| Security+ study path (old address) | `/security-plus/` | Forwards to `/learn/#security-plus`. Check marks carry over (same browser storage key). |

**The resume link must never move:** `https://malachicollins.org/portfolio/assets/Malachi-Collins-Resume.pdf`
is in job applications. The file lives at `public/portfolio/assets/Malachi-Collins-Resume.pdf`, and every Resume button
points to it. Old portfolio addresses (`/portfolio/`, `/portfolio/work.html`, `/portfolio/projects.html`,
`/portfolio/resume.html`) still open something useful.

## Template

This site is the template **Night & Gold**. A personal bio site: dark pages, gold accents, cream text, Fraunces and Inter. Its full description (look, colors, fonts, parts, motion, what to change to reuse it) is in the Template library: Bigger Canvas Drive › Sort › 6 · Runbooks › "Template library · websites and stores (Dec 27 2026).docx".

## How it's built

- [Astro](https://astro.build) 7 with TypeScript. Plain static pages, no server.
- `src/pages/`: one file per page.
- `src/layouts/Base.astro`: the shared shell (head tags, fonts, header, footer).
- `src/components/`: reusable parts: `Button`, `DoorCard`, `SectionHeading`, `PhotoFrame`, `MissionLines`,
  `InvolvedBand`, `Header`, `Footer`.
- `src/styles/tokens.css`: every color, font and spacing value. `src/styles/global.css`: base styles and the scroll effects.
- `src/data/`: all the words and links: `site.ts` (links and menu), `home.ts`, `mission.ts`, `story.ts`, `service.ts`,
  `ventures.ts`, `involved.ts`.
- `public/`: files served as they are: the resume PDF, pictures, the favicon, `CNAME`.

### Change the content

- Edit the file in `src/data/` and push. A story chapter with empty `text` stays off the page until it's filled in.
- A photo: put the file in `public/images/` and set `photo` on that item in `src/data/service.ts`
  (or `portrait` in `src/data/home.ts`). A frame with no photo isn't drawn at all.

### Scroll effects

Rise-in, lines lighting up (mission), drifting hero, pinned story title, the gold progress line under the header and the
hover lift on cards. They use CSS scroll-driven animation where the browser supports it. With Reduce Motion on, all motion is off.

## Run it on a computer

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check, then build into dist/
npm run preview    # serve dist/
```

Needs Node 22.23.4 or newer.

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages. You can also run it by
hand: Actions › Build and publish to GitHub Pages › Run workflow. GitHub Pages must be set to **Source: GitHub Actions**
(Settings › Pages). The custom domain `malachicollins.org` and Enforce HTTPS are set there too.

**Undo:** the site that was live before (the plain resume page) is kept on the branch `backup/live-resume-page-2026-12-27`
(also `resume-page`). The older front page and portfolio are on `backup/old-site-main-2026-12-27`. To put the resume
page back: Settings › Pages › Source: Deploy from a branch › `resume-page` / root › Save.

## What never goes on it

Home address, personal money, customer details, private company work. Photos only where Malachi is the subject.

## Steps taken

- **Dec 27, 2026, 3:39 PM ET:** job started from Malachi's approved designs and build brief.
- **3:45 PM:** checked what was live (the plain resume page from the `resume-page` branch) and the resume PDF
  (SHA-256 `1d7140edda72ceec9e62538d6e1fe196a5e49a7cb1aafd793408a2bdd4679e54`, the same file on both branches).
  Saved backups as branches: `backup/live-resume-page-2026-12-27` (6087bff) and `backup/old-site-main-2026-12-27` (f55fcaf).
- **3:50 to 3:56 PM:** built the Astro project: five pages, shared layout, tokens file, data files. Portrait: "Malachi Collins
  - LEAD Voice photo.jpg" from Drive, cropped to 4:5. Story chapter 1 (prep school) and the SGA and LEAD photos left off
  until Malachi fills them in. SGA wins taken from his resume (round 7, Dec 14, 2026). AfterHours Academy links to
  its Instagram. Type check: 0 errors. Checked every page at 1280 px and 390 px wide against the design file.
- **6:05 PM:** GitHub Pages source switched from a branch to GitHub Actions (done from Malachi's Mac). The custom domain
  stayed `malachicollins.org`.
- **6:07 PM:** `astro-site` fast-forwarded into `main` (8503c15). The workflow built and published it in about a minute.
- **6:10 to 6:30 PM:** checked live: the home page loads over HTTPS with no warning, plain http forwards to https,
  `/portfolio/` forwards to the home page, and `/portfolio/assets/Malachi-Collins-Resume.pdf` opens the resume PDF.
- **6:35 PM:** build log saved in Drive (Sort › Personal Trajectory). Phone screenshots (390 px wide) taken of every page.

## Hosting log

Every time something goes up or comes down on malachicollins.org, it gets a row here. Same format as the
thebiggercanvas.com and Technically Enabled logs.

| Date | Address | What changed | How | How to undo |
|---|---|---|---|---|
| 2026-12-27, 3:45 PM | malachicollins.org | Backups saved. Nothing taken down. | Branches `backup/live-resume-page-2026-12-27` (6087bff, the live resume page) and `backup/old-site-main-2026-12-27` (f55fcaf, the older portfolio). | Nothing to undo. |
| 2026-12-27, 6:07 PM | malachicollins.org | The plain resume page swapped for the new five-page site (Home, Story, Service, Ventures, Get involved). The resume link stays at `/portfolio/assets/Malachi-Collins-Resume.pdf`; old `/portfolio/` addresses forward to the new pages. | GitHub Pages source set to GitHub Actions (6:05 PM). `main` now holds the Astro site; `.github/workflows/deploy.yml` publishes every push. DNS unchanged. | Settings › Pages › Source: Deploy from a branch › `resume-page` / root › Save. |
- **Jan 1, 2027, 12:05 PM ET:** added the Security+ study path at `/security-plus/` at Malachi's ask. It's one self-contained HTML file in `public/security-plus/`, kept out of the menu and marked noindex. Check marks save in the visitor's own browser. The LEAD Ops Hub security file link was left off this public copy (site rule: no private company work).
- **Jan 2, 2027, about 9:00 AM ET:** at Malachi's ask, turned the Security+ page into a study hub at `/learn/` with a picker for each path: Security+ and a job coding test. Rewrote the page code as one engine that runs any path, with today's pick, progress rings, days left, a pace line and a 14-day check-off log (saved in the visitor's browser, key `study-hub-log-v1`). `/security-plus/` now forwards to `/learn/#security-plus`; its check marks carry over. Still unlisted and noindex. This public copy leaves out the employer names, pay, interview prep and links to his application files; the full copy is in his Drive only.
