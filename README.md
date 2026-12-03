# Roland Voss — Photography Portfolio
Responsive editorial photography portfolio built as a static site for GitHub Pages.

## GitHub Pages deployment
1. In the repository open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` deploys every push to `main`.
4. The public site will be at `https://browntissue.github.io/roland-voss-portfolio/`.

## Add photographs
1. Upload optimized images into the `images/` directory.
2. Add entries to the `photos` array at the top of `gallery.js`:
```js
{src:"images/track-car.webp",category:"automotive",title:"Late Apex",alt:"Car entering a corner",date:"2026",location:"Watkins Glen, NY",camera:"Canon 5D Mark III",lens:"EF 24–105mm f/4L"}
```
Categories: `automotive`, `hospitality`, `landscape`, `travel`, `experimental`. The gallery cards, category filtering and lightbox are generated from this centralized catalog.

## Before sharing
The supplied metric currently shown is 1.2K views. Replace other dashes only with verified figures. Add a real portrait, final biography, preferred email and any verified achievements before using this for admissions.
