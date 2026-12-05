@AGENTS.md

# tryvibely.app

Vibely's website: the landing page, the help center (handbook and articles) and the legal pages. How it deploys, and the rules every site here follows, are in `../CLAUDE.md`. Rules for every agent are in `../../CLAUDE.md`.

1. Help center text is in `content/` (`handbook/`, `articles/`), written by the editor (`/editor`). Use the words in Vibely's glossary, `../../ios/Vibely/CONTEXT.md` ("Vibely help").
2. The legal pages are `app/(site)/privacy`, `terms` and `support`, with the shared details in `app/(site)/legal.tsx`. Slouly's site started from the same text, so a legal wording fix here usually belongs there too.
3. `yarn dev` serves it on port 3000 (also `vibely-site` in `.claude/launch.json` at the repo root). `yarn build` then `yarn preview` serves the built site from `out/` on port 3001 the way GitHub Pages does (`vibely-site-built`): the way to check search, which only exists after a build.

## Help center

Modelled on Procreate's help site: a **handbook** at `/handbook` (the reference, one page per part of the app, in chapters) and **articles** at `/articles` (dated tutorials and news). Decided October 2026.

1. **Scope:** iPhone and English only for now. The site's dark look and Geist font; a look of its own is a later pass.
2. **The handbook describes the app as it is today,** one version, shown as "Written for Vibely x.y.z" (`appVersion` in `content/handbook/chapters.ts`). Never describe what's planned.
3. **Pages are MDX** exporting a `meta` object. Handbook pages: `title`, `description`, `order`; the chapter is the folder, and `chapters.ts` sets the chapters' order and names (a chapter with no pages stays out of the sidebar). Articles: `title`, `description`, `kind` (`tutorial` or `news`), `date`, `updated`, `cover`.
4. **One page per clip type:** each of the 31 clip types is a page of its own in the Clips chapter (`content/handbook/clips/<slug>.mdx`), with the tiles that add it as sections (the 14 Spectrum tiles are one page, Spectrum). Text and Image have their own pages; the Stickers are pictures on an Image clip, so they're a section of Image. Each page has one picture, `public/screenshots/handbook/clips/<slug>.png`: the clip just added in a blank project with the demo song, selected, its Settings panel open. Decided 2026-12-04, replacing one page per family (October 2026), so people land on the clip they searched for. Effects follow the same rule (decided the same day): one page per effect in the Effects chapter (`content/handbook/effects/<slug>.mdx`, 41 pages in the picker's order: Light, Distortion, Motion, Color, Retro) after a **Using effects** page on the Effects panel, the picker and Copy Effects. Each effect page shows a `BeforeAfter` (the preview without and with the effect) and then the full screenshot with the effect's settings open, `public/screenshots/handbook/effects/<slug>.png`. They're shot in one square (1:1) project on a solid charcoal background (a Solid Color clip, #2B2B2B, the whole song), with one object shown at a time: the VIBELY text (140px) for glows and edges, the Bars Spectrum (32 bands, 1000px) for motion, and a photo (800px) for distortions, colors and retro looks. The three before pictures are `before-text.png`, `before-spectrum.png` and `before-image.png`. Decided 2026-12-05: a dark, untinted background, never black or blue.
5. **Components** (`app/(site)/_components/`): `Picture` (a PNG served as its AVIF copy, used by the others below), `Screenshot` (numbered `markers`, an `outline` around one control, a `crop`, all as fractions of the picture so a retaken screenshot keeps them), `BeforeAfter` (two screenshots of a square project side by side, cut to the preview, captioned Before and After), `MarkerHeading`, `Steps` and `Step`, `Tip`, `Caution`, `LearnMore`, `Device` (a screenshot in the iPhone frame). Put a marker beside its control, not on it. Headings have no ids, so a link to `#a-heading` goes nowhere.
6. **Pictures** are real Simulator screenshots of the iPhone app at full size (1206 x 2622), dark, status bar at 9:41: `public/screenshots/handbook/<name>.png` and `public/screenshots/tutorials/<slug>/<NN>.png`. A tutorial's `updated` date changes when its pictures do; news is never refreshed.
   - **Light copies for slow connections:** every PNG the pages show (screenshots, the templates' list pictures, the introduction's phone screens) has an AVIF beside it, about a tenth of its size, which browsers load instead; old browsers get the PNG. `yarn images` makes them with macOS's `sips` at quality 70 (at 50 flat dark backgrounds band), remaking only missing or outdated ones, and the `.avif` is committed with its `.png`. A PNG with no AVIF stops `yarn build`. Decided 2026-12-05: an effect page went from about 2.5 MB of pictures to under 300 KB.
   - **The home page video** is cut to what it's shown at: 600 pixels wide, no sound, H.264 at `-crf 26` and VP9 at `-crf 38`, about 1.3 MB each (it was 33.5 MB), with a JPEG poster (`preview.jpg`). The header logo is 210 pixels, three times its size on screen.
7. **Tutorial titles** are phrased the way people search ("How to make a Spotify Canvas on iPhone").
8. **Search** (built 2026-12-05): Pagefind (pinned at 1.6.0) indexes the built pages after `next build` (`yarn build` runs both, and so does the deploy workflow) into `out/pagefind/`, and the search runs in the browser, so it works on GitHub Pages with no server. Only what's marked `data-pagefind-body` is indexed: the handbook pages' and articles' title and text, not the sidebar, breadcrumbs or legal pages; `data-pagefind-meta="chapter:..."` is the line above each result. The box is `HandbookSearch` at the top of the handbook's contents; while there's a query its results take the contents' place. Under `yarn dev` it says search can't load, since there's no index.
9. **SEO** (built 2026-12-05): every handbook page and article sets its own title ("<Page> - Vibely Handbook"), description, canonical URL and link preview through `pageMetadata` in `lib/social.tsx` (a page's preview otherwise falls back to the home page's). The preview image is a card made at build time, `<page>/card.png` (`card.png/route.tsx` beside the page: the title, the chapter and the page's first picture); Next's own `opengraph-image` file was rejected because its output has no `.png` extension and GitHub Pages wouldn't serve it as an image. Lists use the site banner. `app/sitemap.ts` lists every page from the same lists the pages use, `app/robots.ts` allows everything and points to it, and handbook pages and articles carry breadcrumb data (`BreadcrumbJsonLd`). No HowTo markup (Google stopped showing it in 2023). Adding the sitemap in Google Search Console is the developer's account step.

## Template pages

Each template has a page at `/templates/<slug>` with a looping preview, a Download template button for its JSON and three steps to import it, listed at `/templates` (linked from the footer). The home page shows the two newest under a "Templates" heading, with a "See all templates" link; both lists use the one card, `app/(site)/_components/TemplateCard.tsx`, and the intro under the heading is `templatesIntro` in `lib/templates.ts`. Built from the folders in `public/templates/` by `lib/templates.ts`, so adding a template is adding one folder: no code. Decided November 2026.

1. **The naming rule.** Every template on the site has one self-explanatory name that says what it draws ("Folded Card Player", never "#051"). The same name is the page's heading, its URL (the folder, as a slug: `folded-card-player`) and the top-level `title` inside its `template.json`, so a project imported from the file is called by that name. The slug is the name in lowercase letters and digits, spaces to hyphens. The build reads the name from `template.json` and fails if the folder isn't its slug, so the three can't drift apart. The app's bundled templates keep their numbers; a template that is also bundled in the app is copied from `ios/VibelyKit/VibelyModel/Sources/Templates/JSON/0NN.json` with only the top-level `title` line changed. No "Spotify" in a name or URL.
2. **A folder:**

   ```
   public/templates/<slug>/
     info.json      {"line": "...", "date": "2026-12-01", "minVersion": "4.0.4"}
     template.json  the file people download; its "title" is the template's name
     preview.mp4    H.264, no sound
     preview.webm   VP9, no sound
     preview.png    the video's first frame: the poster, the list picture and the link preview
     preview.avif   its light copy, which the list shows (`yarn images` makes it)
   ```

   `line` is the one sentence on the page saying what it draws (the list shows only the name). `date` orders the list, newest first (ties by name), and shows on the page as "Editorial on 1 Dec 2026". `minVersion` is optional and shows as "Works with Vibely v4.0.4 or later." (the page adds the "v"; `info.json` keeps "4.0.4").
3. **Shape:** whatever the template exports (16:9, or 9:16 for a TikTok one). Nothing to declare: the page reads it from `preview.png`'s size, and the three files are cut from the same export, so they agree. The list shows every picture whole in a 16:9 frame (a tall one on a dark panel inside it).
4. **Budget:** the long side 1280 pixels (1280 x 720 landscape, 720 x 1280 portrait), 5 to 6 seconds from the middle of a full export (Pro, no watermark), each video under about 4 MB, no audio track (the page plays muted). If a busy template goes over 4 MB, raise `-crf` a step at a time. The launch three came out between 0.3 and 0.75 MB each.
5. **The first frame** is also the list picture and the link preview a DM shows, so start the cut on a frame that reads well on its own: the look fully on screen, no fade from black. A clip that comes and goes with the music (#049's barcode bars) needs the frames looked at, not the clock: grab a sheet (`ffmpeg -ss 16 -t 0.8 -i in.mp4 -map 0:v:0 -vf "scale=480:-2,tile=4x6" -frames:v 1 sheet.png` shows 24 frames in a row) and start on a strong one (frame n is at n / 30 seconds at 30 fps).
6. **Encoding**, from an export (`in.mp4`), `-ss` the start and `-t` the length in seconds. Vibely's exports also hold the song and a cover picture stream, so map the video stream alone:

   ```bash
   ffmpeg -ss 17 -t 6 -i in.mp4 -map 0:v:0 -an -vf "scale='if(gt(iw,ih),1280,-2)':'if(gt(iw,ih),-2,1280)'" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart preview.mp4
   ffmpeg -i preview.mp4 -an -c:v libvpx-vp9 -crf 36 -b:v 0 -row-mt 1 preview.webm
   ffmpeg -i preview.mp4 -frames:v 1 preview.png
   ```

7. **Checks the build makes:** a missing or broken file in a folder (one of the three previews, `info.json`, `template.json`, a `preview.png` that isn't a PNG) or a folder that isn't its title's slug stops `yarn build` with a message naming the folder, the file and what was expected. So does having no folders at all, since the static export can't build `/templates/[slug]` with none: keep at least one.
8. **Links** are shared without a trailing slash (`tryvibely.app/templates/folded-card-player`); with one, GitHub Pages gives a 404.
