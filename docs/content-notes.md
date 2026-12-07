# Content notes

The page was checked against the project manuscript on 6 December 2026. The author order and five affiliation entries are supplied by the project owner. The last four authors—Jitendra Malik, Haozhi Qi, Chen Feng, and Jing Zhang—are corresponding authors, marked by an outlined envelope as requested. No email addresses or equal-contribution designations are inferred.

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
- The current page uses 21 distinct video recordings: four single-camera real-robot videos in the opening, twelve simulation videos (two per tool), and five additional real-robot videos in the deployment section. The two task photographs come from the same marker source used by the deployment player. On 6 December 2026, the owner confirmed that the simulation recordings show the final FIRE generalist.
- Unseen tools and substantially different initial grasps remain limitations. No publication venue or acceptance status is asserted.

The website is public-facing. The manuscript files and research implementation are intentionally excluded.

## Video placement

Each of the 21 original source recordings is embedded as a video once. The five deployment sources differ from the four opening sources. The marker deployment source also supplies the two task photographs; these stills do not represent additional rollouts. The old four-panel recordings and excerpts are no longer used on the current page; they remain available only for cached older pages. Their trajectories are not repeated alongside the current videos.

| Location | Website asset | Original source | Continuous source interval |
| --- | --- | --- | --- |
| Opening | real-marker.mp4 | 马克笔1.MP4 | 0–13 s |
| Opening | real-wrench.mp4 | 扳手3.MP4 | 0–13.2 s |
| Opening | real-pliers.mp4 | 钳子1.MP4 | 0–16.5 s |
| Opening | real-spray.mp4 | 喷雾瓶4.MP4 | 1–20 s |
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
| Real-world deployment: phone | real-phone.mp4 | 手机1.MP4 | 0–14.4 s |
| Real-world deployment: marker | deploy-marker.mp4 | 马克笔2.MP4 | 10.5–27.5 s |
| Real-world deployment: spray bottle | deploy-spray.mp4 | 喷雾瓶1.MP4 | 0–23 s |
| Real-world deployment: pliers | deploy-pliers.mp4 | 钳子2.MP4 | 0–13.5 s |
| Real-world deployment: wrench | deploy-wrench.mp4 | 扳手1.MP4 | 11.5–26.4 s |
| Problem Formulation: initial grasp | grasp-initial.jpg | 马克笔2.MP4 | Frame at 3 s |
| Problem Formulation: functional grasp | grasp-functional.jpg | 马克笔2.MP4 | Frame at 26 s |

Real clips are silent H.264 exports at the original playback speed, with continuous trims and no reversed or synthesized frames. The opening retains the full 16:9 source frame and uses verified safe framing for the hand and object. It starts with the marker recording and expands once to all four recordings after 3.5 seconds of actual playback, using a 2×2 layout on wide screens and four full-width rows on tall portrait screens. Frames use contain outside the verified 4:5–16:9 wide-layout range. Reduced-motion visitors see the four recordings paused, without a layout animation. The same opening videos are not repeated later on the page. All other players also preserve the complete source frame. Deployment videos are 1280 × 720 exports; the phone video reuses its existing website asset without another encode.

All posters come from actual video frames. Simulation posters are the first source frames. The new deployment posters use source times of 10.8 s for marker, 0.3 s for spray bottle and pliers, and 11.8 s for wrench; these frames lie within their selected intervals. No images are generated or annotated. The supplied real-robot inventory has no scissors recording, so the deployment viewer has five tool categories even though the reported evaluation covers six. The number of displayed examples does not determine the evaluation trial count or success rates.

All twelve simulation files are byte-for-byte copies of the supplied 720p H.264 originals, which already have faststart metadata. Both recordings for each tool retain their full duration, complete frame, and original playback speed. The introductory wording is a continuous clause from the manuscript abstract. The footage is identified as the final unified generalist, without inferring the simulator or marking individual clips as successes. The quantitative tables remain the source for success rates.

The title and authors appear after the first viewport. The method overview and the two task photographs are the static research illustrations. The task photographs are a matched 1020 × 680 crop of two real frames from one continuous rollout, 马克笔2.MP4, which also supplies deploy-marker.mp4. The initial still is taken before the deployment video's selected interval; the functional-grasp still lies within it. No annotation or generated content is inserted into the images.

Research copy is quoted from the manuscript’s abstract, introduction, method headings, teaser caption, experimental results, and limitations. Formula markup, capitalization, and dash typography are normalized for HTML; the future code-release sentence is omitted. No new scientific slogans or conclusions are introduced.


## Problem formulation

The opening standalone success-rate strip is removed; the same measured values remain in the experimental results. The new task section uses `sections/teaser.tex` (task and demonstrated starting grasp), `sections/introduction.tex` (meaning of functional grasp), and `sections/problem.tex` (observations, action targets, object identity, and absence of reference/phase/goal inputs). Continuous clauses are presented with sentence-initial capitalization; symbols are rendered as HTML and manuscript-internal section cross-references are omitted. No arbitrary-start, unseen-object, autonomous-pickup, or actual-tool-use capability is added.


## Video navigation

Twelve final-generalist simulation recordings share a large viewing area, with six tool-name tabs and two numbered recording choices per tool. Real-world deployment uses a separate large viewing area with five tool-name tabs. The tool tabs form a horizontal row above each video, with horizontal scrolling on small screens; both tool and recording choices support keyboard navigation. Each video source is embedded once. Unselected videos pause and do not load until selected and visible; previously loaded sources are retained.

Problem Formulation uses the two requested task photographs rather than a video with seek controls. The phone recording now appears once in the deployment viewer. The visible image labels and captions use continuous manuscript phrases: “Demonstrated initial grasp,” “Functional grasp,” “A held tool,” and “A writing grip.” The initial photograph shows palm support, so it is not described as holding the marker like a stick. “Random grasp” is not used: the paper describes demonstrated initial grasps.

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
| Jitendra Malik | 4 | Yes |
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
