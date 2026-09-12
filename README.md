# SoloRift info site

Single-page site for [SoloRift](https://www.solo-rift.com), a solo practice tool for Riftbound.
The page is the "Get SoloRift" page from the [local_ranked_ladder](https://github.com/hardikmandavia/local_ranked_ladder) site, published on its own.

## Develop

```bash
npm install
npm run dev
```

## Deploy

Every push to `main` builds the site and deploys it to GitHub Pages via `.github/workflows/deploy.yml`.
`public/CNAME` points GitHub Pages at `www.solo-rift.com`.
