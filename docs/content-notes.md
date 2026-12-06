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
- The four supplied videos contain separate rollouts in a four-panel layout. Original dimensions, frame rate, timing, and visual content are preserved in these four full recordings.
- Unseen tools and substantially different initial grasps remain limitations. No publication venue or acceptance status is asserted.

The website is public-facing. The manuscript files and research implementation are intentionally excluded.

## Video placement

Each supplied source recording appears in one location only. The former hero excerpts and montage are unused assets retained for cached older versions of the website.

| Location | Source recording |
| --- | --- |
| Full-screen opening | tools-and-slender-objects.mp4 |
| Problem Formulation | flat-object-reorientation.mp4 |
| Real-world deployment: Pliers | pliers-reorientation.mp4 |
| Real-world deployment: Spray bottle | bottle-shaped-object.mp4 |

Portrait phones use tools-and-slender-objects-portrait.mp4 in the same opening player. This is a spatial rearrangement of the opening source’s four complete 640 × 360 panels, stacked top-left, top-right, bottom-left, bottom-right. It retains all 29 seconds, frame rate, and normal playback timing; no frames or events are added. Desktop and portrait versions are alternatives in one player, not repeated placements.

The title and authors appear after the first viewport. Only the method overview remains a static research figure; figure-specific teaser and setup captions are omitted when those figures are replaced by footage.

Research copy is quoted from the manuscript’s abstract, introduction, method headings, teaser caption, experimental results, and limitations. Formula markup, capitalization, and dash typography are normalized for HTML; the future code-release sentence is omitted. No new scientific slogans or conclusions are introduced.


## Problem formulation

The opening standalone success-rate strip is removed; the same measured values remain in the experimental results. The new task section uses `sections/teaser.tex` (task and demonstrated starting grasp), `sections/introduction.tex` (meaning of functional grasp), and `sections/problem.tex` (demonstration endpoint, final holding interval, observations, action targets, object identity, and absence of reference/phase/goal inputs). Continuous clauses are presented with sentence-initial capitalization; symbols are rendered as HTML and manuscript-internal section cross-references are omitted. No arbitrary-start, unseen-object, autonomous-pickup, or actual-tool-use capability is added.
