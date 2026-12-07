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
- The current page uses four single-camera real-robot videos, six simulation videos, and two frames from a separate real-robot marker recording supplied by the project owner. On 6 December 2026, the owner confirmed that the simulation recordings show the final FIRE generalist.
- Unseen tools and substantially different initial grasps remain limitations. No publication venue or acceptance status is asserted.

The website is public-facing. The manuscript files and research implementation are intentionally excluded.

## Video placement

Each original source recording appears in one location only. The old four-panel recordings and excerpts are no longer used on the current page; they remain available only for cached older pages. Their trajectories are not repeated alongside the new originals.

| Location | Website asset | Original source | Continuous source interval |
| --- | --- | --- | --- |
| Opening | real-marker.mp4 | 马克笔1.MP4 | 0–13 s |
| Opening | real-wrench.mp4 | 扳手3.MP4 | 0–13.2 s |
| Problem Formulation: initial grasp | grasp-initial.jpg | 马克笔2.MP4 | Frame at 3 s |
| Problem Formulation: functional grasp | grasp-functional.jpg | 马克笔2.MP4 | Frame at 26 s |
| Opening | real-pliers.mp4 | 钳子1.MP4 | 0–16.5 s |
| Opening | real-spray.mp4 | 喷雾瓶4.MP4 | 1–20 s |
| Evaluation in simulation | sim-phone.mp4 | phone_02.mp4 | Full source |
| Evaluation in simulation | sim-marker.mp4 | marker_001.mp4 | Full source |
| Evaluation in simulation | sim-scissors.mp4 | 1201_scissor_001.mp4 | Full source |
| Evaluation in simulation | sim-spray.mp4 | rspray_002.mp4 | Full source |
| Evaluation in simulation | sim-pliers.mp4 | rpliers_001.mp4 | Full source |
| Evaluation in simulation | sim-wrench.mp4 | rwrench_001.mp4 | Full source |

Real clips are silent H.264 exports at the original playback speed, with no reversed or synthesized frames. The opening retains the full 16:9 source files and uses verified safe framing for the hand and object. It starts with the marker recording and expands once to all four recordings after 3.5 seconds of actual playback, using a 2×2 layout on wide screens and four full-width rows on tall portrait screens. Frames use contain outside the verified 4:5–16:9 wide-layout range. Reduced-motion visitors see the four recordings paused, without a layout animation. The same videos are not repeated later on the page. All other players also preserve the complete source frame. Posters are actual first frames.

Simulation files are byte-for-byte copies of the supplied 720p H.264 originals, which already have faststart metadata. The introductory wording is a continuous clause from the manuscript abstract. The footage is identified as the final unified generalist, without inferring the simulator or marking individual clips as successes. The quantitative tables remain the source for success rates.

The title and authors appear after the first viewport. The method overview and the two task photographs are the static research illustrations. The task photographs are a matched 1020 × 680 crop of two real frames from one continuous rollout; no annotation or generated content is inserted into the images.

Research copy is quoted from the manuscript’s abstract, introduction, method headings, teaser caption, experimental results, and limitations. Formula markup, capitalization, and dash typography are normalized for HTML; the future code-release sentence is omitted. No new scientific slogans or conclusions are introduced.


## Problem formulation

The opening standalone success-rate strip is removed; the same measured values remain in the experimental results. The new task section uses `sections/teaser.tex` (task and demonstrated starting grasp), `sections/introduction.tex` (meaning of functional grasp), and `sections/problem.tex` (observations, action targets, object identity, and absence of reference/phase/goal inputs). Continuous clauses are presented with sentence-initial capitalization; symbols are rendered as HTML and manuscript-internal section cross-references are omitted. No arbitrary-start, unseen-object, autonomous-pickup, or actual-tool-use capability is added.


## Video navigation

Six final-generalist simulation recordings share a large viewing area, with tool-name tabs. Each source is embedded once, and hidden videos remain paused and unloaded until selected. The earlier phone video and seek controls have been replaced by the two requested task photographs. The visible image labels and captions use continuous manuscript phrases: “Demonstrated initial grasp,” “Functional grasp,” “A held tool,” and “A writing grip.” The initial photograph shows palm support, so it is not described as holding the marker like a stick. “Random grasp” is not used: the paper describes demonstrated initial grasps.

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
