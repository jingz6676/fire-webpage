# FIRE — Functional In-hand Reorientation

Public project website: **https://jingz6676.github.io/fire-webpage/**

This repository contains the project page and its presentation assets only. The research implementation and manuscript are not released here. Do not add paper PDFs, LaTeX sources, checkpoints, training code, or links to private repositories.

## Preview

No package installation is required. From this directory:

```sh
python3 -m http.server 8765
```

Open http://localhost:8765/. All website paths are relative, so the same files work under the `/fire-webpage/` GitHub Pages path.

## Publish

In the repository's **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. New commits to `main` update the site automatically. This static page needs no custom workflow or additional build dependencies.

For a portable website-only bundle, run `python3 scripts/build.py`. This creates `dist/` using only `index.html`, `.nojekyll`, and `assets/`.

## Update content

- `index.html`: authors, narrative, initial chart values, and figures.
- `assets/js/site.js`: the three evaluation datasets and interactions. Keep the initial HTML values synchronized with the simulation dataset.
- `assets/css/style.css`: responsive layout and appearance.
- `assets/videos/`: 29 distinct recordings used by the current page: one real-robot scroll-controlled lead, sixteen real-robot clips combined into one wall stream, and twelve final-generalist simulation clips. The bottom real-world viewer reuses those seventeen real recordings as individually selectable HD clips. Older mosaics and unused excerpts are retained only for cached page versions.
- `assets/images/`: video posters and exported research figures.

The page uses 29 distinct source recordings. The opening starts with a paused human handoff and real-robot reorientation clip: native page scrolling advances or reverses its frames, and stopping leaves the frame fixed. After the recording ends, a full-screen crossfade reveals sixteen other real recordings playing together, arranged in four columns on landscape screens and two columns on portrait screens. The entire opening uses real robot footage. The wall tiles fill their cells without letterbox gutters. They share one decoded video stream and one playback clock, so an individual tile cannot remain on its poster while the others play. A canvas rearranges the same sixteen source tiles for landscape and portrait screens; shorter recordings loop at their original speed within the composite. `docs/video-wall.json` records the source order and timing; `python3 scripts/build_video_wall.py` rebuilds the wall with FFmpeg. The lead omits seven seconds of stationary waiting after the handoff; `docs/opening-lead.json` records the two retained source intervals. The lead uses 3 viewport heights of scrolling, followed by 0.6 for the crossfade and one for the wall. The article rises over the pinned wall, introducing the title, authors, affiliations, and always-visible abstract. Direct article links defer all opening video downloads until the opening is visited. The Real-world deployment navigation link opens the individual real-video viewer near the bottom; the existing `#demonstrations` anchor still links to the opening wall.

Experimental Results has a large simulation player with six tool tabs and two selectable recordings per tool. Real-world deployment has a separate large player with five tool tabs and seventeen numbered recordings (Phone 4, Marker 2, Pliers 2, Wrench 5, Spray bottle 4). It expands the opening footage for close inspection, with native pause, seeking, and fullscreen controls. Only the selected visible recording loads and plays. The existing hardware-setup sentence appears above this viewer. Problem Formulation compares two real frames from the marker-2 wall source, showing the demonstrated initial grasp and functional writing grip. The method overview and the two task photographs are the static research illustrations. Off-screen, background-tab, and unselected videos pause. Reduced-motion preferences replace the long scroll with a native lead player and a manually playable video wall. The method figure opens in a keyboard-accessible full-size viewer.

The individual real-video sources and resolutions are listed in [the gallery manifest](docs/real-gallery.json).

See [content notes](docs/content-notes.md) and [credits](docs/credits.md).

Research headings, paragraphs, and captions use manuscript sentences or labels, with only LaTeX rendering and typographic normalization. Visible navigation and interface labels also use manuscript terms. Playback and navigation controls use icons; accessible non-visible labels explain their functions. Authors and their five affiliation entries follow the project owner’s supplied information. The last three authors carry a small envelope as corresponding authors; Jitendra Malik does not. Typography uses the locally hosted Inter family. The manuscript’s future code-release sentence is omitted.


The opening success-rate strip is omitted. Problem Formulation precedes the method, using the manuscript’s task definition, functional-grasp definition, holding criterion, and policy interface. The abstract is always visible after the author and affiliation block. Quantitative results remain in Experimental Results with the simulation, sim-to-sim, and real-world selectors.
