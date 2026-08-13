# Towns You Drive Past

Static site for the [Towns You Drive Past](https://www.youtube.com/@townsyoudrivepast)
YouTube channel. Astro, no framework runtime, no build-time services — one HTML file per
town, deployable free on Cloudflare Pages or GitHub Pages.

The point of the site isn't to be a funnel into YouTube. It's to catch the Google searches
YouTube can't: *what's in Gayndah*, *is it worth stopping at Maryborough*, *somewhere to
break the drive*. Nobody is competing for those queries. Each town page is a real
write-up with the film embedded in it.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview  # serve dist/ locally
npm run check    # type-check .astro files
```

## Do these three things first

1. **Add the video IDs.** Both towns ship with `video.id: TODO`, which renders a
   placeholder card instead of a player. Replace with the 11 characters after `watch?v=`
   in `src/content/towns/maryborough.md` and `gayndah.md`.
2. **Fix the upload dates.** `video.published` in both files is a guess. It becomes the
   `uploadDate` in the VideoObject markup, and a date that disagrees with YouTube is worse
   than no date. Match the real ones.
3. **Set `SITE_URL`.** In `src/site.config.mjs`, and in `public/robots.txt`. Canonical
   URLs, the sitemap and social cards all read from it.

Maryborough has `sources: []` — its YouTube description didn't list any. Worth filling in;
outbound links to the museum, the council and the heritage register are the cheapest
credibility signal a new site has.

## Adding a town

Copy `src/content/towns/_TEMPLATE.md` to `src/content/towns/<slug>.md`. The filename is
the URL (`gayndah.md` → `/towns/gayndah/`). Set `draft: false` when it's ready.

Everything structural lives in frontmatter and is validated on build — a typo in a field
name fails the build rather than silently rendering nothing. The schema is
`src/content.config.ts`; error messages point at the exact file and field.

The markdown body is the write-up. **This is the part that earns search traffic.** A page
that's just an embed and two sentences won't get indexed at all — Google treats it as a
thin duplicate of the YouTube page. Aim for 400+ words that say something the council
website doesn't.

Frontmatter gives you, in order down the page:

| Field      | Renders as                                                       |
| ---------- | ---------------------------------------------------------------- |
| `facts`    | The strip of hard numbers under the hero                         |
| `chapters` | Sidebar list; clicking one seeks the embedded player             |
| `stops`    | "What we visited" — the practical, linkable section              |
| `sources`  | Sidebar links                                                    |
| `location` | Hero meta line, OpenStreetMap/Google Maps links, and `geo` markup |

Images are optional. Without a `hero`, cards and social previews use the YouTube
thumbnail. To use your own still, drop it in `public/towns/` and reference it from the
root: `hero.src: /towns/gayndah.jpg`.

## Deploying free

**Cloudflare Pages** (recommended — root path, no `base` to worry about, free analytics):

1. Push this repo to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo.
3. Build command `npm run build`, output directory `dist`.
4. Set `SITE_URL` to the `*.pages.dev` URL it gives you and push again.

**GitHub Pages** — works, with one wrinkle: a *project* site is served from
`/towns_you_drive_past/`, so set `BASE = '/towns_you_drive_past/'` in
`src/site.config.mjs` as well as `SITE_URL`. All internal links go through the `url()`
helper in `src/lib/util.mjs`, so they'll pick it up. Add the
[Astro GitHub Pages workflow](https://docs.astro.build/en/guides/deploy/github/) and set
Pages to deploy from Actions.

Adding a real domain later is a DNS change plus one line in `site.config.mjs`. Nothing
else references the host.

## Design

Palette and type come straight off the brand sheet, as tokens in
`src/styles/global.css`:

| Token     | Hex       | Used for                          |
| --------- | --------- | --------------------------------- |
| Deep Bush | `#1E2A24` | Body text, dark sections, footer  |
| Red Dirt  | `#B24D2A` | Accents, links, buttons           |
| Dusty Clay| `#D2A26A` | Secondary accents on dark         |
| Gum Leaf  | `#7A846D` | Muted text, icon fills            |
| Sand      | `#F2E9D8` | Page background                   |

Oswald Bold for headings (uppercase), Montserrat SemiBold for the letterspaced eyebrow
labels, Montserrat Regular for body. Both are self-hosted via `@fontsource` — no Google
Fonts request, no third-party connection on load.

There's a dark scheme that follows the OS setting: it flips to Deep Bush ground with Sand
text. Everything is driven by the tokens at the top of `global.css`.

Two things to know about the graphics:

- `Icon.astro` holds the brand iconography (windmill, water tank, shed, truck, Australia)
  as inline SVG. The Australia outline is hand-simplified — fine at badge size, swap in a
  proper generalised coastline if you ever run it large.
- `Logo.astro` is a type-only lockup, not the circular badge. Export the badge from the
  brand sheet to `public/logo.png` and swap the `.logo__mark` span for an `<img>`.

## Performance and privacy

The YouTube embed is a click-to-load facade: the page ships a thumbnail and requests
nothing from YouTube until someone hits play, then uses `youtube-nocookie.com`. Chapter
clicks rebuild the iframe with `?start=` rather than loading the IFrame API — one extra
request per click, but no extra JS on the page. Total JS on a town page is under 2 KB.

## SEO, briefly

Generated per town: canonical URL, OpenGraph/Twitter tags, `VideoObject` JSON-LD with
`Clip` parts for the chapters, `BreadcrumbList`, and `GeoCoordinates`. Plus a sitemap
(`/sitemap-index.xml`) and an RSS feed (`/rss.xml`).

Realistic expectations: a new site on a `*.pages.dev` subdomain takes six to twelve months
to rank for anything, and the markup above only helps once the *writing* is worth ranking.
The structured data is table stakes, not the strategy.
