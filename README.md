# HugoFS website

[![build](https://github.com/hugo19941994/hugofs/actions/workflows/build.yml/badge.svg)](https://github.com/hugo19941994/hugofs/actions/workflows/build.yml)

Static site built with [Astro](https://astro.build), React islands and [shadcn/ui](https://ui.shadcn.com) (Base UI).
Served by nginx from a Docker image, behind Cloudflare.

## Layout

| Path | What |
|---|---|
| `src/content/posts/*.md` | Blog posts (frontmatter: `title`, `date`, optional `description`) |
| `src/lib/r2-albums.ts` | Build-time loader: lists the R2 `hugofs-photos` bucket, reads GPS from EXIF for the heatmaps |
| `src/components/` | `PhotoMap` and `Comments` (giscus) are the only client-side React |
| `src/data/projects.ts` | Projects page content |
| `nginx.conf`, `Dockerfile` | Image that serves `dist/` |

## Develop

```bash
npm install
npm run dev
```

The photos page is empty unless R2 credentials are set (read-only token scoped to the bucket):

```bash
export R2_ACCOUNT_ID=... R2_ACCESS_KEY_ID=... R2_SECRET_ACCESS_KEY=...
```

## Publish

- **Post**: add `src/content/posts/<slug>.md` and push. It's served at `/blog/<slug>`.
- **Album**: upload a folder of photos to the R2 `hugofs-photos` bucket (one folder per album), then run the
  *build* workflow manually.
- The *build* workflow checks every PR; on `main` it also pushes `ghcr.io/hugo19941994/hugofs:latest`. Renovate in
  [hugo19941994/reef](https://github.com/hugo19941994/reef) opens a digest update, which is automerged
  once reef's checks pass, and Flux deploys it.
- Cloudflare caches pages for up to an hour, so changes can take that long to show up.

## Docker

```bash
npm run build
docker build -t hugofs .
docker run -p 8080:8080 hugofs   # http://localhost:8080
```

## Secrets

| Secret | Used by |
|---|---|
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | `build.yml` (build-time album listing, read-only) |

The image is pushed to ghcr.io with the workflow's built-in `GITHUB_TOKEN`.

## Photos

Originals live in the R2 bucket `hugofs-photos`, exposed on `photos.hugofs.com` (custom domain).
The site only links `/cdn-cgi/image/...` URLs (Cloudflare Image Transformations: resized,
AVIF/WebP, metadata stripped). Note that the originals, including their EXIF/GPS, are still
reachable at their plain URL for anyone who knows the path.

## Comments

[giscus](https://giscus.app), backed by GitHub Discussions. Fill in `GISCUS` in `src/config.ts`.
