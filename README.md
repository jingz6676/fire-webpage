# FIRE — Functional In-hand Reorientation

Public project website: **https://jingz6676.github.io/FIRE/**

This repository contains the project page and its presentation assets only. The research implementation and manuscript are not released here. Do not add paper PDFs, LaTeX sources, checkpoints, training code, or links to private repositories.

## Preview

No package installation is required. From this directory:

```sh
python3 -m http.server 8765
```

Open http://localhost:8765/. All website paths are relative, so the same files work under the `/FIRE/` GitHub Pages path.

## Publish

In the repository's **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. New commits to `main` update the site automatically. This static page needs no custom workflow or additional build dependencies.

For a portable website-only bundle, run `python3 scripts/build.py`. This creates `dist/` using only `index.html`, `.nojekyll`, and `assets/`.

## Update content

- `index.html`: authors, narrative, initial chart values, and figures.
- `assets/js/site.js`: the three evaluation datasets, video captions, and interactions. Keep the initial HTML values synchronized with the simulation dataset.
- `assets/css/style.css`: responsive layout and appearance.
- `assets/videos/`: the four supplied silent real-world recordings and four separate 12-second excerpts, all with fast-start metadata for playback.
- `assets/images/`: video posters and exported research figures.

The first viewport is filled with four independent real-robot excerpts: a borderless two-by-two layout on desktop and landscape screens, and four stacked landscape clips on portrait phones. The title and authors follow on scroll. The introduction and deployment sections use videos; the method overview is the only static research figure on the page. Complete recordings remain selectable in the Real-world deployment section. Off-screen videos pause, and reduced-motion preferences disable automatic playback. The method figure opens in a keyboard-accessible full-size viewer.

See [content notes](docs/content-notes.md) and [credits](docs/credits.md).

Research headings, paragraphs, and captions use manuscript sentences or labels, with only LaTeX rendering and typographic normalization. Visible navigation and interface labels also use manuscript terms. Playback and navigation controls use icons; accessible non-visible labels explain their functions. Authors follow the project owner’s supplied order. The manuscript’s future code-release sentence is omitted.
