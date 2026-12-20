# Rakshitha S Hiremath — Portfolio Website

An industrial-template style portfolio (top nav, hero, about, expertise, projects, practice, contact) for **Rakshitha S Hiremath, Analog Layout Engineer**.
Plain HTML, CSS and JavaScript — no build step, no dependencies. Edit it in VS Code
and host it anywhere that serves static files.

## Project structure

```
rakshitha-portfolio-vscode/
├── index.html      ← page content (nav, hero, about, expertise, projects, practice, contact)
├── style.css       ← jet black / cerulean / neon rose industrial-template styling, animations
├── script.js       ← chapter navigation + 3D tilt/parallax effects
├── avatar-3d.webp  ← 3D avatar hero image
├── voice-intro.mp3 ← voice introduction audio
└── README.md
```

## Open and edit in VS Code

1. Unzip the project (if you received the `.zip`).
2. Open VS Code → **File → Open Folder…** → choose the `rakshitha-portfolio-vscode` folder.
3. Edit `index.html` for words, `style.css` for colours/fonts/layout, `script.js` for behaviour.

## Preview locally

Easiest: install the **Live Server** extension in VS Code, right-click `index.html`,
and choose **Open with Live Server**. The page reloads as you save.

Or, from a terminal in the project folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.
(Opening `index.html` directly by double-clicking also works.)

## Deploy live (pick one)

### GitHub Pages (free)
1. Create a GitHub repository, e.g. `rakshitha-portfolio`.
2. Upload/push the project files to the repository root.
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`, then **Save**.
4. Your site appears at `https://<your-username>.github.io/rakshitha-portfolio/`.
5. Every future `git push` updates the live site automatically.

### Netlify (free, drag-and-drop)
1. Go to <https://app.netlify.com/drop> and sign in.
2. Drag the `rakshitha-portfolio-vscode` folder onto the page.
3. Netlify gives you a live URL immediately; rename it under **Site settings → Change site name**.
4. To update later, drag the folder again, or connect the GitHub repo for auto-deploys.

### Vercel (free)
1. Push the project to GitHub (as above).
2. Go to <https://vercel.com/new>, import the repository.
3. Framework preset: **Other**. No build command, output directory: `./`. Click **Deploy**.
4. Every future `git push` redeploys automatically.

## Notes

- Contact is LinkedIn only (nav CTA, hero button and contact band), opening the
  profile in a new tab. The LinkedIn address is not shown as visible text.
- Layout is inspired by industrial website templates (sticky top nav with CTA,
  bold dark hero, light about/projects sections, card grids, CTA band, footer)
  with original content and CSS/SVG chip artwork — no stock photos or people.
- Fonts (Space Grotesk + Manrope) load
  from Google Fonts, with sans/serif fallbacks if offline.
- Colour palette is Jet Black (#0A0A0A) + Cerulean Blue (#007BA7) with
  Neon Rose (#FF2055) used sparingly as the accent for highlights, CTAs
  and hover states, with light text for readability on black.
- Projects/Practice link to the Virtuoso SKILL scripts repository on GitHub
  and describe the Matching Pattern Gradient Checker tool. There is no
  resume download.
- Subtle 3D tilt on cards (mouse/pen only) and scroll-reveal animations;
  all motion respects `prefers-reduced-motion`. No 3D pictures.
- Fully responsive with a mobile hamburger menu.
- Electronics wire effect: a fixed Manhattan-routed trace on the right
  edge connects Home/About/Expertise/Projects/Practice/Contact with via
  nodes that light up as you scroll (click a via to jump), a glowing
  signal pulse travels the trace with scroll progress (cerulean → neon
  rose), wire connectors with vias draw in between sections, and the
  hero chip artwork has animated traces with travelling pulses. All of
  it respects `prefers-reduced-motion` and content stays visible if
  JavaScript fails.
- Page transition: clicking a nav link or routing via crumbles the
  current view away in fragments, then a connecting-switch animation
  closes with a spark (wire lights cerulean → neon rose) before the
  target section enters. Scrolling past a wire connector shows a
  brief mini switch + spark instead. Reduced-motion users get plain
  instant anchor navigation.
- Premium designer/animator polish: refined Space Grotesk/Manrope
  type scale and section rhythm, gradient buttons with shine sweep,
  glass badges, condensing top bar, word-by-word heading reveals on
  scroll, layered hero parallax (chip artwork layers follow mouse
  and scroll at different rates), subtle section glow/grid parallax,
  smooth lerped 3D mouse-follow card tilt with glare, and staggered
  card reveals. Checked for laptop and phone widths (content stays
  clear of the routing rail); `prefers-reduced-motion` disables the
  new motion and content is visible without JavaScript.

- Hero features a 3D avatar in a glass frame with speech bubble and a
  "Hear my intro" voice-introduction button (play/pause, equalizer
  animation, avatar bobs while speaking; no autoplay). Projects
  eyebrow reads "Things I've Built" and Practice reads "Where I've
  Worked".
