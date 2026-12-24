# Art Deal

An independent London art representation and exhibition agency. Public design prototype for a travelling exhibition programme with an initial focus on the Middle East and South Asia.

The exhibitions are curatorial studies. Museum works are references, and generated visualisations depict imagined settings. No affiliation, representation or availability for sale is implied.

## Development

Use Node 22.18+ or 24 LTS. Run `npm install` followed by `npm run dev` for Astro at /art-deal/. Use `npm run build` then `npm run preview` to preview dist/. Both Astro and the portable build call the same typed renderer in src/site.ts.

## GitHub Pages

Run `npm run snapshot` and `npm run check:links` from the repository root with Node 22.18+ to regenerate docs/ without dependencies. Commit docs/ with source changes. The Pages source is main → /docs, using “Deploy from a branch”. The expected project URL is https://farzad-vaziri.github.io/art-deal/ when enabled. The pre-rendered pages use relative links. When moving to a domain, update site and base in astro.config.mjs. Before launching a business site, review hosting terms and choose hosting appropriate for commercial use.

## Editing the programme

- src/collection.ts holds the temporary name, exhibitions, artists, attribution, captions and alt text. The carousel counts studies automatically. Each study has six numbered plates. Verse text is rendered as live type in both the gallery and the viewer.
- src/site.ts contains shared layouts and editorial copy. Escape special HTML characters before introducing dynamic or untrusted data.
- public/ holds the stylesheet, keyboard and touch interactions, mark and optimised images. See [ARTWORK.md](ARTWORK.md) for the source register.
- Keep sample labels, disabled enquiries and noindex in place until the artist agreements, programme and public identity have been verified. No trackers, backend, forms or cookies are used.
