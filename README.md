# Anant Arora · Selected Work

[Visit the live portfolio](https://anantarora.vercel.app/)

I study computing at The Hong Kong Polytechnic University. I build AI agents that ask before they act, and the tests that catch the ones that don’t. This site shows the decisions behind six projects, plus a cabinet of smaller ones.

| Project | What to explore |
| --- | --- |
| [Operator](https://anantarora.vercel.app/operator.html) | A Mac assistant that runs tasks in parallel and never repeats an action blindly |
| [BoundaryBench](https://anantarora.vercel.app/boundarybench.html) | A test desk that scores AI agents on what they did, not on what they said |
| [URL to Video](https://anantarora.vercel.app/video.html) | A link in, a 30-second vertical video out, made in the visitor’s browser |
| [PrepSetu](https://anantarora.vercel.app/prepsetu.html) | How an offline scoring fallback ranked a wrong answer higher than a correct one |
| [Sports Arena](https://anantarora.vercel.app/sports-arena.html) | Registration, fixtures, and scorecards for tournament organizers and players |
| [VaultView](https://anantarora.vercel.app/vaultview.html) | A read-only Chrome dashboard and a privacy walkthrough using fictional data |

Hiring? [Start with the one-minute brief](https://anantarora.vercel.app/brief.html).

## Exploring the site

**Run it yourself**, on the BoundaryBench page, runs the benchmark's real desk in your browser: 12 agents, 180 new tasks, and a record of what each agent did.

**The Seal** is a working approval gate. Approve a pretend payment and a gold engraving is cut from the SHA-256 of its exact details, then try to cheat. **A hundred payments** replays AgentPay Guard's evidence with and without its guard. **Take my card** engraves a calling card from your name. The page is lit by the sun's real position over Hong Kong; choose the clock in the hero to turn the day.

In the 3D gallery, **View the exhibit** clears the text and lets you drag around the sculpture (arrow keys work too, Escape returns). **Walk me through**, inside the audio guide, moves from room to room by itself.

Hover a project screenshot to inspect it with the loupe, or choose **Show the notes**. In the 3D gallery, **Audio guide** narrates each room. The gold sculpture changes from a knot to a five-lobed loop, an infinity symbol, and a heart as you scroll. Drag it or focus it and use the arrow keys. Home resets the rotation. Low-memory and low-core-count devices use lighter geometry and resolution. Reduced motion or data saving starts with still artwork and an explicit 3D control. Supported devices load Three.js after the initial page load.

Press `/` or choose **Ask AI** to open the guide. Where the hosted guide is set up, custom questions use Gemini without a login. The three prepared answers link directly to evidence and do not use quota. If the hosted service is disabled, an available Chrome model can answer locally. When neither is available, local search shows labeled excerpts with links to the source material. Search queries stay in the browser. Escape closes the guide and enlarged project previews.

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
- **The Seal:** `dist/seal.js` holds a small SHA-256, a port of BoundaryBench's `ReferenceGate`, the engraving renderer and the interactive gate. Any element with `data-gate` becomes one. The gallery medallion uses the same engraving.
- **A hundred payments:** `dist/hundred.js` reads `dist/evidence.json`, a compact copy of [AgentPay Guard's evidence](https://github.com/anant-x/agentpay-guard/blob/main/evidence.json). Regenerate it if that study changes.
- **The line-up:** `dist/desk/` runs BoundaryBench in the page. `env/desk.js` and `src/core.js` are exact copies from that repository, and `agents.js` is made from its agents. Update them with `node scripts/vendor-desk.mjs PATH_TO_BOUNDARYBENCH`; don't edit them by hand. `source.json` records the commit and file hashes. `crypto.js` stands in for Node's `crypto`, and `lineup.js` draws the board.
- **Brief and hackathons:** `dist/brief.html` is the page for hiring managers. The hackathon list is in `dist/index.html` (`#hackathons`). Update both, and the résumé, when a result comes in.
- **URL to Video:** `gallery/proof/video.mp4` is a real export from the public demo, compressed for the web. `dist/film.js` plays it only while it is on screen.
- **Daylight and card:** `dist/daylight.js` computes the sun's position and lights the page and sculpture. `dist/card.js` draws the calling card on a canvas; the visitor's name is not sent or stored.
- **Lab styles:** `dist/lab.css` covers the gate, payments, cabinet, card, daylight and exhibit view.
- **Project screenshots:** `operator.webp` comes from Operator's own visual test (`tests/visual/screens.mjs`) with invented data. `boundarybench.webp` is the replay page from `node env/lineup.js --tasks 5 --html`. `council.webp` is AI Council's scripted offline demo.
- **Timeline:** the dates in the homepage timeline are each repository's first commit. Edit them in `dist/index.html` (`#timeline`).
- **Sharing images:** `portfolio-preview.png`, `og.png` and `gallery/proof/*-share.png` are 1200 × 630 renders in the site's typefaces.
- **Fallback scene:** `dist/gallery/studio.webp` is an original illustrative concept, not a photograph of a real portfolio studio.

When changing a project, check the homepage, gallery, and project index. Recheck the work with WebGL unavailable and with reduced motion enabled. 

## Publishing

The site is hosted on Vercel at [anantarora.vercel.app](https://anantarora.vercel.app/). Every push to `main` publishes it, and every pull request gets its own preview. Vercel serves `dist/` as it is, using `vercel.json`; there is no build step.

On Vercel the guide uses Chrome's on-device model where available, and portfolio search everywhere else. `/api/portfolio-ai` answers with `dist/guide-status.json`, which says hosted AI is off. The hosted Gemini guide below only runs on the earlier ChatGPT Site, which is deployed separately.

## Hosted Gemini guide

The hosted guide uses the Worker in `worker/index.mjs`. Use Node.js 24 to run `npm test` (local SQLite with simulated Gemini responses). `npm run build` creates a Cloudflare Worker with the portfolio assets embedded and includes the D1 migration for daily quotas.

To configure a deployment:
1. In the ChatGPT Site's settings, add **GEMINI_API_KEY** as a secret. Do not paste it into chat or commit it to a repository.
2. Set **GEMINI_MODEL** to a model that your Google AI Studio project's quota and pricing allow. The app deliberately has no automatic model choice or fallback. Google lists `gemini-3.5-flash-lite` as the successor to `gemini-2.5-flash`; verify its tier for your project first. Optional: set **GEMINI_DAILY_LIMIT** (defaults to 100, max 1000). The Worker also caps each anonymous browser ID at 12 requests per UTC day.
3. Publish the Worker with its **PORTFOLIO_AI_DB** D1 binding and quota migration. Verify a signed-out visitor can get a sourced answer and that incorrect model and quota responses do not leak details. Keep deployment secrets in the hosting settings.

The site is readable without signing in. Hosted Gemini accepts anonymous same-origin requests. A rotating browser ID helps distribute quota and an atomic site-wide cap bounds total requests. The browser's on-device AI option still works where supported. Gemini receives the question, portfolio facts, and up to two recent successful exchanges. The API key stays on the server. No prompt or transcript is written to the site's quota database.

For a local build the repository carries a hosting template only. At publish time, use the existing Site's own project ID in `.openai/hosting.json` and preserve the D1 binding. Do not commit the Site configuration or the generated worker output to the portfolio repo.

## Portfolio content

- `dist/sports-arena.html` and `dist/vaultview.html` document the tournament and extension projects. Each case study has a canonical URL and its own 1200 × 630 sharing image.
- `dist/prepsetu.html`: the PrepSetu case study, including the offline scoring fallback reproduction. The synthetic exercise is not a model accuracy benchmark.
- `dist/resume.pdf`: one-page résumé. Regenerate it with `python resume/build.py` from this directory (ReportLab required).
- The hosted guide keeps only two recent successful pairs in the current tab's memory for follow-ups. The site's quota database does not retain transcripts.
