# 3D web banners

The section banners use pre-rendered MP4 loops with matching WebP posters. The browser only downloads the selected theme. Visitors who prefer reduced motion see the poster.

## Section and product videos

From the project root, run the commands below with Chrome and FFmpeg installed. The renderer uses the project’s Three.js and Sharp packages plus Playwright, which can be provided through NODE_PATH.

```sh
node scripts/render-reels.mjs
node scripts/render-reels.mjs --light
```

Append one or more scene names such as `kitchen products` to render specific videos. Use `--still` to output test frames only. The meshes, materials, lighting and motion are in `scripts/reel-stage.mjs`. Theme selection and product mapping are in `src/components/PageFilm.tsx`.

## Homepage

Run `node scripts/render-ink.mjs` to rebuild the homepage sculpture. Both themes share one transparent animated WebP. Add `still` for the reduced-motion image alone.
