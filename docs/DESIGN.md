# Design Document — Taiwan-Motor-Culture v2.0

## 1. Purpose and Scope

Modernization of the 2020 NYUST course site without altering its
Traditional Chinese editorial content. The original is preserved at
the `v1.0-legacy` tag.

## 2. Frontend Architecture

```mermaid
flowchart LR
  Data["src/data/pages.ts (typed content)"] --> Routes["Static routes"]
  Layout["Base layout (nav, theme)"] --> Routes
  Routes --> Build["Astro static build"]
  Build --> Pages["GitHub Pages /Taiwan-Motor-Culture/"]
```

## 3. Data Flow and Asset Strategy

Content extracted from the legacy HTML lives in a typed model
(`CulturePage` interface); pages render statically with no runtime
fetching and no external CDN assets. The legacy site contained no
local image assets; external video embeds and library CDNs were
removed rather than migrated.

## 4. Hosting Migration

The site deploys as a GitHub Pages project site with
`base: "/Taiwan-Motor-Culture"`; all internal links and icons resolve
through `import.meta.env.BASE_URL`, isolating it from the user site
root and sibling project sites.

## 5. Known Limitations

- Legacy external embeds (video, short links) were dropped; content
  is text-only as preserved.
- Historical statements are reproduced as authored in 2020 and are
  not re-verified against current regulations.
