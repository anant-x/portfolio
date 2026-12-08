# Anant Arora · Selected Work

A developer portfolio presented as an architectural gallery. The scroll-driven WebGL entrance and the plain project index cover the same real projects.

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [localhost:8000](http://localhost:8000/). This is static HTML, CSS and JavaScript; no package install or build step is needed.

## Editing

- **Opening and project chapters:** `dist/index.html` and `dist/gallery/gallery.css`.
- **3D rooms and camera path:** `dist/gallery/gallery.js`. The decorative scene uses vendored Three.js with the MIT notice alongside it.
- **Plain project index:** `dist/portfolio.html` and `dist/style.css`.
- **Chrome AI guide:** `dist/portfolio-assistant.js` and `dist/portfolio-assistant.css`. The guide only uses the portfolio facts listed in its source. On unsupported browsers it does not pretend to generate replies.
- **Fallback scene:** `dist/gallery/studio.webp` is an original illustrative concept, not a photograph of a real portfolio studio.

When changing a project, check both the gallery and project index. Recheck the work with WebGL unavailable and with reduced motion enabled. The hosted ChatGPT Site is deployed separately; a GitHub commit alone does not publish it.
