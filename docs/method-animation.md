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
- Methodology: privileged residual teacher and multi-specialist DAgger captions.
- Abstract: real-world animation caption.
- Introduction, TSG paragraph: specialist animation caption.
- Methodology, Robustness refinement: PPO animation caption.
- Generalist notation includes the object code, as in the methodology equations;
  the original overview figure uses an abbreviated notation without that input.

The five PNG assets in `assets/images/pipeline/` are embedded images extracted
from the existing, author-provided overview figure, preserving its image masks.
They introduce no new research media. Original PDF image objects: human 19,
mocap 20, references 18, objects 17, real 15.

The moving packets illustrate action labels, never policy parameters.
The reference curve stays static. Orange pulses mark perturbed episode starts;
no recovery rollout or measured trajectory is synthesized. Every illustrated
specialist is highlighted for its own PPO refinement and retains a PPO marker
before generalist distillation starts.

Generalist DAgger follows the original overview's forward specialist-to-generalist
arrow. It shows one reference specialist providing action labels at a time,
then highlights the generalist update. The manuscript describes how DAgger
samples and labels the generalist's observations; this is not drawn as an extra
"visited states" module or a reverse architectural connection. The shared arrow
exits the entire Stage 2 group after PPO, rather than individual imitation boxes.
During distillation, a separate source style distinguishes the selected fixed
specialist from the generalist being updated. All refined specialists receive
equal source emphasis in the paused, completed, and reduced-motion overview;
the shared forward route is retained and dimmed during deployment. The
"one specialist per reference" caption remains visible after its initial reveal.
The reference-progress axis stays inside the PPO example, separate from actor
input annotations. The deployment panel also restores the original figure's
downward arrow from diverse objects and initial grasps to the real-robot result.
Teacher annotations distinguish privileged state/reference/clock inputs from
the specialists' deployable observations and the generalist's additional object
code. These labels and the generalist caption use the main Methodology text.
Specialist stacks represent references, not object-specific policies. The
animation does not add a generalist PPO phase or connect human motion capture
to deployment.

## Interaction

The six beats cover retargeting, residual teacher, specialist imitation,
specialist PPO refinement, multi-specialist distillation, and deployment.
The diagram builds progressively: future stages remain hidden, arrows draw
from source to destination. Imitation policies appear as their action-label
packets arrive; the generalist is present before its distillation begins. DAgger and PPO are revealed separately. The final full
diagram holds before the next cycle. Select a beat or use Next to see its
complete representative state while paused. Play restarts that selected beat;
Restart replays the entire sequence. Animation stops outside the viewport or in a hidden tab.
Playback defaults to 1.5×, with a compact selector for 1×, 1.5×, and 2×.
Changing the speed preserves the current stage, progress, and play/pause state;
the shared clock speeds up the full diagram consistently.
Reduced-motion preferences show the complete static pipeline without automatic
playback. On narrow screens the
diagram remains readable in a horizontal viewport centered on the current beat;
keyboard inspection or a deliberate horizontal drag pauses the tour. Ordinary
clicks and vertical page scrolling do not silently pause it. All animation,
including fades and path drawing, uses one clock so Pause freezes the exact
frame.

Interaction inspiration: the fixed SVG architecture diagram with moving tokens,
stage highlighting, captions, and playback controls on
[RoboTTT](https://research.nvidia.com/labs/gear/robottt/). No RoboTTT source code,
research content, or graphical assets are included.
