# Francisco Brandão — personal site

Dark neon / tech personal website. No build step, no framework — just open it.

```
index.html          markup + all copy
css/style.css       design system (colours, layout, motion)
js/projects.js      ← the only file you edit to add projects
js/main.js          behaviour: reveals, canvas background, filters, counters
assets/             portrait + CV pdf
```

## Adding a project

Open `js/projects.js` and copy one of the blocks:

```js
{
  title: "Repo name",
  kind: "university",        // "work" | "research" | "university"
  year: "2024",
  blurb: "What it does and what's interesting about how you built it.",
  tags: ["Python", "PyTorch"],
  metric: "F1 0.90 · 6M rows",   // optional — shows as a highlighted result line
  link: "https://github.com/kikotavares10/REPO-NAME",
  linkLabel: "view on github"
}
```

Filter buttons are generated automatically from whatever `kind` values exist.

## Running it locally

```bash
cd site
python3 -m http.server 8000
# open http://localhost:8000
```

## Publishing on GitHub Pages

1. Create a repo named `kikotavares10.github.io` (that exact name gives you a clean URL).
2. Push these files to the `main` branch root.
3. Repo → Settings → Pages → Source: `main` / `root`.
4. Live at `https://kikotavares10.github.io` in ~1 minute.

```bash
git init
git add .
git commit -m "personal site"
git branch -M main
git remote add origin https://github.com/kikotavares10/kikotavares10.github.io.git
git push -u origin main
```

A custom domain (e.g. `franciscobrandao.dev`) can be pointed at it later from the same Pages settings.

## Things to check before publishing

- Project years in `js/projects.js` were inferred from course names — check them.
- Phone number and email are on the page in plain text; remove them if you'd rather not have them public.
- Replace `assets/portrait.jpg` with a higher-resolution photo if you have one (it's cropped from the CV).
