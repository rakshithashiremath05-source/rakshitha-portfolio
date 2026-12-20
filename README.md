# Rakshitha S Hiremath — Portfolio Website

Portfolio for **Rakshitha S Hiremath, Analog Layout Engineer**.
Plain HTML, CSS and JavaScript — no build step, no dependencies.

## Design

- **Hero:** 3D avatar (`avatar-3d.webp`) with a voice-intro play button
  (`voice-intro.mp3`, no autoplay).
- **Rest of the page:** a scroll-driven storytelling sequence. One central
  chip visual stays sticky and is built step by step as you scroll:
  1. About — blank silicon die appears
  2. Expertise — matched device blocks are placed
  3. Projects — metal routing traces and vias connect the blocks
  4. Practice — DRC/LVS-clean verification stamp
  5. Contact — finished chip, packaged with pins, LinkedIn CTA
- Palette: Jet Black `#0A0A0A`, Cerulean Blue `#007BA7`, Neon Rose `#FF2055`.
- Only the scroll-story animation and a simple fade are used.
- `prefers-reduced-motion`: story shown statically, all content visible.

## Files

```
rakshitha-portfolio-vscode/
├── index.html      ← hero + scroll-story sections
├── style.css       ← palette, hero, sticky story stage, chip layers
├── script.js       ← mobile nav, voice intro, story step observer
├── avatar-3d.webp  ← 3D avatar hero image
├── voice-intro.mp3 ← voice introduction audio
└── README.md
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Live site: https://rakshithashiremath05-source.github.io/rakshitha-portfolio/
