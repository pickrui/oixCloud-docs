# oixCloud Docs

Public, bilingual documentation for setup, client configuration, accounts and troubleshooting, published at [docs.dler.io](https://docs.dler.io) with GitHub Pages.

## Local development

Use Node.js 22 or newer and pnpm 10.6.5.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm check:search
pnpm preview
```

## Content

- Simplified Chinese: `docs/<category>/<topic>.md`
- English: `docs/en/<category>/<topic>.md`
- Main categories: `start`, `clients`, `account`, `help`
- Client articles live under `oixflow`, `flclash` and `other`; `oixflow` holds the oixFlow guides for iPhone, iPad and Apple TV. The former `/oixcloud/` pages are static redirects in `docs/public/oixcloud/` and `docs/public/en/oixcloud/`
- Sidebar: `docs/.vitepress/navigation.json`
- Site, search and locales: `docs/.vitepress/config.mjs`; table rendering: `docs/.vitepress/markdown.mjs`; theme: `docs/.vitepress/theme/` (see [Theme](#theme))

Keep both languages at the same relative paths so the language switch opens the corresponding article. Add new articles to both category indexes and the sidebar. Builds reject broken Markdown links. Search pairs matching sections in both languages, includes illustrated interface labels and keeps result links in the current locale. Keep the heading hierarchy and order aligned across each pair. The Markdown renderer also pairs headings by position to preserve the selected section when a reader changes languages. Common bilingual feature names and spelling variants are normalized in `docs/.vitepress/search.mjs`. Add keyword cases to `scripts/search-cases.json` when documenting a new feature, then run `pnpm build` and `pnpm check:search`; the publishing workflow runs these checks too. No search service is required. Pages with `search: false` in their frontmatter, currently only the homepage, are left out of search and `/guide-index.json`.

Builds also write `/guide-index.json` with the text of every section in both languages; the panel downloads it hourly to ground AI support suggestions. Generation fails if a section anchor is missing from the built page. The file is public like the pages it summarizes.

Feature-specific implementation baselines are recorded in REVIEW.md; source support does not imply availability in every public binary or a deployed panel. iPhone/iPad, Apple TV and FlClash for oixCloud have different features; document their actual interfaces separately. This is a user guide, not a promise that every release or platform exposes every option.

Old panel links such as `/guide#subscriptions` redirect to the site root with their fragment. The theme maps these legacy fragments to individual articles in the selected language on first load, internal navigation and hash changes; unrelated fragments stay on the current page. When splitting an article, keep each published heading ID in both translations of the new page so bookmarks survive language switching, and list the moved IDs under the original article in `docs/.vitepress/moved-sections.json`.

Review findings, source baselines and validation scope are recorded in [REVIEW.md](REVIEW.md).

## Theme

The theme in `docs/.vitepress/theme/` extends the default VitePress theme without web fonts.

- `index.js` places the components below in the layout and keeps the legacy fragment mappings. It also draws the logo in the navigation bar and homepage hero as a mask of `/logo.svg` in the brand color, so the file itself stays the favicon
- `sections.js` reads the sidebar in `docs/.vitepress/navigation.json`. The homepage directory (`HomeDirectory.vue`) and the trail above each article title (`DocTrail.vue`) are built from it, so a sidebar change updates both. The trail names the section, and the client for app guides; oixFlow and FlClash for oixCloud hub pages show the app mark instead
- `HomeSearch.vue` is the search box under the homepage title; it opens the same local search as the navigation bar
- `DocTools.vue` adds mobile reading controls. `RelatedGuides.vue` uses the sidebar to suggest related tasks. `SearchHints.vue` adds common searches and keeps recently selected guide titles and paths in memory until reload or clear
- `DocMedia.vue` marks tables that overflow and steps taller than one line (only those get a connector to the next step), and runs the full-screen illustration viewer
- `styles/`: `tokens.css` holds the brand colors, fonts and the shared radius, focus, hover and shadow values; `layout.css` the logo, navigation bar, sidebar, outline (subheadings open only under the section being read) and related links; `content.css` article text, numbered steps and callouts; `tables.css` tables; `components.css` the article trail, illustrations, plan flowchart, provider links and image viewer; `home.css` the homepage; `icons.css` the icons

`markdown.mjs` labels table cells for stacked reading on phones. Comparison tables on the node and fair-use pages keep a pinned first column and a swipe hint. On section indexes (`pageClass: guide-index`), a two-column table whose second column holds exactly one link per row is shown as a grid of cards; write new "I want to → read" tables in that form. Top-level ordered lists in articles are drawn as numbered steps.

## Icons

Icons are single-color masks bundled with the theme; no icon font or CDN is loaded. `docs/.vitepress/theme/styles/icons.css` maps sidebar sections and client entries by link path, and `sections.js` maps the same links for the homepage directory and article trails, so update both when a section or client guide is added or moved. Device tables mark platforms with `<span class="platform gi-apple">iPhone / iPad</span>` and apps with `[<span class="gi gi-oixflow" aria-hidden="true"></span>oixFlow](/oixcloud/)`. Record the source and license of every new icon in `docs/.vitepress/theme/icons/NOTICE.md`.

## Publishing

Push to `main` to build and deploy through `.github/workflows/deploy.yml`. Pull requests build without deploying. In repository **Settings → Pages**, use **GitHub Actions** and set the custom domain to `docs.dler.io`.

DNS: create a DNS-only CNAME `docs` → `pickrui.github.io`. Enable HTTPS enforcement after GitHub provisions the certificate. The VitePress base path is `/` because the site uses its own domain. Keep `docs/public/CNAME`, the sitemap hostname and DNS in agreement.

The custom domain is verified under the `pickrui` GitHub account. Keep the `_github-pages-challenge-pickrui.docs` TXT record in the `dler.io` DNS zone so domain ownership remains verified. The certificate is managed by GitHub Pages; keep the CNAME in DNS-only mode.

Only documentation and public assets belong in this repository. Never include client source trees, runtime configuration, subscription links, tokens or private diagnostic data. The panel repository deploys independently; publishing these docs does not update its `/guide` redirect.

## Tutorial illustrations

Mobile captions use the same scene definitions and marker coordinates as the SVG renderer. Check the cropped preview, the text legend and the full-screen detail links in both languages after editing a scene.

The paired SVG illustrations in `docs/public/illustrations/` are simulated interfaces using fictional data. Regenerate Chinese images with `node scripts/render-illustrations.mjs` and English images with `node scripts/render-illustrations.mjs --en`, then inspect the output. They cover client setup, third-party nodes, routing, DNS, MITM, sync, Apple TV, LAN controls, backups, account pages, support forms and router configuration. Mark the actual menu, input or result being explained so readers can follow the interface; use additional illustrations where they clarify a task. Keep credentials hidden or fictional, and label simulations explicitly. Their layout follows the maintained clients; they are not captured screenshots.

Use the system-font theme to avoid web-font downloads. Keep illustration dimensions explicit. Images near the article's first screen use `:loading="$isGuidePage ? 'eager' : 'lazy'"` and `:fetchpriority="$isGuidePage ? 'high' : 'auto'"`; later images remain lazy. The theme sets `$isGuidePage` only on the main Vue app, so VitePress's isolated search-preview app keeps these images lazy. Detailed search excerpts hide figures and display text. When changing VitePress or these bindings, verify that article images retain their priority and search excerpts do not download hidden diagrams. Search code and locale indexes should remain lazy, with no index download before search opens.
