# Rakshitha S Hiremath — Portfolio Website

A magazine-cover style portfolio for **Rakshitha S Hiremath, Analog Layout Engineer**.
Plain HTML, CSS and JavaScript — no build step, no dependencies. Edit it in VS Code
and host it anywhere that serves static files.

## Project structure

```
rakshitha-portfolio-vscode/
├── index.html      ← page content (cover + hidden chapters)
├── style.css       ← pastel magazine styling, glass panels, animations
├── script.js       ← chapter navigation (sections open on click)
├── assets/
│   ├── chip-3d.webp
│   ├── layout-3d.webp
│   └── wafer-3d.webp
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
- Fonts (Playfair Display + Manrope) load from Google Fonts, with serif/sans
  fallbacks if offline.
- Colour palette is soft pastels (blush, lavender, mint, powder blue, peach
  and cream) over the realistic 3D chip/wafer/layout imagery, with dark plum
  text for readability.
- Fully responsive; chapters stay hidden until clicked from the cover contents
  menu or the Next Chapter buttons.
