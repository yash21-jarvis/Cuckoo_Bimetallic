# Cuckoo Bimetallic – The Clockmaker's Wildwood

Restore five ancient clockwork systems inside a giant enchanted tree. Control bimetallic strips, heat and cooling sources, circuit latches, pendulums, cuckoo weights and central pressure in this woodland fantasy puzzle game.

## Features
- Five playable levels with unique forest workshop atmospheres
- Temperature and bimetallic bending simulation
- Heat/cooling systems and pressure management
- Circuit latches, pendulums and moving cuckoo weights
- Level select, settings, hints, pause/restart and saved progress
- Procedural Web Audio effects and woodland music-capable audio system
- Responsive HTML5 Canvas, with no external runtime or build dependencies

## Run locally
Use a static server because the game uses ES modules:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.

Windows users can use `py -m http.server 8000`.

## Controls
- **A / Left**, **D / Right**: move / select
- **W / Up**, **S / Down**: select mechanisms
- **Space**: activate
- **E**: toggle heat/cooling source
- **Q**: change mechanism mode
- **Escape**: pause
- **R**: restart
- Mouse/touch: select mechanisms and use on-screen controls

## Clear play instructions / தெளிவான விளையாட்டு வழிமுறைகள்

**English**
1. Open the game and choose **START ADVENTURE** (or choose a level in Level Select).
2. Select a bimetallic strip with W/S or A/D, or click/tap near a strip.
3. Press **E** to turn heat on/off, or press **Q** to turn cooling on/off. The HEAT and COOL buttons can also be held? (tap repeatedly or use keyboard).
4. Watch the selected strip's target temperature and bending angle in the HUD.
5. When the strip is close to its target, press **Space** or **ACTIVATE LATCH**.
6. Repeat for every strip. Press **R** to restart, **Escape** to pause, and use HINT if needed.

**தமிழ்**
1. கேமைத் திறந்து **START ADVENTURE** தேர்வு செய்யவும் அல்லது Level Select-ல் ஒரு நிலையைத் தேர்வு செய்யவும்.
2. W/S அல்லது A/D விசைகள் அல்லது கம்பியின் அருகில் click/tap செய்து strip தேர்வு செய்யவும்.
3. வெப்பத்தை தொடங்க/நிறுத்த **E**; cooling தொடங்க/நிறுத்த **Q**. HEAT மற்றும் COOL பட்டன்களையும் பயன்படுத்தலாம்.
4. HUD-ல் காட்டப்படும் target temperature மற்றும் bending angle-ஐ கவனிக்கவும்.
5. மதிப்பு இலக்குக்கு அருகில் வரும்போது **Space** அல்லது **ACTIVATE LATCH** அழுத்தவும்.
6. அனைத்து strip-களுக்கும் இதை repetir செய்யவும். **R** restart; **Escape** pause; தேவைப்பட்டால் HINT பயன்படுத்தவும்.

## Levels
1. **The Sleeping Workshop** – two-node guided thermal restoration
2. **The Cuckoo Passage** – three nodes, moving weights and pressure
3. **The Botanical Furnace** – interconnected nodes and sequential latches
4. **The Wildwood Tempest** – storm drift, hazards and timed systems
5. **The Great Cuckoo Awakening** – six nodes, pendulum timing, weights and pressure overload

## Tests
Run Node's built-in tests:

```sh
npm test
```

## Screenshots
Screenshots can be placed here:

- `screenshots/main-menu.png`
- `screenshots/gameplay-level-1.png`

## GitHub Pages
1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select **`main`** and **`/ (root)`**, then **Save**.
5. Wait for the Pages deployment and open the displayed URL.

GitHub Pages placeholder: `https://yash21-jarvis.github.io/Cuckoo_Bimetallic/`
