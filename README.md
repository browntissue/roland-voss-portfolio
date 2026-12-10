# Roland Voss — Automotive Photography

A responsive, automotive-only editorial photography portfolio for GitHub Pages.

Live site: https://browntissue.github.io/roland-voss-portfolio/

## Gallery

The current archive contains 12 automotive photographs grouped by subject:
- Track & motion
- Details & design
- Street & stance
- Interiors

The image count, category filters and lightbox are generated from the central `photos` array in `gallery.js`.

## Add a photograph

1. Add an optimized AVIF image to `images/`.
2. Add an object to the `photos` array in `gallery.js`.
3. Choose one tag: `track`, `details`, `street` or `interior`.

Example:

```js
{
  src: "images/new-track-frame.avif",
  tag: "track",
  title: "Late Apex",
  alt: "A race car entering a corner"
}
```

The site uses the supplied 1.2K views metric. The contact email in `index.html` is a placeholder and must be replaced with your preferred contact address before using the portfolio for applications. Only add verified awards, projects, clients or publications.
