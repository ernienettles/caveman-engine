# Caveman Engine website

Public marketing site for Caveman Engine and its proposed creative studio, Cave Art. Static HTML, CSS, vanilla JavaScript and local SVG. No build step.

## Local preview

Serve the repository root over HTTP, for example:

    python -m http.server 8000

Open `http://localhost:8000/`, or the `a repository project path` path if the site sits in a repository subfolder. All asset URLs are relative.

## Deployment

GitHub Pages serves from the `main` branch, repository root. Keep `index.html` at the root. Relative asset URLs work at `a repository project path` and at a future custom domain root.

No CNAME is committed and no domain is assumed. When moving to a custom domain, add `CNAME` containing that domain, configure the Pages custom domain setting, and update DNS with the provider.

## Approved Caveman Engine logo

The [circuit hand SVG](favicon.svg) is the master artwork. Use the [transparent 4096 × 4096 PNG](assets/caveman-4096.png) for applications that require a raster image.

See [the production workflow and owner assignments](workflow.md).
