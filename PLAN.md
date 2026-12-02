# Bloom landing site plan

Audit date: 2 December 2026. Branch `landing/agent-start-and-templates` starts at `29a5f27`, the checked-out revision containing both live racer articles. Engine evidence comes from public `main` at `3cde278`.

## What exists

- Astro 5 builds static HTML into `dist/`. English routes live at the root. Mirrored `src/pages/[lang]` routes use `getStaticPaths()` for the other 12 locales. Shared components read `src/messages/*.json` through `tFor` and `tListFor`, which fall back to English. `localePath` builds links. `Layout.astro` supplies canonical URLs, hreflang, social metadata, the language switcher and clipboard handling.
- The docs are hand-written in `src/pages/docs.astro`. Localized docs routes redirect to English. The blog uses explicit route files, a hand-maintained index and one Astro component per post. The racer posts localize their headers and keep the article bodies in English.
- CI runs `npm test` (docs checks, snippet type-check, static build). Deployment is manual via `deploy.sh`, which builds and rsyncs to the web server while preserving the separately hosted games and downloads. Direct production GETs returned **200** for the homepage and both racer posts, and **404** for each of `/llms.txt`, `/sitemap.xml` and `/robots.txt`. The landing repo supplies none of those three files.
- The engine has a root `CLAUDE.md` for contributors and public examples including Pong, Dungeon Crawl and Space Blaster. I found no engine `AGENTS.md`, Bloom game scaffolder or Bloom MCP server. The published engine exposes `bloom-web` for builds. Perry's `init` creates a generic TypeScript project. [Engine rules](https://github.com/Bloom-Engine/engine/blob/main/CLAUDE.md) · [Examples](https://github.com/Bloom-Engine/engine/tree/main/examples) · [Perry initializer](https://github.com/PerryTS/perry/blob/main/crates/perry/src/commands/init.rs)

## Phase 1 — Hero and start flow

| Variant | Headline | Subheadline |
| --- | --- | --- |
| **1 · Implement after approval** | Build a native game with your coding agent. | Write it in TypeScript. Bring it to the App Store, from iPhone to Apple Watch. |
| 2 | Turn your game idea into a playable TypeScript game. | Build it with your coding agent and run it natively on Mac, Windows or Linux. |
| 3 | Make a game you can play on your wrist. | Start with TypeScript and your coding agent, then bring your game to Apple Watch with Bloom. |

- Keep the existing hero, proof cards and design tokens. Pair the npm command with a copyable, localized prompt for Claude Code, Codex or Cursor. Start with a macOS desktop game. The prompt will check native prerequisites, install Perry and Bloom, initialize the project, allow the Bloom native library, write a small keyboard-controlled game using the documented loop, compile and launch it. Test the complete sequence in an empty directory with released packages before publishing any commands. The docs lockfile uses Bloom 0.4.16, npm currently serves 0.4.19, and the local Perry launcher points to a missing executable. [Perry installation](https://perryts.github.io/perry/getting-started/installation.html) · [Bloom quick start](https://bloomengine.dev/docs#quick-start) · [Working game configuration](https://github.com/Bloom-Engine/jump/blob/main/package.json)
- Replace the current 9/13/1/0 cards and remove the separate “300+ commits” sentence in What's New. Link **7 showcase games on the App Store** to the individual listings. The live showcase links to each US listing, and each returned the matching game title. Count Jump once across editions and keep the upcoming Jonah outside the count. [Jump](https://apps.apple.com/us/app/bloom-jump/id6761447092) · [Shooter](https://apps.apple.com/us/app/bloom-shooter/id6834091121) · [Chesslings](https://apps.apple.com/us/app/chesslings-kids-chess/id6832182005) · [Mills](https://apps.apple.com/us/app/mills-nine-mens-morris/id6837903526) · [Jade Garden](https://apps.apple.com/us/app/jade-garden-mahjong/id6838162937) · [Orakel](https://apps.apple.com/us/app/orakel-card-prophecy/id6838509512) · [tuichess](https://apps.apple.com/us/app/tuichess/id6831127773)
- Link **9 targets** to the engine platform table (macOS, Windows, Linux, iOS, tvOS, watchOS, visionOS, Android and Web) and **MIT** to the engine licence. The Watch edition of Bloom Jump supports the proposed hero copy. [Platforms](https://github.com/Bloom-Engine/engine#platforms) · [Licence](https://github.com/Bloom-Engine/engine/blob/main/LICENSE) · [Bloom Jump Watch](https://apps.apple.com/us/app/bloom-jump-watch/id6779528549)
- Use **“A native racer in 1 h 13 min of agent working time”** for the fourth card. Bloom had the shortest native working time and smallest app in the original experiment. Keep that comparison scoped to the first post and link the Windows follow-up for its separate runs. [Original experiment](https://bloomengine.dev/blog/one-racing-game-six-ways) · [Windows follow-up](https://bloomengine.dev/blog/same-prompt-three-more-engines)

## Phase 2 — Templates and showcase

Add `/templates` and its 12 localized routes using the showcase card styles. Link it from the showcase and navigation. Each card gets an existing gameplay screenshot, translated alt text and one-line description, a public source link and a copyable prompt with one concrete game change. Test the prompts from clean checkouts, including the sibling repos each build expects.

| Game and source | Prompt outcome | Build detail |
| --- | --- | --- |
| [Bloom Shooter](https://github.com/Bloom-Engine/shooter) | Turn an arena into a timed survival challenge. | Its manifest expects a sibling engine checkout. |
| [Bloom native racer](https://github.com/Bloom-Engine/racer-experiment/tree/main/arms/b-bloom-native) | Turn the race into a solo time trial. | Clone the experiment and work in the native arm with its shared assets. |
| [tuichess](https://github.com/skelpo/chess/tree/main/web3d/bloom) | Turn the board into a chess puzzle game. | The Bloom build documents sibling engine, web and three repos. |

The showcase already renders store links from each game's record. Check them against the live listings, fill missing badges where verified, and add “Start from this game” on cards with a matching template. Link directly to that template in the visitor's language.

## Phase 3 — Machine-readable site

- At build time, enumerate canonical HTML pages for `/sitemap.xml`, group their actual language variants with reciprocal hreflang, and point `/robots.txt` at the sitemap. English-only docs and legal pages get their actual canonical entries.
- Generate Markdown from the rendered main content of each docs and landing page, including later additions. Preserve headings, code fences, tables and links. Serve the literal `.md` paths with the same locale semantics as HTML. Generate `/llms.txt` as a short index and `/llms-full.txt` from the complete docs in source order. Test that changes to the docs appear in both the Markdown and the full text after a build.
- Add localized `/for-agents` pages covering the engine, licence, tested install steps, targets and graphics APIs, versioned module list, templates and docs. Reuse the layout's canonical and Open Graph hooks, supply page-specific share images, add SoftwareApplication data for Bloom and derive FAQPage data from each page's visible, localized FAQ.

## Phase 4 — Search landing pages

- Build `/threejs-native`, `/typescript-game-engine`, `/apple-watch-game-engine` and `/raylib-typescript` with real code samples, current limitations and a short FAQ. Use the native racer's measured port, the released TypeScript API, the Watch draw loop and Bloom's raylib-inspired API respectively. Link the source beside each example. [Three.js integration and limits](https://github.com/Bloom-Engine/three#limits) · [Watch target](https://github.com/Bloom-Engine/engine/blob/main/docs/watchos-target.md) · [Relationship to raylib](https://github.com/Bloom-Engine/engine#how-bloom-relates-to-raylib)
- Build `/compare/godot`, `/compare/summer-engine` and `/compare/threejs-webview`. Each gets a real example, current status, FAQ, and a table of language, licence, targets, agent workflow and pricing. Date and source each comparison from the projects' own documentation, and explain when the other option is the better choice. For the WebView comparison, use Three.js in Tauri as a named example so the wrapper's platforms and terms are explicit. Link all seven localized pages from the footer. [Godot documentation](https://docs.godotengine.org/en/stable/about/faq.html) · [Summer Engine source status](https://www.summerengine.com/source-status) · [Summer pricing](https://www.summerengine.com/pricing) · [Three.js](https://threejs.org/) · [Tauri](https://v2.tauri.app/)

## Phase 5 — Community and signup

Add a Discord invite and email signup to the footer and final homepage CTA, using localized placeholders until Ralph supplies the destinations. In the placeholder state, make their availability clear and keep submission disabled.

## Verification and delivery

Before Phase 1, record a local production-build Lighthouse baseline. In every phase, write English first, translate all new or changed strings in all 13 catalogs (including prompts, metadata and accessibility labels), and flag the 12 translations for review. In Phase 1, move the docs check that requires “nine” in the hero to the platform proof. Check key parity without fallback and run `npm test` before each phase commit.

At finish, serve the production build locally, request every new localized route and Markdown counterpart, and validate the discovery files, hreflang, structured data and share images. Run a link and fragment checker, test clipboard and keyboard behavior and narrow layouts, and repeat homepage Lighthouse under the baseline conditions. Fix regressions and record outcomes, skips, reasons and outstanding items here. One local commit per implementation phase. No deployment.

## Needs Ralph

- For live community signup, supply the Discord invite URL and the email provider, audience/list and public form endpoint. Placeholders are in scope for Phase 5.
- Supply a documented Steam release or publishing path before mentioning Steam in the hero. An engine-specific starter command and MCP endpoint would also need public sources. The proposed prompt uses manual Bloom setup.
- Bloom Jump has public source, but its README reserves all rights. Confirm remix terms before featuring it with a clone-and-adapt prompt. Bloom Garden also has public source and needs a verified build, screenshot and reuse terms. [Jump credits](https://github.com/Bloom-Engine/jump#-credits--license) · [Garden](https://github.com/Bloom-Engine/garden)
- Candidate templates awaiting public game-source links: Chesslings, Jonah: The Deep, Mills Nine Men's Morris, Jade Garden Mahjong and Orakel: Card Prophecy.
