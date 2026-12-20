# Rakshitha S Hiremath — Portfolio Website

Portfolio for **Rakshitha S Hiremath, Analog Layout Engineer**.
Plain HTML, CSS and JavaScript — no build step, no dependencies.

## Design (designer-portfolio reel style)

1. **Hero:** "Hi, I'm Rakshitha. I am a …" with typewriter-cycling titles
   (Analog Layout Engineer / Mixed-Signal Layout Designer / SKILL Automation
   Builder / Matching Specialist), 3D avatar (`avatar-3d.webp`) and a
   voice-intro play button (`voice-intro.mp3`, no autoplay).
2. **Magic happens behind the doors:** four coloured doors (lavender, pink,
   deep lavender, blush) that swing open in 3D on hover/tap to reveal skills —
   Analog Layout, Mixed-Signal Layout, Automation & SKILL,
   Verification & Signoff.
3. **Let's go back in time:** vertical timeline 2026 → 2020 (Pravarta Labs,
   project milestones, BE ECE 2024 GPA 9.09, started ECE 2020).
4. **Things I've built:** project showcase cards, incl. the Virtuoso SKILL
   scripts GitHub link and the Matching Pattern Gradient Checker.
5. **Got a project? Let's build it together:** LinkedIn contact CTA.

- Palette: Lavender Purple `#8B7CF6` (deep `#6D5BD0`), Pink `#FF7EB6` /
  `#FF5C9E`, White `#FFFFFF` / off-white `#FAF7FF`, dark plum text `#2B2140`.
- LinkedIn-only contact; no phone/email/client names; title is
  "Analog Layout Engineer".
- Smooth scroll reveals; mobile responsive; `prefers-reduced-motion`
  shows everything statically; hero visible on fresh load.

## Files

```
rakshitha-portfolio-vscode/
├── index.html      ← hero, doors, timeline, projects, contact
├── style.css       ← palette, doors (3D rotateY), timeline, cards
├── script.js       ← title cycler, doors, reveals, voice intro, nav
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
