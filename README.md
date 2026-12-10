# Anant Arora · Selected Work

The homepage introduces Anant, three featured projects, experience, and contact details. Visitors can also explore the WebGL gallery or browse the plain project index.

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [localhost:8000](http://localhost:8000/). This is static HTML, CSS and JavaScript; no package install or build step is needed.

## Editing

- **Homepage:** `dist/index.html`, `dist/home.css`, and `dist/home.js`.
- **Motion:** `dist/sculpture.js` builds the Three.js trefoil and handles pointer, touch and keyboard input. `dist/motion.js` and `dist/motion.css` control scrolling, reveals and SVG threads. The static knot remains available without WebGL. Test reduced motion and vertical swipes over the canvas.
- **Gallery chapters:** `dist/gallery.html` and `dist/gallery/gallery.css`.
- **3D rooms and camera path:** `dist/gallery/gallery.js`. The decorative scene uses vendored Three.js with the MIT notice alongside it.
- **Plain project index:** `dist/portfolio.html` and `dist/style.css`.
- **Chrome AI guide:** `dist/portfolio-assistant.js` and `dist/portfolio-assistant.css`. The guide only uses the portfolio facts listed in its source. On unsupported browsers it does not pretend to generate replies.
- **Fallback scene:** `dist/gallery/studio.webp` is an original illustrative concept, not a photograph of a real portfolio studio.

When changing a project, check the homepage, gallery, and project index. Recheck the work with WebGL unavailable and with reduced motion enabled. The hosted ChatGPT Site is deployed separately; a GitHub commit alone does not publish it.
## Hosted Gemini guide

The Site uses the hosted Gemini guide with Chrome on-device fallback. Use Node.js 24 to run `npm test` (local SQLite with simulated Gemini responses). `npm run build` creates a Cloudflare Worker with the portfolio assets embedded and includes the D1 migration for daily quotas.

To configure a deployment:
1. In the ChatGPT Site's settings, add **GEMINI_API_KEY** as a secret. Do not paste it into chat or commit it to a repository.
2. Set **GEMINI_MODEL** to a model that your Google AI Studio project's quota and pricing allow. The app deliberately has no automatic model choice or fallback. Google lists `gemini-3.5-flash-lite` as the successor to `gemini-2.5-flash`; verify its tier for your project first. Optional: set **GEMINI_DAILY_LIMIT** (defaults to 100, max 1000). The Worker also caps each signed-in visitor at 12 requests per UTC day.
3. Publish the Worker with its **PORTFOLIO_AI_DB** D1 binding and quota migration. Verify the owner can get a real answer and that incorrect model and quota responses do not leak details. Keep the Site private until that is done. Publishing the Site publicly is a separate decision.

Anyone may read a future public portfolio, but hosted Gemini requires visitors to sign in with ChatGPT. The browser's on-device AI option still works where supported. Gemini receives the submitted question and portfolio facts only; no keys, chat history, or private account data are sent to the browser. No prompt or transcript is written to the site's quota database.

For a local build the repository carries a hosting template only. At publish time, use the existing Site's own project ID in `.openai/hosting.json` and preserve the D1 binding. Do not commit the Site configuration or the generated worker output to the portfolio repo.

## Portfolio content

- `dist/prepsetu.html`: the PrepSetu case study, including the offline scoring fallback reproduction. The synthetic exercise is not a model accuracy benchmark.
- `dist/resume.pdf`: one-page résumé. Regenerate it with `python resume/build.py` from this directory (ReportLab required).
- The hosted guide keeps only two recent successful pairs in the current tab's memory for follow-ups. The site's quota database does not retain transcripts.
