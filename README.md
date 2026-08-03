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

The repository includes a GitHub Pages workflow. Push to `main`, enable GitHub Pages with GitHub Actions as the source, and the workflow will publish `dist/`.

The Vite base path, canonical URL, sitemap and Open Graph URLs currently target:

`https://realnotvibe.github.io/buildwithsantosh/`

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
