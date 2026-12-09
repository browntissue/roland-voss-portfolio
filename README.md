# Roland Voss — Automotive Photography

A responsive, automotive-focused editorial photography portfolio built as a static site for GitHub Pages.

## GitHub Pages

The repository deploys automatically from `main` using the workflow in `.github/workflows/pages.yml`.

Live site: https://browntissue.github.io/roland-voss-portfolio/

## Add photographs

1. Add optimized image files to `images/` (WebP is recommended).
2. Add an object to the `photos` array near the top of `gallery.js`.
3. Choose one tag: `track`, `details`, `street`, or `interior`.

Example:

```js
{
  src: "images/track-car.webp",
  tag: "track",
  title: "Late Apex",
  alt: "A race car entering a corner"
}
```

Optional metadata can be added to each object as the archive grows: `date`, `location`, `camera`, `lens`, and `description`. Keep all claims, captions and technical details accurate.

The gallery, category filters, image count and lightbox are generated from this centralized catalog. The page layout adapts as photographs are added.

## Portfolio content

The current archive contains 13 automotive photographs. The only displayed reach metric currently supplied is 1.2K views. Update the contact email and add any verified project experience, awards or other accomplishments before using the site for applications.
