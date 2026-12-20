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
