# Taiwan-Motor-Culture

![Astro TypeScript](https://img.shields.io/badge/Astro-TypeScript-0F4C81?style=flat-square&labelColor=24292F) ![Taiwan Motor Culture](https://img.shields.io/badge/Taiwan-Motor%20Culture-0F766E?style=flat-square&labelColor=24292F) [![Live Site](https://img.shields.io/badge/Live-Site-9A3412?style=flat-square&labelColor=24292F)](https://asrock0805.github.io/Taiwan-Motor-Culture/) ![License MIT](https://img.shields.io/badge/License-MIT-15803D?style=flat-square&labelColor=24292F)

Originally developed as a Web Design course project at National Yunlin
University of Science and Technology (NYUST) in 2020; modernized to
v2.0 in 2026. The original version is preserved at the
[`v1.0-legacy`](https://github.com/ASRock0805/Taiwan-Motor-Culture/tree/v1.0-legacy)
tag. Live demo: https://asrock0805.github.io/Taiwan-Motor-Culture/

## v1.0 vs. v2.0

| Aspect | v1.0 (2020) | v2.0 (2026) |
|---|---|---|
| Stack | Bootstrap 4, jQuery, static HTML | Astro 5, TypeScript strict, Tailwind CSS v4 |
| Content | Inline HTML pages | Typed content model in `src/data/` |
| Hosting | Course/DDNS-era static files | GitHub Pages project subpath |
| Responsive | Fixed layout | Mobile-first, 390 px verified |
| External requests | CDN libraries, video embeds | Zero external CDN |

## Develop

```bash
npm ci
npm run dev
npm run build
```

## License

MIT License. Copyright (c) 2026 Yi-Xuan (Starke) Wang.
