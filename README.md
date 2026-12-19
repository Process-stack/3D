# Xtreme Energy 3D site

Next.js site with a scroll-driven, pre-rendered product film and an interactive WebGL editions showcase.

## Run locally

Requires Node.js 20.9 or newer.

```sh
cd site
npm ci
npm run dev
```

For a production preview:

```sh
cd site
npm run build
npm run start -- -p 3200
```

Open http://localhost:3200. Public tunnels should forward to the production server.

## Checks

Run `npm run lint`, `npm run typecheck`, and `npm run build` from `site/`.

## Implementation

- The film scrubs 204 AVIF frames per desktop/mobile profile. Decode concurrency and decoded-frame retention are bounded; unchanged frames do not repaint.
- The editions stage uses React Three Fiber and Three.js with supplied can art.
- Reduced-motion and no-JavaScript visitors receive static content.

Smoothness on real devices, Safari, and Firefox still needs verification. Ingredient claims require confirmation before launch; only the supplied Classic formula is shown. Film playback requires AVIF support.
