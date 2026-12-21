# DECISIONS.md

Decisions made while building, with reasons. Newest at the bottom.

1. **Three.js 0.187.0 + Vite 8.4.4, WebGL renderer.** Latest stable versions on npm at the start (Dec 2026). WebGL instead of WebGPU because it runs on every laptop browser and in headless test Chrome.
2. **One texture-array material for the world.** All canvas textures (brick, wood, plaster, stone, tin, tiles…) are layers of one `DataArrayTexture`. Every static mesh picks its layer with a vertex attribute, so a whole city chunk is one draw call and textures still tile properly (an atlas would bleed at tile edges). This is the "texture atlas" requirement in a cleaner form.
3. **Box-based collision.** The city is made of axis-aligned blocks, so collision is circle-vs-AABB in the ground plane with heights (steps you can climb, walls you can't). The camera ray-casts against the same boxes, so it never goes through walls. Much faster and more reliable than mesh collision.
4. **Dashain and Tihar on one day.** In real life they are about two weeks apart. The brief asks for both festivals in one day, so the game's single day is a "festival day" that blends them; the intro text says so gently.
5. **Mini-games.** Ones that happen in the world (kite flying, ping swing, diyo lighting, microbus ride) are played in 3D with an overlay HUD. Ones that happen at a table or a counter (bargaining, momo folding, rangoli, tika, rhythm, cards) use a 2D canvas/HTML panel on top of a 3D camera framing of the scene.
6. **Interiors** (kitchen, lunch, blessing, Bhai Tika, cards) use one small 3D Newari room built away from the city, with its own warm lights. The camera cuts into it for those scenes.
