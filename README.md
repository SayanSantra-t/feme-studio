# Feme Studio · Dual-Character Live2D & 3D Web Studio

An interactive, single-file browser **Live2D & 3D Studio** featuring **Feme Soul** (41 AI-painted WebP layers) and **Aiko** (35 AI-painted WebP layers) with coupled spring-damper physics, mutually exclusive expression layers, mobile/Android layout, and an **Autonomous Living Mood & Attention system**.

## Features

- **Dual-Character Dynamic Rigging**: Switch seamlessly between **Feme Soul** (41 layers including continuous `body_inner`, 4-layer clothed bust physics, heterochromia eyes, silver bell, and swaying demon tail) and **Aiko** (35 layers with connected twin-tails, ribbon bows, and hoodie drawstrings).
- **Autonomous Living Companion (`Auto`)**: Tracks interaction time—your character shifts moods over time, calls out for attention if ignored (~25s+), drifts into a sleepy `Zzz` state (~55s+), and perks back up when poked.
- **Mutually Exclusive Expression System**: 10 expressions + 6 vowel lip-sync shapes with zero sprite overlap across 2D Canvas, Layer Inspector, and 3D Exploded Z-Stack view.
- **Mobile & Android First**: Full `100dvh` mobile layout with the character stage front-and-center, touch-safe drag/tap tracking, bottom dock, and fullscreen stage toggle (`⤢`).

## Windows Desktop Companion (Electron)

A native borderless, transparent desktop mascot app lives in [`desktop-companion/`](./desktop-companion/):

- **Pure Transparent Mascot**: Frameless always-on-top window with pixel-alpha click-through and zero on-screen UI clutter—every control lives in the native Windows right-click menu.
- **Global Cursor Tracking & Background Audio**: Tracks your mouse across the entire desktop at ~33 Hz and uses Web Audio API with app-suspension prevention so voice lines and mood reactions keep playing reliably in the background.
- **Configurable Auto-Reply Interval**: Right-click the character → **⏱ Auto-Reply Interval** to choose between `15s`, `30s`, `1 min`, `2 min`, or `5 min`.
- **One-Hand Dead-Hang Drag Animation (Feme Soul)**: Dragging Feme Soul across your screen raises her right arm to catch your cursor in a one-hand dead-hang pose while her left arm dangles loosely, pivoting her body with pendulum tilt, trailing hair/wings/tail/skirt physics, and a landing bounce on release.

### Running the Desktop Companion

```bash
cd desktop-companion
npm install
npm start
```

Or double-click `Launch-Feme-Companion.bat` (auto-installs dependencies on first run) or `Launch-Feme-Companion.vbs` (launches silently with no console window).

## Audio & Copyright Notice

This public repository and GitHub Pages preview intentionally **exclude copyrighted Japanese game voice audio** from *Drunken Goddess Reflux*. Only synthesized English demo voice lines and the full Live2D/3D engine are bundled here.

## Credits & Acknowledgements

- **Live2D Layering & Studio Architecture**: Inspired by **[LangCore Live2D Studio](https://github.com/Misakago/langcore-live2d-studio)** by Misakago & contributors, and **[langcore-vts-kit](https://github.com/BEIzzI-awa/langcore-vts-kit)** by BEIzzI-awa.
- **AI Multi-Pass Layer Generation**: Character and pixel-aligned expression passes synthesized with **Google Nano Banana 3** (Gemini image generation).
- **Character Inspiration**: Femme Soule is a non-commercial fan showcase inspired by ***Drunken Goddess Reflux*** (*Pukey Goddess Shot Trick*). All original character rights belong to their respective creators.
