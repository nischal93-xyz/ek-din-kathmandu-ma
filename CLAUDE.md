# CLAUDE.md — project rules for "Ek Din Kathmandu Ma"

## Tech
- Three.js **0.187.0** (pinned, exact) + Vite **8.4.4**. Plain JavaScript ES modules. No TypeScript, no frameworks, no extra runtime deps.
- WebGLRenderer only (not WebGPU). Use `THREE.Timer` (Clock is deprecated) and `PCFShadowMap` (PCFSoft is removed in r187 and warns).
- `npm run dev` / `npm run build` (static `dist/`, `base: './'`) / `npm test` (build + Playwright).
- All textures are generated on canvas at startup (`src/world/textures.js`). Never download images, models, fonts or sounds.
- All sound is Web Audio synthesis (`src/audio/`).

## Folders
`src/core` (engine, input, state, save, i18n) · `src/world` · `src/player` · `src/camera` · `src/npc` · `src/vehicles` · `src/missions` · `src/minigames` · `src/ui` · `src/audio` · `src/data` · `tests/`.

## Performance rules
- Static world geometry is built with `MeshBuilder` and merged per chunk + per material. One shared texture-array material (`worldMaterial`) for almost everything.
- Repeated props (windows, diyos, flowers, flags, bulbs, tanks, dishes) are `InstancedMesh`.
- Characters use the instanced crowd renderer (`src/npc/crowd.js`): one InstancedMesh per body-part type.
- No per-frame allocation in hot loops (reuse vectors/matrices).
- Quality presets in `src/core/quality.js` (low/medium/high). Medium must hold 60 fps on integrated graphics.

## Style / art
- Stylized low-poly, warm, cinematic. Soft sun shadows, haze, bloom on lights, SSAO on High.
- Respectful, warm, joyful. No stereotypes, no jokes about religion, caste or any group.
- All player-facing text goes through `t(key)` in `src/core/i18n.js` with English + Nepali (Devanagari) strings in `src/data/strings.js`.

## Code conventions
- Each module exports a factory/class; systems get `game` (the shared context) and register `update(dt)` with the loop.
- Debug/test API: `window.__game` (always present; tests use it to set time, teleport, start missions, auto-play mini-games).
- Never let a console warning/error happen in normal play: tests fail on them.

## Testing loop (after every phase)
1. `npm run build`
2. `npx playwright test` (headless Chrome, SwiftShader WebGL). Tests fail on any console error/warning, page error, or failed request.
3. Open and look at every screenshot in `tests/screenshots/`. Fix anything flat, empty, dark, cheap or broken.
4. Check the fps log (`tests/screenshots/fps.json`). Note: headless SwiftShader is CPU rendering; use draw calls/triangles as the real budget (see DECISIONS.md).
5. Tick PLAN.md, note decisions in DECISIONS.md, commit.

## Git
Commit after every working step with a clear message. Never commit a broken game.
