# Mon premier projet — 3D animated videos

**Three.js** (via React Three Fiber + `@remotion/three`) for the 3D animation,
**Remotion** for captions, audio and video rendering.

## Quick start

```bash
npm install
npm run dev      # opens Remotion Studio: live preview + timeline
npm run render   # renders out/video.mp4 (1920x1080, 30 fps, 8 s)
npm run still    # renders one frame to out/thumbnail.png
```

## Project structure

| File | Role |
| --- | --- |
| `src/Root.tsx` | Declares the composition (size, fps, duration) |
| `src/Main3D.tsx` | Assembles the video: 3D scene + captions + audio |
| `src/Scene3D.tsx` | The Three.js scene (`<ThreeCanvas>`) |
| `src/captions.ts` | Caption words with timings (ms) |
| `src/Captions.tsx` | TikTok-style captions with word highlighting |
| `public/music.wav` | Placeholder music (`npm run audio` regenerates it) |

## Rules for 3D in Remotion

- Drive **every** animation from `useCurrentFrame()` (with `interpolate` / `spring`).
  Do not use `useFrame` or clocks from react-three-fiber: frames are rendered
  out of order and in parallel, so time-based animation flickers.
- Load textures/models with Remotion's `delayRender` (or drei loaders inside
  `<Suspense>`) so frames wait for assets.

## Customize

- **Your music / voice-over:** drop an mp3 or wav into `public/` and change
  `staticFile("music.wav")` in `src/Main3D.tsx`.
- **Captions:** edit `src/captions.ts`. To generate them automatically from a
  voice-over, use `@remotion/install-whisper-cpp`.
- **Vertical video (Reels/TikTok/Shorts):** set `width={1080} height={1920}` in `src/Root.tsx`.
- **3D models:** put a `.glb` in `public/` and load it with `useGLTF` from `@react-three/drei`.

## Rendering on a machine without a GPU

If you get a blank 3D canvas, render with software WebGL:

```bash
npx remotion render Main3D out/video.mp4 --gl=swangle
```
