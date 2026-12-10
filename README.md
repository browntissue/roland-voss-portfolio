# Roland Voss — Automotive Photography

A responsive automotive photography portfolio for GitHub Pages.

Live site: https://browntissue.github.io/roland-voss-portfolio/

## Current verified archive

The live gallery currently uses three verified photographs:
- Classic BMW rear study
- Carbon-fiber detail
- Sports-car mirror reflection

The hero, About image, gallery, and lightbox use those same verified source assets. Image sizes are capped to avoid enlarging files beyond their native resolution.

## Add photographs

Add a high-resolution, optimized AVIF file to `images/`, then add an entry to the `photos` array in `gallery.js`. Use the tags `details` or `street`. The gallery count, filters and lightbox update from that list.

The site retains the supplied 1.2K views metric. Replace the placeholder contact email in `index.html` before submitting the site for applications.

Deployment is triggered from the main branch by GitHub Actions.
