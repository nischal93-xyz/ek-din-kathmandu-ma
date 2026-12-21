# Changelog

## 1.0.0 — first full version (21 Dec 2026)

### The world
- A walkable piece of old Kathmandu: Newari brick houses with carved windows, tin and tile roofs, water tanks, shop shutters and wires; a three-roof pagoda on a stepped base in a Basantapur-style square with a dabali; a whitewashed stupa with eyes, spire and prayer flags; a sunken dhunge dhara with stone spouts; the Asan market crossing; a ring road with a bus stop.
- Green hills and snowy Himalaya around the valley, with low-detail houses filling the valley floor.
- A sky that moves through the whole day: golden morning, bright noon, orange sunset, deep blue Tihar night. Fog, bloom, soft shadows, and ambient occlusion on High.
- Festival dressing everywhere: marigold garlands, thousands of string lights, diyos on every plinth, rangoli at the doors, kites over the rooftops, a bamboo ping in the square, valley lights at night.
- All textures are drawn in code. Nothing is downloaded.

### Life in the streets
- Pedestrians in daura suruwal, kurta and saris, with dhaka topis; pilgrims circling the stupa; shopkeepers, elders on the dabali, kids by the ping, chatting friends.
- Sleeping street dogs, cows, pigeons that burst into the air when you run at them, and crows on the roofs.
- Microbuses, tempos, taxis and motorbikes on the ring road. They stop for you and honk.

### The day (7 missions, 6 AM to 11 PM)
1. Wake up, chiya on the roof, help Aama in the kitchen.
2. Catch a crowded microbus to Asan and keep your balance.
3. Bargain for vegetables, tika powder and new clothes.
4. Dal bhat with the family, then fold momos.
5. Kite fight from the roof ("Changa chet!"), the ping swing, and Dashain tika with jamara and dakshina from the elders.
6. Light diyos against the wind, paint a rangoli, feed the crow, dog and cow, give Bhai Tika, and sing Deusi-Bhailo at the neighbours' doors.
7. Cards with the family, a load-shedding power cut by candlelight, and sleep. A summary of your day closes it.
- Rupees, a khusi (happiness) meter, 17 collectable "moments", and an autosave that survives a reload.
- No failure states: a bad result gets a funny line, never a game over.

### Controls and interface
- WASD or arrows, Shift to run, mouse drag for the camera, E to interact, Esc to pause.
- On phones: an on-screen joystick, E button and run toggle.
- Title screen with a fly-over, HUD with clock, wallet, khusi and objective, a rotating minimap and a floating objective marker.
- Settings for graphics quality (Low/Medium/High), volume, sound on/off, language (English/नेपाली) and camera speed. All settings are remembered.

### Sound
- Everything is synthesised live with Web Audio: crowd murmur, traffic, wind, temple bells, horns, birds, crows, footsteps, madal drums and a gentle bansuri tune.

### Fixes made during final testing
- A full-screen fade layer was catching every mouse click and tap, so on-screen buttons could not be pressed. It now lets clicks through.
- The settings panel now switches language instantly, and the pause menu and title screen follow.
- The phone joystick no longer throws an error when the browser refuses pointer capture.
- Kite fight: rival kites could get an invalid position, which made the screen go black. Fixed.
- Card game: crashed when it opened. Fixed.
- In cut-scenes the bottom cinema bar covered the lower half of every dialogue box. Dialogue now sits above it.
- On tall phone screens cut-scenes widen their view so the family stays in frame.
- At lunch the grandparents sat facing away from the table. Fixed.
- The end-of-day summary was partly hidden behind the cinema bars. Fixed, and it is more compact.
- Festival decorations made lighter (about 1 million fewer triangles per frame) with no visible difference.

## Known issues
- Dashain and Tihar are about two weeks apart in real life. The game blends them into one festival day on purpose.
- The family room is a single room used for every indoor scene.
- Story scenes and mini-games were tested by an automatic player. Every mini-game was also seen on screen, but a person playing by hand may still find rough timing in some of them.
- Pigeons stay on the ground at night instead of going to roost.
- Pedestrians sometimes brush through each other in crowded spots. They never walk into houses.
- On a very old laptop, start on Low. High adds ambient occlusion, which costs a lot on integrated graphics.
- Traffic only drives the ring road. The inner lanes are for people only.
- The Nepali text was written carefully but has not been checked by a native-speaking editor.
- Automated tests run in software-rendered Chrome at about 10 frames per second. Speed on real hardware was not measured in this environment.
