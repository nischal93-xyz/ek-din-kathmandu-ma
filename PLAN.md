# PLAN.md — Ek Din Kathmandu Ma (A Day in Kathmandu)

## Architecture

```
index.html            loading screen + canvas + UI root
src/main.js           boot: textures -> world -> systems -> title screen -> loop
src/core/
  engine.js           renderer, scene, camera, post-processing (bloom, SSAO), resize, loop
  quality.js          Low / Medium / High presets
  input.js            keyboard, mouse drag, touch (joystick + buttons), unified actions
  state.js            game state (time, rupees, khusi, moments, mission progress) + events
  save.js             localStorage save/load (try/catch)
  i18n.js             t(key), language toggle (English / नेपाली)
  rng.js, util.js     seeded random, math helpers
src/world/
  textures.js         canvas-generated texture layers -> DataArrayTexture
  worldMaterial.js    shared MeshStandardMaterial using the texture array (+ bump from height)
  meshBuilder.js      fast geometry builder (boxes, prisms, cylinders) with layer/colour attributes
  layout.js           the map: streets, square, plazas, lots, landmark positions
  collision.js        AABB colliders + ground heights + camera ray-cast (spatial hash)
  buildings.js        Newari houses (brick, plaster, aankhi jhyal windows, roofs, shutters, balconies)
  props.js            instanced repeated props (windows, tanks, dishes, poles, wires, laundry)
  temple.js           multi-tier pagoda with struts + bells on a stepped plinth
  stupa.js            white stupa with eyes, harmika, spire and prayer flags
  square.js           Basantapur platforms, dhunge dhara, ping swing, ground
  terrain.js          valley hills + snowy Himalaya ring
  sky.js              sky dome shader (gradient, sun, clouds, stars)
  daycycle.js         time of day -> sun, sky, fog, exposure, night factor
  festival.js         garlands, diyos, string lights, rangoli, kites in the sky
  interior.js         the family room used for indoor scenes
src/player/           player controller + character rig
src/camera/           follow camera with wall collision, cinematic camera paths
src/npc/              crowd renderer (instanced body parts), NPC walkers, family, animals
src/vehicles/         microbus, tempos, motorbikes on a loop road
src/missions/         mission definitions + runner, objective marker
src/minigames/        balance, bargain, momo, kite, ping, diyo, rangoli, tika, rhythm, cards
src/ui/               title, HUD, minimap, dialogue, pause/settings, joystick, summary
src/audio/            Web Audio synth: ambience, bells, footsteps, wind, music, madal, sfx
src/data/             strings (en/ne), mission data, characters
tests/                Playwright specs + screenshots
```

## Phase checklist

### Phase 1 — Setup, blockout, movement, camera, collision
- [x] Vite + Three.js pinned, scripts, start-windows.bat / start-mac.command, README
- [x] Engine loop, resize, quality presets
- [x] Map layout: square, streets, plazas, building lots
- [x] Blockout buildings + ground
- [x] Player controller (WASD/arrows, Shift run), capsule vs AABB collision, steps
- [x] Follow camera with mouse drag + wall avoidance
- [x] Playwright harness: console-error guard, walk test, screenshots
### Phase 2 — Art pass
- [x] Canvas textures: brick, mortar, carved wood, stone paving, plaster, tin, tiles, shutters, signs
- [x] Texture-array world material with bump + variation tint
- [x] Detailed Newari houses: aankhi jhyal, overhangs, uneven roofs, balconies, laundry, tanks, dishes, shutters
- [x] Electric poles + tangled wires
- [x] Pagoda temple with struts and bells
- [x] Stupa with eyes + prayer flags (wind shader)
- [x] Dhunge dhara, Basantapur platforms
- [x] Sun + soft shadows, hemisphere light, fog/haze, sky dome
- [x] Hills + Himalaya
- [x] Bloom, SSAO (High), tone mapping
- [x] Player character model + idle/walk/run animation (refined further in Phase 4)
### Phase 3 — Day/night + festivals
- [x] Day cycle 6 AM–11 PM driving sun/sky/fog/exposure
- [x] Night: window glow, diyos (instanced), string lights, glow decals
- [x] Marigold garlands, kites in sky, ping swing, rangoli
### Phase 4 — Life
- [x] Instanced crowd renderer, NPC walkers with outfits (daura-suruwal + dhaka topi, kurta, saree, jackets)
- [x] Dogs sleeping, cows resting, pigeons flying off
- [x] Microbus, tempos, motorbikes on loop with honks
- [x] Ambient audio: horns, chatter, birds, bells, footsteps, wind, music
### Phase 5 — Missions 1–4
- [x] Mission runner, objective marker, dialogue, clock, wallet, khusi, moments, save
- [x] M1 morning: bells, chiya with Aama on roof, kitchen help mini-game
- [x] M2 bus stop + microbus balance mini-game
- [x] M3 Asan bargaining x3 on budget
- [x] M4 dal bhat + momo folding
### Phase 6 — Missions 5–7 + summary
- [x] M5 kite fight, ping swing, tika/jamara/dakshina blessing
- [x] M6 diyos vs wind, rangoli, feed crow/dog/cow, Bhai Tika, Deusi-Bhailo rhythm
- [x] M7 cards, load-shedding candles, sleep, end-of-day summary
### Phase 7 — UI
- [x] Title screen with fly-over, HUD, minimap, pause menu, settings (quality, volume, mute, language), phone controls
### Phase 8 — Performance + bugs
- [x] Draw-call/triangle budget check, fps log, Low/Medium/High verified
- [ ] 3 full playthroughs with reload mid-way, fix all issues
- [ ] CHANGELOG.md, Known issues, final screenshots, deploy
