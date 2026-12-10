# Jaydeep Saxena — Portfolio (Multipage, Motion)

A real multipage portfolio — four separate HTML pages sharing one
stylesheet and one script — built with an editorial, print-inspired look
and motion tuned separately for desktop and phone. No build step, no
dependencies besides Google Fonts.

## Pages

- `index.html` — Home
- `work.html` — Case studies (Construction sites, Railway service)
- `about.html` — About
- `contact.html` — Contact

All four share `style.css` and `script.js`.

## Motion included

**Everywhere**
- Scroll-triggered reveals as you move down each page
- A thin scroll-progress bar at the top of the viewport
- Native browser page transitions between pages (via the CSS
  `@view-transition` rule) in browsers that support it — currently
  Chromium-based browsers. It's progressive enhancement: browsers that
  don't support it just navigate normally, no error, no fallback needed.
- Tap/click ripple feedback on buttons and links

**Desktop (mouse present)**
- A trailing cursor ring that grows over links and cards
- 3D tilt on project cards, following the mouse
- Hero background shapes drift with mouse movement

**Phone (touch)**
- The same hero shapes respond to a touch-drag instead of a mouse
- A full-screen animated menu (tap the icon top-right) with staggered
  link entrances
- Everything above (reveals, progress bar, ripples, transitions) works
  the same as desktop — phone isn't just "desktop with effects removed"

All motion respects the OS-level "reduce motion" accessibility setting.

## Editing content

Text lives directly in each HTML file. Your email and GitHub link appear
in the header/footer of every page and on `contact.html`. Colors and
fonts are CSS variables at the top of `style.css` under `:root`.

## Hosting on GitHub Pages (free)

1. Create a new repository on GitHub, e.g. `JaydeepSaxena/portfolio-motion`.
2. Upload all files (`index.html`, `work.html`, `about.html`,
   `contact.html`, `style.css`, `script.js`, this README) to the root:
   ```bash
   git init
   git add .
   git commit -m "Initial multipage portfolio"
   git branch -M main
   git remote add origin https://github.com/JaydeepSaxena/portfolio-motion.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**.
4. Set **Source** to "Deploy from a branch", branch **main**, folder
   **/(root)**, then **Save**.
5. Your site goes live at:
   `https://jaydeepsaxena.github.io/portfolio-motion/`

Because this is a real multipage site (not one HTML file), all files
must be uploaded together and kept in the same folder — the pages link
to each other by relative filename (`work.html`, `about.html`, etc).

## Portfolio context

A personal portfolio design iteration. The featured work represents design concepts; this repository is not evidence of production client deployments.

## Professional links

- [GitHub](https://github.com/JaydeepSaxena)
- [LinkedIn](https://www.linkedin.com/in/jaydeepsaxena/)
- [Main portfolio repository](https://github.com/JaydeepSaxena/jaydeepsaxena.github.io)
