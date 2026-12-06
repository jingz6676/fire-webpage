# Content notes

The page was checked against the project manuscript on 6 December 2026. The author order is supplied by the project owner. Institutional affiliations and contribution symbols are not inferred.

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
- The current page uses five single-camera real-robot recordings and six simulation recordings supplied by the project owner. On 6 December 2026, the owner confirmed that the simulation recordings show the final FIRE generalist.
- Unseen tools and substantially different initial grasps remain limitations. No publication venue or acceptance status is asserted.

The website is public-facing. The manuscript files and research implementation are intentionally excluded.

## Video placement

Each original source recording appears in one location only. The old four-panel recordings and excerpts are no longer used on the current page; they remain available only for cached older pages. Their trajectories are not repeated alongside the new originals.

| Location | Website asset | Original source | Continuous source interval |
| --- | --- | --- | --- |
| Opening | real-marker.mp4 | 马克笔1.MP4 | 0–13 s |
| Opening | real-wrench.mp4 | 扳手3.MP4 | 0–13.2 s |
| Problem Formulation | real-phone.mp4 | 手机1.MP4 | 0–14.4 s |
| Real-world deployment | real-pliers.mp4 | 钳子1.MP4 | 0–16.5 s |
| Real-world deployment | real-spray.mp4 | 喷雾瓶4.MP4 | 1–20 s |
| Evaluation in simulation | sim-phone.mp4 | phone_02.mp4 | Full source |
| Evaluation in simulation | sim-marker.mp4 | marker_001.mp4 | Full source |
| Evaluation in simulation | sim-scissors.mp4 | 1201_scissor_001.mp4 | Full source |
| Evaluation in simulation | sim-spray.mp4 | rspray_002.mp4 | Full source |
| Evaluation in simulation | sim-pliers.mp4 | rpliers_001.mp4 | Full source |
| Evaluation in simulation | sim-wrench.mp4 | rwrench_001.mp4 | Full source |

Real clips are silent H.264 exports at the original playback speed, with no reversed or synthesized frames. The opening sources retain their full 16:9 frame in the files. Responsive presentation crops background at the sides while keeping the hand and object visible; aspect ratios that cannot safely fill the viewport use letterboxing. The two opening players appear side by side on wide screens and stacked on portrait screens. All other players preserve the complete 16:9 source frame. Posters are actual first frames.

Simulation files are byte-for-byte copies of the supplied 720p H.264 originals, which already have faststart metadata. The introductory wording is a continuous clause from the manuscript abstract. The footage is identified as the final unified generalist, without inferring the simulator or marking individual clips as successes. The quantitative tables remain the source for success rates.

The title and authors appear after the first viewport. Only the method overview remains a static research figure; figure-specific teaser and setup captions are omitted when those figures are replaced by footage.

Research copy is quoted from the manuscript’s abstract, introduction, method headings, teaser caption, experimental results, and limitations. Formula markup, capitalization, and dash typography are normalized for HTML; the future code-release sentence is omitted. No new scientific slogans or conclusions are introduced.


## Problem formulation

The opening standalone success-rate strip is removed; the same measured values remain in the experimental results. The new task section uses `sections/teaser.tex` (task and demonstrated starting grasp), `sections/introduction.tex` (meaning of functional grasp), and `sections/problem.tex` (demonstration endpoint, final holding interval, observations, action targets, object identity, and absence of reference/phase/goal inputs). Continuous clauses are presented with sentence-initial capitalization; symbols are rendered as HTML and manuscript-internal section cross-references are omitted. No arbitrary-start, unseen-object, autonomous-pickup, or actual-tool-use capability is added.


## Video navigation

Six final-generalist simulation recordings share a large viewing area, with tool-name tabs. Each source is embedded once, and hidden videos remain paused and unloaded until selected. The phone task example includes seek-and-pause controls at 0 seconds and 11 seconds, labeled with the manuscript phrases “Demonstrated initial grasp” and “Functional grasp.” These inspect poses within one continuous recording; they do not assert a numerical success judgment. The controls are inspired by DexMimic Anything's video navigation and stage controls, independently implemented for FIRE.
