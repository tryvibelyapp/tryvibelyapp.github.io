@AGENTS.md

# tryvibely.app

Vibely's website: the landing page, the help center (handbook and articles) and the legal pages. How it deploys, and the rules every site here follows, are in `../CLAUDE.md`. Rules for every agent are in `../../CLAUDE.md`.

1. Help center text is in `content/` (`handbook/`, `articles/`), written by the editor (`/editor`). Use the words in Vibely's glossary, `../../ios/Vibely/CONTEXT.md` ("Vibely help").
2. The legal pages are `app/(site)/privacy`, `terms` and `support`, with the shared details in `app/(site)/legal.tsx`. Slouly's site started from the same text, so a legal wording fix here usually belongs there too.
3. `yarn dev` serves it on port 3000 (also `vibely-site` in `.claude/launch.json` at the repo root).

## Help center

Modelled on Procreate's help site: a **handbook** at `/handbook` (the reference, one page per part of the app, in chapters) and **articles** at `/articles` (dated tutorials and news). Decided October 2026.

1. **Scope:** iPhone and English only for now. The site's dark look and Geist font; a look of its own is a later pass.
2. **The handbook describes the app as it is today,** one version, shown as "Written for Vibely x.y.z" (`appVersion` in `content/handbook/chapters.ts`). Never describe what's planned.
3. **Pages are MDX** exporting a `meta` object. Handbook pages: `title`, `description`, `order`; the chapter is the folder, and `chapters.ts` sets the chapters' order and names (a chapter with no pages stays out of the sidebar). Articles: `title`, `description`, `kind` (`tutorial` or `news`), `date`, `updated`, `cover`.
4. **One page per family:** each layer family and each group of effects is one page with a section per layer or effect, not a page each.
5. **Components** (`app/(site)/_components/`): `Screenshot` (numbered `markers`, an `outline` around one control, a `crop`, all as fractions of the picture so a retaken screenshot keeps them), `MarkerHeading`, `Steps` and `Step`, `Tip`, `Caution`, `LearnMore`, `Device` (a screenshot in the iPhone frame). Put a marker beside its control, not on it. Headings have no ids, so a link to `#a-heading` goes nowhere.
6. **Pictures** are real Simulator screenshots of the iPhone app at full size (1206 x 2622), dark, status bar at 9:41: `public/screenshots/handbook/<name>.png` and `public/screenshots/tutorials/<slug>/<NN>.png`. A tutorial's `updated` date changes when its pictures do; news is never refreshed.
7. **Tutorial titles** are phrased the way people search ("How to make a Spotify Canvas on iPhone").
8. **Not built yet:**
   - **Search** with Pagefind: it indexes the built HTML after `next build` and runs in the browser, so it works on GitHub Pages with no server; the deploy workflow gains a Pagefind step. It only works on a built site, not in `yarn dev`.
   - **SEO:** per page a title ("<Page> - Vibely Handbook"), description, canonical URL and preview image (the page's first screenshot, else the site banner); a sitemap and robots file; breadcrumb structured data. No HowTo markup (Google stopped showing it in 2023).
