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
- `assets/videos/`: the four supplied silent real-world recordings and a portrait-layout version of the opening recording. Older excerpts are retained only for cached page versions.
- `assets/images/`: video posters and exported research figures.

Each of the four supplied recordings appears exactly once: the mixed-tool recording fills the first viewport, the phone recording accompanies Problem Formulation, and the pliers and bottle recordings appear in Real-world deployment. On portrait phones, the opening recording’s four panels are stacked vertically in a single video, preserving the full duration, timing, and all four views. The title and authors follow on scroll. The method overview is the only static research figure. Off-screen videos pause, and reduced-motion preferences disable automatic playback. The method figure opens in a keyboard-accessible full-size viewer.

See [content notes](docs/content-notes.md) and [credits](docs/credits.md).

Research headings, paragraphs, and captions use manuscript sentences or labels, with only LaTeX rendering and typographic normalization. Visible navigation and interface labels also use manuscript terms. Playback and navigation controls use icons; accessible non-visible labels explain their functions. Authors follow the project owner’s supplied order. The manuscript’s future code-release sentence is omitted.


The opening success-rate strip is omitted. Problem Formulation precedes the method, using the manuscript’s task definition, functional-grasp definition, holding criterion, and policy interface. The abstract is expandable. Quantitative results remain in Experimental Results with the simulation, sim-to-sim, and real-world selectors.
