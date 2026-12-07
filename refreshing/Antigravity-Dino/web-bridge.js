/*
 * Web bridge for Antigravity Dino.
 *
 * The original project runs inside a native macOS window (WKWebView) and talks to
 * Swift through window.webkit.messageHandlers.dino and a few window.__on* callbacks.
 * This file replaces the Swift side so the very same UI files (popup.js,
 * dino-engine.js, mini-modes.js) run unchanged in a normal browser:
 *   - settings and high score are saved in localStorage
 *   - the popup is shown right away (free-play mode)
 */
(function () {
  const KEY = 'antigravity-dino:v1';
  const defaults = { highScore: 0, soundEnabled: true, mode: 'dino' };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      return Object.assign({}, defaults, raw ? JSON.parse(raw) : {});
    } catch (e) {
      return Object.assign({}, defaults);
    }
  }

  function save(patch) {
    try {
      localStorage.setItem(KEY, JSON.stringify(Object.assign(load(), patch)));
    } catch (e) {}
  }

  let shown = false;
  function show() {
    if (shown || typeof window.__onPopupShow !== 'function') return;
    shown = true;
    const s = load();
    window.__onPopupShow({
      isTest: true, // "Free Play" label instead of "Thinking…"
      highScore: s.highScore,
      soundEnabled: s.soundEnabled,
      postureReminder: true,
      mode: s.mode,
      turnStartedAt: Date.now(),
    });
  }

  const handler = {
    postMessage(msg) {
      if (!msg || typeof msg !== 'object') return;
      switch (msg.type) {
        case 'ready': show(); break;
        case 'saveScore': save({ highScore: msg.highScore }); break;
        case 'setMode': save({ mode: msg.mode }); break;
        case 'toggleSound': save({ soundEnabled: !!msg.enabled }); break;
        default: break; // 'dismiss' has no meaning on a web page
      }
    },
  };

  try {
    Object.defineProperty(window, 'webkit', {
      configurable: true,
      value: { messageHandlers: { dino: handler } },
    });
  } catch (e) {}

  // Fallback in case the bridge could not be installed (some browsers lock window.webkit).
  window.addEventListener('load', show);
})();
