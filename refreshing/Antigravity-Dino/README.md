# Antigravity Dino (web version)

Browser version of [Shrey-55/antigravity-dino](https://github.com/Shrey-55/antigravity-dino) (MIT, see `LICENSE`).

The original is a macOS menu-bar plugin for Google Antigravity. Its popup UI is plain HTML/JS, so this folder reuses it unchanged and replaces only the native Swift side:

| File | Origin |
|------|--------|
| `dino-engine.js`, `mini-modes.js`, `popup.js` | Copied unchanged from the original `ui/` folder |
| `index.html` | The original `popup.html` wrapped in a normal web page layout |
| `web-bridge.js` | New. Stands in for the Swift bridge: saves high score and settings in `localStorage` and opens the popup in free-play mode |
| `logo.svg` | Original `assets/logo.svg` |

The Antigravity-specific parts (hooks, `install.sh`, the Swift popup) are macOS only and are not part of this folder.

## Run locally

```
cd Antigravity-Dino
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
