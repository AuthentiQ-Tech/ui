# 0006 Pages routing

Read this when you are choosing how the inventory site is hosted on GitHub Pages.

## Context

The site is `https://authentiq-tech.github.io/ui/`. GitHub Pages serves static files. Agents must read doc text without running JavaScript.

## Decision

Vite `base` is `/ui/`. Every known route is a real HTML file with the doc text in the body, plus a sibling `.md` file. Unknown paths fall back to `404.html`, a copy of `index.html`. Hash routing is not used.

## Consequences

The docs build pre-renders HTML and Markdown. Playgrounds hydrate after the text is already in the document. The owner sets Pages to “GitHub Actions” in the repo settings. The workflow does not work around a missing setting.
