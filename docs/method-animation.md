# Method animation

The interactive SVG is an independent, dependency-free implementation in
`assets/js/method.js`, styled by `assets/css/method.css`. It replaces the static
method figure only after successful initialization. The original figure and
three explanatory paragraphs remain the no-JavaScript fallback; the expand
control still opens the original figure.

## Scientific sources

All diagram labels and scientific captions come from the FIRE manuscript:

- Overview figure: Human Demonstration, Kinematic Retargeting, residual teacher,
  reference-wise specialists, DAgger then PPO, generalist, zero-shot sim-to-real.
- Methodology, Human Demonstration and Retargeting: first animation caption.
- Abstract: residual-teacher, generalist, and real-world animation captions.
- Introduction, TSG paragraph: specialist animation caption.
- Methodology, Robustness refinement: PPO animation caption.
- Generalist notation includes the object code, as in the methodology equations;
  the original overview figure uses an abbreviated notation without that input.

The five PNG assets in `assets/images/pipeline/` are embedded images extracted
from the existing, author-provided overview figure, preserving its image masks.
They introduce no new research media. Original PDF image objects: human 19,
mocap 20, references 18, objects 17, real 15.

The moving dots illustrate flow and reference-motion progress. They are not
experimental measurements, recovery rollouts, or network-parameter transfers.
Specialist stacks represent references, not object-specific policies. The
animation does not add a generalist PPO phase or connect human motion capture
to deployment.

## Interaction

The six beats cover retargeting, residual teacher, specialist imitation,
specialist PPO refinement, multi-specialist distillation, and deployment.
Select a beat or use Next to inspect it while paused. Play/Pause and Restart
control the timeline. Animation stops outside the viewport or in a hidden tab.
Reduced-motion preferences disable automatic playback. On narrow screens the
diagram remains readable in a horizontal viewport centered on the current beat;
focusing or touching that viewport pauses the tour for manual inspection.

Interaction inspiration: the fixed SVG architecture diagram with moving tokens,
stage highlighting, captions, and playback controls on
[RoboTTT](https://research.nvidia.com/labs/gear/robottt/). No RoboTTT source code,
research content, or graphical assets are included.
