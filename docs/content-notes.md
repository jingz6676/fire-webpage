# Content notes

The page was checked against the project manuscript on 6 December 2026. The author order and five affiliation entries are supplied by the project owner. The last three authors—Haozhi Qi, Chen Feng, and Jing Zhang—are corresponding authors, marked by an outlined envelope as requested. No email addresses or equal-contribution designations are inferred.

## Evaluation data

Tool order: phone, marker, scissors, spray bottle, pliers, wrench.

| Setting | FIRE per-tool success (%) | FIRE mean | GfR mean |
| --- | --- | --- | --- |
| Isaac Lab | 99.9, 100.0, 90.7, 99.2, 92.8, 100.0 | 97.1 | 76.2 |
| MuJoCo | 93.3, 67.4, 72.1, 67.5, 85.4, 95.2 | 80.1 | 62.5 |
| Real robot | 100, 50, 40, 70, 80, 90 | 71.7 | 36.7 |

Real-world evaluation uses ten trials per tool: 60 trials in total. In-domain ablation means: direct distillation 50.2%, reference-wise specialists without RL 49.7%, object-wise specialists with RL 66.0%, and FIRE 97.1%.

## Scope

- 76 demonstrations across six tool geometries.
- Training uses human motion capture and a glove. Deployment uses robot observations, object pose estimates, and object identity; no reference trajectory or explicit goal is supplied.
- A UR10e arm and 20-joint WUJI2 hand run the policy at 30 Hz. Four cameras and FoundationPose provide object pose estimation.
- Demonstrations show reorientation of 3D-printed tool shapes from an object already held in the hand. They do not establish autonomous pickup or force-intensive tool use.
- The current page uses 29 distinct video recordings: one real-robot lead, sixteen additional real-robot videos in the opening wall, and twelve simulation videos (two per tool). The two task photographs come from the marker-2 wall source. On 6 December 2026, the owner confirmed that the simulation recordings show the final FIRE generalist.
- Unseen tools and substantially different initial grasps remain limitations. No publication venue or acceptance status is asserted.

The website is public-facing. The manuscript files and research implementation are intentionally excluded.

## Video placement

The page uses 29 original source recordings: 17 real recordings and 12 final-generalist simulation recordings. The opening combines 16 real recordings in one wall stream after a separate real lead. At the owner’s request, the bottom real-world viewer also makes the same 17 real recordings individually selectable for detailed inspection; these are not additional trials. The lead uses the human handoff and reorientation in 扳手1.MP4; the wall uses the other sixteen recordings in the owner's real-video folder. No simulation footage appears in the opening. 马克笔2.MP4 also supplies the requested task photographs; these stills do not represent additional rollouts. Old mosaics and previous web exports remain only for cached page versions and are not embedded alongside the current videos.

| Location | Website asset | Original source | Source interval(s) |
| --- | --- | --- | --- |
| Scroll-controlled lead | scroll-handoff.mp4 | 扳手1.MP4 | 1–5.5 s, then 12.5–26.5 s; stationary wait omitted |
| Real-robot wall | wall-phone-1.mp4 | 手机1.MP4 | 0–14.4 s |
| Real-robot wall | wall-phone-2.mp4 | 手机2.MP4 | 1.5–12.4 s |
| Real-robot wall | wall-phone-3.mp4 | 手机3.MP4 | 1.5–11.5 s |
| Real-robot wall | wall-phone-4.mp4 | 手机4.MP4 | 4–17.4 s |
| Real-robot wall | wall-marker-2.mp4 | 马克笔2.MP4 | 10.5–27.5 s |
| Real-robot wall | wall-pliers-1.mp4 | 钳子1.MP4 | 0–16.5 s |
| Real-robot wall | wall-pliers-2.mp4 | 钳子2.MP4 | 0–13.5 s |
| Real-robot wall | wall-marker-1.mp4 | 马克笔1.MP4 | 0–13 s |
| Real-robot wall | wall-wrench-2.mp4 | 扳手2.MP4 | 0–25.7 s |
| Real-robot wall | wall-wrench-3.mp4 | 扳手3.MP4 | 0–13.2 s |
| Real-robot wall | wall-wrench-4.mp4 | 扳手4.MP4 | 0–18.8 s |
| Real-robot wall | wall-wrench-5.mp4 | 扳手5.MP4 | 0–16.5 s |
| Real-robot wall | wall-spray-1.mp4 | 喷雾瓶1.MP4 | 0–23 s |
| Real-robot wall | wall-spray-2.mp4 | 喷雾瓶2.MP4 | 0–29.4 s |
| Real-robot wall | wall-spray-3.mp4 | 喷雾瓶3.MP4 | 51.5–63 s |
| Real-robot wall | wall-spray-4.mp4 | 喷雾瓶4.MP4 | 1–20 s |
| Evaluation in simulation: phone 1 | sim-phone.mp4 | phone_02.mp4 | Full source |
| Evaluation in simulation: phone 2 | sim-phone-2.mp4 | phone_14.mp4 | Full source |
| Evaluation in simulation: marker 1 | sim-marker.mp4 | marker_001.mp4 | Full source |
| Evaluation in simulation: marker 2 | sim-marker-2.mp4 | marker_010.mp4 | Full source |
| Evaluation in simulation: scissors 1 | sim-scissors.mp4 | 1201_scissor_001.mp4 | Full source |
| Evaluation in simulation: scissors 2 | sim-scissors-2.mp4 | 1201_scissor_021.mp4 | Full source |
| Evaluation in simulation: spray bottle 1 | sim-spray.mp4 | rspray_002.mp4 | Full source |
| Evaluation in simulation: spray bottle 2 | sim-spray-2.mp4 | rspray_011.mp4 | Full source |
| Evaluation in simulation: pliers 1 | sim-pliers.mp4 | rpliers_001.mp4 | Full source |
| Evaluation in simulation: pliers 2 | sim-pliers-2.mp4 | rpliers_006.mp4 | Full source |
| Evaluation in simulation: wrench 1 | sim-wrench.mp4 | rwrench_001.mp4 | Full source |
| Evaluation in simulation: wrench 2 | sim-wrench-2.mp4 | rwrench_011.mp4 | Full source |
| Problem Formulation: initial grasp | grasp-initial.jpg | 马克笔2.MP4 | Frame at 3 s |
| Problem Formulation: functional grasp | grasp-functional.jpg | 马克笔2.MP4 | Frame at 26 s |

The individual real gallery and wall source clips are continuous, silent H.264 excerpts with no synthesized frames or internal temporal joins. The opening lead alone omits the stationary interval from 5.5 to 12.5 seconds: it joins the human placement and release to the subsequent uninterrupted robot reorientation from the same recording. No motion is reversed or synthesized; the source map is recorded in `opening-lead.json`. The wall composite repeats these excerpts at original speed; shorter tiles loop independently rather than freezing to match the longest tile. The lead is a 1280 × 720, 24 fps export with frequent keyframes for seeking. Its media time is controlled by native page scroll, including reverse scroll; it does not advance automatically. Following FLoRe's scroll structure, the lead uses 3 viewport heights of travel (approximately six video seconds per viewport), followed by 0.6 viewport heights of full-screen crossfade and one viewport height holding the fully revealed sixteen-video wall. The article then rises over the still-pinned wall. The lead never shrinks to a floating window. Phase lengths are shared CSS variables, and seeking targets frame centers with one outstanding seek at a time. No easing timer advances the lead or scrolls the page after scrolling stops. A brief decode-only initialization is used when a mobile browser cannot load the first frame of a paused video.

Media loads only when its part of the opening is visible or approaching. Opening the page directly at an article anchor does not download the lead or the combined wall video; returning to the opening attaches them when needed. If lead loading fails, the long scroll collapses to the wall without leaving the visitor beyond the content. Reduced motion also removes the long scroll and leaves the lead under native playback controls.

The wall combines sixteen distinct real recordings into one 1920 × 1080, 24 fps H.264 stream. All tiles share one playback clock and decoder, avoiding partial playback when browsers cannot start sixteen separate players. The composite lasts 706 frames (29.4167 seconds); each shorter source loops at original speed, without freeze padding, interpolation, reverse playback, or speed changes. A canvas rearranges the same decoded frame into 4 × 4 cells on landscape screens or 2 × 8 on portrait screens. Each cell uses a cover crop matching the previous layout. The canvas uses decoded-frame callbacks where available and pauses rendering with playback; native video is the fallback if canvas rendering is unavailable. The individual wall source exports are retained for reproducible composition and cached page versions. The opening requests only the combined wall stream; the lower gallery separately loads one selected HD recording when visible.

`video-wall.json` preserves the tile order, source files, Drive recording IDs, original intervals, and durations. `../scripts/build_video_wall.py` reproduces the video and first-frame poster. The lead is excluded from the wall. Spray-3 uses the final continuous motion excerpt following a long stationary interval, so it is not a full-trial presentation. No individual video is labeled as a scientific success. Natural pauses within recorded motions remain; synchronization does not alter the robot's motion. Reduced-motion visitors receive a normal lead player and wall posters with a manual play button. The control reflects actual playback or loading, and an autoplay rejection can be retried with one click. The wall pauses outside the visible area and in a background tab.

All posters are actual video frames. Wall posters use the first frames of their selected excerpts. No images are generated or annotated. The supplied real inventory has five tool categories and no scissors recording, while the quantitative evaluation covers six tools. The number of displayed examples does not determine the evaluation trial count or success rates.

All twelve simulation files are byte-for-byte copies of the supplied 720p H.264 originals, which already have faststart metadata. Both recordings for each tool retain their full duration, complete frame, and original playback speed. The introductory wording is a continuous clause from the manuscript abstract. The footage is identified as the final unified generalist, without inferring the simulator or marking individual clips as successes. The quantitative tables remain the source for success rates.

The title and authors follow the opening. The method overview and two task photographs are the static research illustrations. The task photographs are a matched 1020 × 680 crop of two frames from 马克笔2.MP4. The initial still precedes its selected wall interval; the functional-grasp still lies within it. No annotation or generated content is inserted into the images.

Research copy is quoted from the manuscript’s abstract, introduction, method headings, teaser caption, experimental results, and limitations. Formula markup, capitalization, and dash typography are normalized for HTML; the future code-release sentence is omitted. No new scientific slogans or conclusions are introduced.


## Problem formulation

The opening standalone success-rate strip is removed; the same measured values remain in the experimental results. The new task section uses `sections/teaser.tex` (task and demonstrated starting grasp), `sections/introduction.tex` (meaning of functional grasp), and `sections/problem.tex` (observations, action targets, object identity, and absence of reference/phase/goal inputs). Continuous clauses are presented with sentence-initial capitalization; symbols are rendered as HTML and manuscript-internal section cross-references are omitted. No arbitrary-start, unseen-object, autonomous-pickup, or actual-tool-use capability is added.


## Video navigation

Twelve final-generalist simulation recordings share a large viewing area, with six tool-name tabs and two numbered recording choices per tool. The tabs form a horizontal row, scroll horizontally on small screens, and support keyboard navigation. Unselected simulation videos pause and do not load until selected and visible. The real-world navigation link goes to the individual viewer near the bottom. The existing hardware-setup sentence moves from the results selector to this section. Five tool tabs provide 17 real recordings: Phone 4, Marker 2, Pliers 2, Wrench 5, and Spray bottle 4. This repeats the opening footage as an intentional detailed view, with one selected recording playing at a time and native playback, seeking, and fullscreen controls. `real-gallery.json` maps every take to its source, original interval, dimensions, and Drive ID. Nine matching HD exports are reused; eight additional 720p exports preserve the same source intervals and original speed. The supplied real inventory has no scissors video, so no scissors tab is added.

Problem Formulation uses the two requested task photographs. Their visible labels and captions use continuous manuscript phrases: “Demonstrated initial grasp,” “Functional grasp,” “A held tool,” and “A writing grip.” The initial photograph shows palm support, so it is not described as holding the marker like a stick. “Random grasp” is not used: the paper describes demonstrated initial grasps.

## Author affiliations

| Author | Affiliation number | Corresponding |
| --- | --- | --- |
| Sihang Li | 1 | |
| Jiashu Yu | 1 | |
| Yuhao Gao | 1 | |
| Shengtao Yao | 1 | |
| Yining Zheng | 2 | |
| Boyuan An | 1 | |
| Hongyi Chen | 3 | |
| Zeyu Jiang | 1 | |
| Jitendra Malik | 4 | |
| Haozhi Qi | 5 | Yes |
| Chen Feng | 1 | Yes |
| Jing Zhang | 1 | Yes |

1. New York University
2. Columbia University
3. CMU
4. University of California, Berkeley
5. University of Chicago

The affiliation mapping comes from the project owner's supplied author listing on 6 December 2026. The corresponding-author designation comes from the owner's accompanying instruction. At the owner's request, NYU and its Department of Computer Science are consolidated into one New York University entry, with all affiliation numbers updated accordingly.

## Resource availability

At the project owner's request, arXiv, Code, and Data are shown below the author information with a shared “Coming soon” status. These controls are disabled and have no destination URLs; the research paper, implementation, and dataset are not released by this change. The purple-and-yellow flame used by the favicon also appears before FIRE in the title block and navigation.

## Citation

The page ends with a copyable `@misc{li2026fire}` entry, using the manuscript title and the project owner's complete twelve-author order. The owner explicitly confirmed the citation year as 2026. The entry contains only title, authors, and year; it does not assert a publication venue, acceptance, or arXiv identifier. The copy button uses the browser clipboard and selects the citation for manual copying when clipboard access is unavailable.
