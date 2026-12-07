# Portfolio website

This project separates the original single-file portfolio into HTML, CSS, and JavaScript files while preserving its existing design and behaviour.

## Files

- `index.html` — page structure and metadata
- `css/style.css` — all original styling
- `js/projects.js` — central portfolio content (`window.PORTFOLIO_DATA`)
- `js/main.js` — rendering, navigation, cursor, gallery, viewer, and other interactions
- `assets/images/` — suggested folders for your local portfolio images
- `assets/fonts/` — optional location for self-hosted fonts

## Run locally

The website uses plain HTML, CSS, and JavaScript; no build step or package installation is required.

Recommended: open this folder in VS Code and use the **Live Server** extension, then choose **Open with Live Server** on `index.html`.

You can also use Python from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

Opening `index.html` directly may work, but using a local server is more reliable for browser features and future development.

## Add or replace images

The project data currently uses the original remote Unsplash placeholder URLs. You can replace each URL in `js/projects.js` with a local path, for example:

```js
thumbnail: "./assets/images/graphic-design/editorial-monograph-cover.jpg",
images: [
  {
    src: "./assets/images/graphic-design/editorial-monograph-cover.jpg",
    caption: "Cover spread"
  },
  {
    src: "./assets/images/graphic-design/editorial-monograph-detail.jpg",
    caption: "Interior detail"
  }
]
```

Use paths relative to `index.html` (for example `./assets/images/...`). Keep the `thumbnail` as the gallery preview, and place one or more entries in `images` for the expanded project viewer.

## Important

The original CSS, content, and interaction logic have been moved rather than redesigned. If you change behaviour, make a backup or use version control first. The project data is exposed as `window.PORTFOLIO_DATA` so `main.js` can read it after `projects.js` has loaded.
