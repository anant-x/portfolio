# Anant Arora · Selected Work

[Visit the live portfolio](https://anant-arora-field-notes.aloftscout35.chatgpt.site/)

I study computing at The Hong Kong Polytechnic University and build web apps, browser extensions, and applied AI tools. This site shows the decisions behind three projects.

| Project | What to explore |
| --- | --- |
| [PrepSetu](https://anant-arora-field-notes.aloftscout35.chatgpt.site/prepsetu.html) | How an offline scoring fallback ranked a wrong answer higher than a correct one |
| [Sports Arena](https://anant-arora-field-notes.aloftscout35.chatgpt.site/sports-arena.html) | Registration, fixtures, and scorecards for tournament organizers and players |
| [VaultView](https://anant-arora-field-notes.aloftscout35.chatgpt.site/vaultview.html) | A read-only Chrome dashboard and a privacy walkthrough using fictional data |

## Exploring the site

Hover a project screenshot to inspect it with the loupe, or choose **Show the notes**. In the 3D gallery, **Audio guide** narrates each room. The gold sculpture changes from a knot to a five-lobed loop, an infinity symbol, and a heart as you scroll. Drag it or focus it and use the arrow keys. Home resets the rotation. Low-memory and low-core-count devices use lighter geometry and resolution. Reduced motion or data saving starts with still artwork and an explicit 3D control. Supported devices load Three.js after the initial page load.

Press `/` or choose **Ask AI** to open the guide. Custom questions use hosted Gemini without a login. The three prepared answers link directly to evidence and do not use quota. If the hosted service is disabled, an available Chrome model can answer locally. When neither is available, local search shows labeled excerpts with links to the source material. Search queries stay in the browser. Escape closes the guide and enlarged project previews.

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [localhost:8000](http://localhost:8000/). This is static HTML, CSS and JavaScript; no package install or build step is needed.

## Editing

- **Homepage:** `dist/index.html`, `dist/home.css`, and `dist/home.js`.
- **Motion:** `dist/sculpture.js` interpolates between four Three.js tube geometries and handles pointer, touch and keyboard input. `dist/motion.js` and `dist/motion.css` control scrolling, reveals and SVG threads. The static knot remains available without WebGL. Test reduced motion and vertical swipes over the canvas.
- **Navigation and dialogs:** `dist/journey.js` and `dist/journey.css` manage section progress, the guide, enlarged previews, and project sharing.
- **Gallery chapters:** `dist/gallery.html` and `dist/gallery/gallery.css`.
- **3D rooms and camera path:** `dist/gallery/gallery.js`. The decorative scene uses vendored Three.js with the MIT notice alongside it.
- **Plain project index:** `dist/portfolio.html` and `dist/style.css`.
- **Chrome AI guide:** `dist/portfolio-assistant.js` and `dist/portfolio-assistant.css`. The guide only uses the portfolio facts listed in its source. On unsupported browsers it does not pretend to generate replies.
- **Luxe layer:** `dist/luxe.css` loads last on every page. It sets the typefaces (Bodoni Moda and Hanken Grotesk, self-hosted in `dist/fonts/` under the SIL Open Font License), grain, ambient light, gold rules, the spec plates, timeline and hallmark.
- **The Loupe:** `dist/loupe.js`. Hovering a project screenshot with a mouse shows a magnifying lens with numbered notes pinned to the interface. "Show the notes" gives the same notes to touch, keyboard and screen-reader users. Pin positions and note text live in the `NOTES` object at the top of the file; each note restates a fact from the case studies. Update them when a screenshot changes.
- **Audio guide:** `dist/gallery/audio-guide.js` narrates each gallery room with the browser's built-in speech voices and shows captions. It is hidden where speech synthesis is unavailable.
- **Timeline:** the dates in the homepage timeline are each repository's first commit. Edit them in `dist/index.html` (`#timeline`).
- **Sharing images:** `portfolio-preview.png`, `og.png` and `gallery/proof/*-share.png` are 1200 × 630 renders in the site's typefaces.
- **Fallback scene:** `dist/gallery/studio.webp` is an original illustrative concept, not a photograph of a real portfolio studio.

When changing a project, check the homepage, gallery, and project index. Recheck the work with WebGL unavailable and with reduced motion enabled. The hosted ChatGPT Site is deployed separately; a GitHub commit alone does not publish it.
## Hosted Gemini guide

The hosted guide uses the Worker in `worker/index.mjs`. Use Node.js 24 to run `npm test` (local SQLite with simulated Gemini responses). `npm run build` creates a Cloudflare Worker with the portfolio assets embedded and includes the D1 migration for daily quotas.

To configure a deployment:
1. In the ChatGPT Site's settings, add **GEMINI_API_KEY** as a secret. Do not paste it into chat or commit it to a repository.
2. Set **GEMINI_MODEL** to a model that your Google AI Studio project's quota and pricing allow. The app deliberately has no automatic model choice or fallback. Google lists `gemini-3.5-flash-lite` as the successor to `gemini-2.5-flash`; verify its tier for your project first. Optional: set **GEMINI_DAILY_LIMIT** (defaults to 100, max 1000). The Worker also caps each anonymous browser ID at 12 requests per UTC day.
3. Publish the Worker with its **PORTFOLIO_AI_DB** D1 binding and quota migration. Verify a signed-out visitor can get a sourced answer and that incorrect model and quota responses do not leak details. The live portfolio is public. Keep deployment secrets in the hosting settings.

The site is readable without signing in. Hosted Gemini accepts anonymous same-origin requests. A rotating browser ID helps distribute quota and an atomic site-wide cap bounds total requests. The browser's on-device AI option still works where supported. Gemini receives the question, portfolio facts, and up to two recent successful exchanges. The API key stays on the server. No prompt or transcript is written to the site's quota database.

For a local build the repository carries a hosting template only. At publish time, use the existing Site's own project ID in `.openai/hosting.json` and preserve the D1 binding. Do not commit the Site configuration or the generated worker output to the portfolio repo.

## Portfolio content

- `dist/sports-arena.html` and `dist/vaultview.html` document the tournament and extension projects. Each case study has a canonical URL and its own 1200 × 630 sharing image.
- `dist/prepsetu.html`: the PrepSetu case study, including the offline scoring fallback reproduction. The synthetic exercise is not a model accuracy benchmark.
- `dist/resume.pdf`: one-page résumé. Regenerate it with `python resume/build.py` from this directory (ReportLab required).
- The hosted guide keeps only two recent successful pairs in the current tab's memory for follow-ups. The site's quota database does not retain transcripts.
