# Field District

My developer portfolio as a scroll-led 3D district. Visit project stops in a tuk-tuk, or skip straight to the project writeups.

## Run on your Mac

From the repository root, serve the site with Python 3:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [localhost:8000](http://localhost:8000/). There is no build step and no package installation. Use `Ctrl+C` to stop the server.

## Where to make edits

| File | What to edit |
|---|---|
| `dist/index.html` | Opening tour, chapter copy, and game controls |
| `dist/drive/district.js` | 3D world, project locations, driving, game modes |
| `dist/drive/district.css` | 3D experience and interface styling |
| `dist/portfolio.html` | Project writeups, profile, and contact links |
| `dist/style.css` | Reading-mode layout and typography |
| `dist/portfolio-assistant.js` | The facts and sources the AI guide is given |
| `dist/portfolio-assistant.css` | AI guide styling |

When adding a project stop, update the reading view, the corresponding links in the 3D world, and the AI guide’s fact list together. Keep the vendored Three.js library and its MIT notice together.

The AI guide uses Chrome’s on-device Prompt API on supported desktop Chrome. It does not need an API key or a server. On devices without a compatible model, the reading view remains available.

## Before pushing

Check the tour, start a drive, open a project stop, and check the reading view at a phone width. With Node.js installed, you can also run:

```sh
node --check dist/main.js
node --check dist/drive/district.js
node --check dist/portfolio-assistant.js
```

The hosted ChatGPT Site is separate from this repository. A push here does not automatically redeploy it.
