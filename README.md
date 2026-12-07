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
- `assets/js/site.js`: the three evaluation datasets and interactions. Keep the initial HTML values synchronized with the simulation dataset.
- `assets/css/style.css`: responsive layout and appearance.
- `assets/videos/`: four distinct real-robot recordings and six final-generalist simulation recordings. Older mosaics and excerpts are retained only for cached page versions.
- `assets/images/`: video posters and exported research figures.

Each of the ten video recordings appears exactly once. The opening starts with one real-robot recording and smoothly reveals four distinct recordings after 3.5 seconds of playback. Wide screens use a 2×2 layout, and tall portrait screens use four full-width rows; verified framing preserves the hand and object. Six final-generalist simulation recordings share a large player with tool-name tabs in Experimental Results. Problem Formulation compares two real frames from a separate marker rollout, showing the demonstrated initial grasp and functional writing grip. The title, authors, affiliations, and always-visible abstract follow the opening. The method overview and the two task photographs are the static research illustrations. Off-screen videos pause, and reduced-motion preferences disable automatic playback. The method figure opens in a keyboard-accessible full-size viewer.

See [content notes](docs/content-notes.md) and [credits](docs/credits.md).

Research headings, paragraphs, and captions use manuscript sentences or labels, with only LaTeX rendering and typographic normalization. Visible navigation and interface labels also use manuscript terms. Playback and navigation controls use icons; accessible non-visible labels explain their functions. Authors and their five affiliation entries follow the project owner’s supplied information. The last four authors carry a small envelope as corresponding authors. Typography uses the locally hosted Inter family. The manuscript’s future code-release sentence is omitted.


The opening success-rate strip is omitted. Problem Formulation precedes the method, using the manuscript’s task definition, functional-grasp definition, holding criterion, and policy interface. The abstract is always visible after the author and affiliation block. Quantitative results remain in Experimental Results with the simulation, sim-to-sim, and real-world selectors.
