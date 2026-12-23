# Homepage ink animation

Run `node scripts/render-ink.mjs` from the project root with FFmpeg on PATH to rebuild the MP4 and WebP poster. Add `light` to render the white background variant. Add `still` to only update the poster. The three-dimensional mesh is rendered offline so visitors need no WebGL context.

Run `node scripts/render-reels.mjs` to rebuild the section and product MP4s and posters. Pass a scene name such as `kitchen` to rebuild one film. Captions live in `src/components/PageFilm.tsx`.
