# 🕹️ CYBER RUNNER 2D

> A high-performance, retro-styled 2D cyberpunk action platformer built with **pure HTML5 Canvas and Vanilla JavaScript**.

🌐 **Live Demo**: [https://amanrock1.github.io/HTML_game_dev/](https://amanrock1.github.io/HTML_game_dev/)

![Cyber Runner 2D](https://img.shields.io/badge/Language-Vanilla%20JS-yellow.svg)
![HTML5 Canvas](https://img.shields.io/badge/Rendering-HTML5%20Canvas-orange.svg)
![Web Audio API](https://img.shields.io/badge/Audio-Web%20Audio%20API-blue.svg)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-brightgreen.svg)

---

## 👤 Developer Credentials
* **Student Name**: Aman Kumar Prabhat
* **Registration Number**: 24BCG10092
* **Project Type**: Web-Based 2D Game Development

---

## 🌐 How to Enable Free Live Web Deployment (GitHub Pages)

Your live deployment link will be: **`https://amanrock1.github.io/HTML_game_dev/`**

Follow these 4 simple steps to activate it on GitHub (takes 30 seconds):

1. Open your repository: [https://github.com/amanrock1/HTML_game_dev](https://github.com/amanrock1/HTML_game_dev)
2. Click **⚙️ Settings** (top tab bar).
3. On the left sidebar, click **Pages** (under *Code and automation*).
4. Under **Build and deployment**:
   * **Source**: Choose `Deploy from a branch`
   * **Branch**: Select `main` and `/ (root)`
   * Click **Save**!

> ⏳ In about 1 minute, GitHub will build your site and make your game live at: **https://amanrock1.github.io/HTML_game_dev/**

---

## ✨ Features & Game Highlights

* 🎮 **5-Stage Campaign**:
  * **Stage 1 (Cyber Rooftops)**: Training grounds introducing moving platforms, patrol bots, and switches.
  * **Stage 2 (Laser Facility)**: Laser spike pit hazards, 4 shooting bots, and a **Dual-Switch Puzzle**.
  * **Stage 3 (Sky Ruins)**: Precision vertical climbing using spring bounce pads (`BOING!`).
  * **Stage 4 (Cyber Core)**: High-altitude gauntlet with dual security switches over spike pits.
  * **Stage 5 (Boss Arena)**: Epic battle against the **60x60 Mech Boss (15 HP)** featuring an onscreen Health Bar and double laser volleys.

* 🎨 **Clean 8-Bit Retro Aesthetic**:
  * Curated **5-Color Palette** with crisp **2px solid dark outlines** around all entities.
  * Zero bloated glow effects, rainbow borders, or noisy background clutter.
  * Modern pixel typography powered by Google Font **"Press Start 2P"**.

* 🔊 **Procedural Web Audio API Synth (`audio.js`)**:
  * 100% code-synthesized 8-bit sound effects (Jumps, Lasers, Explosions, Coins, Power-ups, Damage, Bounce Pads, Victory Fanfare).
  * Requires **zero external sound files** (`.mp3` / `.wav`).

* ⚙️ **Polished Platformer Physics**:
  * **Coyote Time** (6-frame jump window after walking off ledges).
  * **Jump Buffer** (6-frame pre-landing jump input registration).
  * Dynamic squash-and-stretch animation and floating combat numbers (`+150`, `+50 GOLD`, `TRIPLE!`).

* 📖 **In-Game Mission Manual**:
  * Interactive **Instructions Manual Screen** explaining objectives, controls, switches, laser gates, and power-ups (accessible anytime via `[I]`).

---

## 🕹️ Controls

| Action | Primary Key | Secondary Key |
| :--- | :--- | :--- |
| **Move Left / Right** | `[A]` / `[D]` | `[Left Arrow]` / `[Right Arrow]` |
| **Jump** | `[Space]` | `[W]` / `[Up Arrow]` |
| **Fire Energy Laser** | `[F]` | `[J]` / `[Shift]` |
| **Open Manual** | `[I]` | — |
| **Mute / Unmute Audio**| `[M]` | — |

---

## ⚡ Power-ups & Collectibles

* **`[$]` Gold Coins**: Grants `+50` Score points.
* **`[❤]` Health Repair**: Restores `+1 HP` to the player.
* **`[⚡]` Triple Spread Shot**: Grants 8 seconds of rapid 3-way laser fire.
* **`[BOING]` Spring Pads**: High-velocity vertical launcher.

---

## 📁 Source Code Architecture

```
HTML_game_dev/
├── index.html     # HTML shell container & Google Font link
├── style.css      # Flat 2D layout & canvas border styling
├── audio.js       # Web Audio API sound synthesizer engine
├── levels.js      # Campaign data structures for Stages 1–5 & Mech Boss
├── sprites.js     # Entity pixel rendering routines & UI screens
└── game.js        # Core game engine, physics, updates & collisions
```

---

## 🚀 How to Run Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/amanrock1/HTML_game_dev.git
   cd HTML_game_dev
   ```

2. **Launch the Game**:
   * Double-click `index.html` in any browser.
   * Or run: `python -m http.server 8000`

---

*Developed by Aman Kumar Prabhat (24BCG10092)*
