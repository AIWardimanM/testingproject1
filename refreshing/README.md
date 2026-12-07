# Games

A collection of John Tsai's small games (Python and JavaScript).

| Game | Description | Run |
|------|-------------|-----|
| [Chrome-Dino-Console](Chrome-Dino-Console/) | Chrome offline Dino (T-Rex Runner) for the Linux console | `cd Chrome-Dino-Console && python3 dino.py` |
| [RodeRunner](RodeRunner/) | Lode Runner–style platform game | `cd RodeRunner && uv run rode-runner` (see its README) |
| [Tamagochi](Tamagochi/) | Virtual pet with mini-games | `cd Tamagochi && python3 tamagochi.py` |
| [Tetris-py](Tetris-py/) | Tetris in Python | `cd Tetris-py && python3 main.py` |
| [Tetris-js](Tetris-js/) | Tetris in JavaScript for the browser | Open `Tetris-js/index.html` in a browser |
| [Battle-City](Battle-City/) | Brickline Defense, a Battle City–inspired solo/local co-op browser game | Open `Battle-City/index.html` in a browser |
| [Antigravity-Dino](Antigravity-Dino/) | Web port of [Shrey-55/antigravity-dino](https://github.com/Shrey-55/antigravity-dino): Dino, Color Clash, Quick Math, Clicky Grid, Breathe | `cd Antigravity-Dino && python3 -m http.server` |

Each folder has its own README and tests.

## Deploy on Vercel

The browser games (`Antigravity-Dino`, `Tetris-js`, `Battle-City`) are plain static files, so no build step is needed:

- `index.html` at the repo root is the game menu.
- `vercel.json` turns off framework detection and the build, and adds trailing slashes so each game's relative paths resolve correctly.
- `.vercelignore` keeps the terminal-only Python games and test files out of the deployment.

In Vercel, import the repo and leave **Framework Preset** as `Other` with **Root Directory** empty. Every push to `main` redeploys automatically.
