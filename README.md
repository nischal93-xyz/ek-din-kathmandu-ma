# Ek Din Kathmandu Ma — A Day in Kathmandu

![Title screen](docs/screenshots/01-title-screen.jpg)

**▶ Play it in your browser:** https://nischal93-xyz.github.io/ek-din-kathmandu-ma/ (desktop or phone)

A cozy 3D third-person game about one festival day in the old city of Kathmandu, from morning chiya on the rooftop
to Deusi-Bhailo at night. Dashain and Tihar, kites and diyos, microbuses and momos. No violence, just a
very full, very happy day.

Everything you see and hear — every brick, kite, person, dog and drumbeat — is made in code. There are
no downloaded images, models or sounds.

| | |
|---|---|
| ![Sunset in the square](docs/screenshots/03-sunset-dabali.jpg) | ![Tihar night from above](docs/screenshots/04-tihar-night-from-above.jpg) |
| ![Kite fight](docs/screenshots/11-kite-fight.jpg) | ![Bargaining in Asan](docs/screenshots/09-asan-bargaining.jpg) |
| ![Deusi-Bhailo rhythm game](docs/screenshots/13-deusi-bhailo.jpg) | ![Power cut by candlelight](docs/screenshots/15-power-cut-candles.jpg) |

### Highlights
- Procedural Newari city: brick houses with carved windows, a pagoda square, a stupa, a stone water spout, a market and the Himalaya, all generated at load time
- Full day-night cycle with bloom, soft shadows, fog and optional ambient occlusion; thousands of instanced festival lights
- 7 story missions and 14 mini-games, autosave, English / नेपाली, keyboard + mouse or touch joystick
- All audio synthesised live with the Web Audio API
- Performance work for integrated graphics: merged geometry per chunk, instancing, one texture array for the whole city, Low/Medium/High presets
- Tested end to end with Playwright: automated full-day playthroughs with mid-game reloads, zero console errors

**Tech:** Three.js 0.187 · Vite 8 · plain JavaScript (ES modules) · Web Audio API · Playwright

---

## How to play it (no programming needed)

The game is already built. It lives in the folder called **`dist`**.

### On Windows
1. Open the game folder.
2. Double-click **`start-windows.bat`**.
3. Your browser opens the game. (Keep the small black window open while you play; close it when you are done.)

### On a Mac
1. Open the game folder.
2. Double-click **`start-mac.command`**.
   If the Mac says it can't open it, right-click it → **Open** → **Open**. You only need to do this once.
3. Your browser opens the game.

### Any computer, without the start files
Open the `dist` folder and double-click **`index.html`**. It opens in your browser and works without
internet. (Chrome, Edge, Firefox and Safari all work.)

### On a phone
Put the `dist` folder on any website host (see "Put it online" below) and open the link on your phone.
You get an on-screen joystick, an **E** button to interact and a **RUN** button.

---

## Controls

| Action | Keyboard & mouse | Phone |
|---|---|---|
| Walk | W A S D or arrow keys | joystick (bottom left) |
| Run | hold Shift | RUN button |
| Look around | drag with the mouse, scroll to zoom | drag anywhere on the screen |
| Talk / interact / continue | E (or click) | E button / tap |
| Pause, settings | Esc | ⏸ button |

Mini-games explain their own controls before they start.

**Settings** (in the pause menu or on the title screen): graphics quality (Low / Medium / High), volume,
sound on/off, **English / नेपाली**, and camera speed. If the game feels slow, choose **Low**.

The game saves by itself. Close the tab whenever you like; next time choose **Continue**.

---

## The day

1. **Morning** — wake to temple bells, chiya with Aama on the rooftop, help in the kitchen.
2. **The microbus** — squeeze into a microbus to Asan and keep your balance.
3. **Asan Bazaar** — bargain (politely!) for vegetables, tika supplies and new clothes.
4. **Lunch** — dal bhat with the family, then fold momos with Didi.
5. **Dashain afternoon** — rooftop kite fight (*changa chet!*), the bamboo ping swing, tika and blessings from the elders.
6. **Tihar evening** — light the diyos before the wind blows them out, make a rangoli, honour the crow, the dog and the cow, Bhai Tika with Didi, and Deusi-Bhailo door to door.
7. **Night** — cards with the family, a power cut by candlelight, sleep, and your end-of-day summary.

Collect **moments** ✨, keep your **khusi** (happiness) high, and watch your rupees.

---

## Put it online

The `dist` folder is a complete static website. Any of these work:

- **GitHub Pages**: this repository deploys itself with `.github/workflows/pages.yml` on every push to `main` (Settings → Pages → Source: GitHub Actions).
- **Netlify Drop**: drag the `dist` folder onto https://app.netlify.com/drop.
- **Vercel**: import the repository; build command `npm run build`, output folder `dist`.

---

## For programmers

```bash
npm install
npm run dev        # development server with hot reload
npm run build      # builds the static game into dist/
npm test           # builds, then runs the Playwright tests in headless Chrome
```

- Three.js 0.187.0 + Vite 8.4.4, plain JavaScript ES modules. See `PLAN.md` for the architecture and
  `DECISIONS.md` for why things are the way they are.
- Useful URL parameters: `?quality=low|medium|high`, `?lang=ne` (Nepali), `?new=1` (fresh day), `?jump=4.0`
  (start at mission 5), `?hour=19.5`, `?title=0` (skip the title screen), `?auto=1` (mini-games play themselves — used by the tests).
- Tests live in `tests/`. They fail on any console warning or error, take screenshots at four times of
  day on desktop and phone sizes, and play the whole story with a page reload in the middle to check saving.
