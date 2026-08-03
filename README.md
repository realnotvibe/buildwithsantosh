# Santosh Rangavajjula portfolio

A responsive product-leadership portfolio built with semantic HTML, Tailwind CSS, Three.js and GSAP.

## Run locally

```bash
npm install
npm run dev
```

## Validate and build

```bash
npm run check
npm run build
npm run preview
```

`npm run check` verifies discovery files, key semantic content and the no-em-dash writing rule.

## Deployment

GitHub Pages for this repository is configured to publish from the `main` branch root. Source files live under `source/`; the compiled production artifact is generated into `dist/` and copied to the repository root.

Before committing a release:

```bash
npm run publish:root
```

Then commit and push the generated root files. GitHub Pages republishes them automatically.

Local production preview:

`http://127.0.0.1:4174/`

Public site:

`https://buildwithsantosh.se/`

The GitHub Pages repository includes a `CNAME` file and the Vite build targets the custom-domain root (`/`).

If the repository name or final domain changes, update those values before publishing.

## Search and AI discovery

The site includes:

- Semantic, indexable profile content in the source HTML
- Schema.org `Person` JSON-LD
- Open Graph and social metadata
- `robots.txt` and `sitemap.xml`
- `llms.txt` with a concise factual profile
- `humans.txt`
- Descriptive titles, headings, alt text and outbound identity links

## Performance choices

- The Three.js scene loads in a separate dynamic chunk after initial content.
- Mobile and reduced-motion users receive a CSS fallback.
- Device memory and viewport width gate the WebGL scene.
- The supplied portrait is resized and compressed to about 115 KB.
