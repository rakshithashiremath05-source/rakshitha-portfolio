# Rakshitha S Hiremath — Portfolio Website

A magazine-cover style portfolio for **Rakshitha S Hiremath, Analog Layout Engineer**.
Plain HTML, CSS and JavaScript — no build step, no dependencies. Edit it in VS Code
and host it anywhere that serves static files.

## Project structure

```
rakshitha-portfolio-vscode/
├── index.html      ← page content (cover + hidden chapters)
├── style.css       ← jet black / cerulean / neon rose styling, 3D depth layers, animations
├── script.js       ← chapter navigation + 3D tilt/parallax effects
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

- The Contact section has a single LinkedIn card that redirects directly to the
  profile in a new tab. The LinkedIn address is not shown as visible text.
- Fonts (Space Grotesk + Manrope, with Playfair Display italic accents) load
  from Google Fonts, with sans/serif fallbacks if offline.
- Colour palette is Jet Black (#0A0A0A) + Cerulean Blue (#007BA7) with
  Neon Rose (#FF2055) used sparingly as the accent for highlights, CTAs
  and hover states, with light text for readability on black.
- Projects/Practice link to the Virtuoso SKILL scripts repository on GitHub
  and describe the Matching Pattern Gradient Checker tool. There is no
  resume download.
- The website itself is 3D (no 3D pictures): CSS perspective scenes, layered
  floating glass panels at different depths, mouse tilt with a moving glare
  on the cover/contents/cards, parallax cerulean/neon-rose shapes, and 3D flip chapter
  transitions. Decorative shapes are flat CSS/SVG graphics. Tilt only runs
  for mouse/pen pointers so phone tapping and scrolling stay natural, and
  all motion respects `prefers-reduced-motion`.
- Fully responsive; chapters stay hidden until clicked from the cover contents
  menu or the Next Chapter buttons.
