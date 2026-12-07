/* Independently drawn SVG. Scientific labels and images come from FIRE's paper.
 * Each clock tick shows training/data flow, never a measured rollout trajectory. */
(() => {
  'use strict';
  const root = document.querySelector('#method');
  const animation = root?.querySelector('.method-animation');
  if (!animation) return;
  const viewport = animation.querySelector('.pipeline-viewport');
  const svg = animation.querySelector('.pipeline-svg');
  const NS = 'http://www.w3.org/2000/svg';
  const imageBase = 'assets/images/pipeline/';
  svg.innerHTML = `
    <title id="pipeline-title">FIRE: Teacher–Specialist–Generalist Pipeline</title>
    <desc id="pipeline-description">Human Demonstration. Kinematic Retargeting. Stage 1: Residual Teacher. Stage 2: Reference-wise Specialist: Imitate the teacher (DAgger), Refine by RL (PPO). Stage 3: Generalist. Zero-shot Sim-to-real.</desc>
    <defs><marker id="pi-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" fill="#aa9bb9"/></marker></defs>
    <g class="pi-block" data-block="0">
      <text class="pi-stage" x="104" y="23" text-anchor="middle">HUMAN DEMONSTRATION</text>
      <text class="pi-title" x="104" y="49" text-anchor="middle">MoCap + data glove</text>
      <rect class="pi-frame" x="4" y="70" width="200" height="333" rx="13"/>
      <image href="${imageBase}human.png" x="19" y="94" width="116" height="100"/>
      <image href="${imageBase}mocap.png" x="133" y="99" width="59" height="57"/>
      <text class="pi-small" x="104" y="219" text-anchor="middle">hand &amp; object poses</text>
      <path id="pi-retarget" class="pi-route" d="M104 227 V250" marker-end="url(#pi-arrow)"/>
      <rect class="pi-box pi-soft" x="16" y="258" width="176" height="38" rx="7"/>
      <text class="pi-label" x="104" y="282" text-anchor="middle">Kinematic Retargeting</text>
      <path id="pi-reference-in" class="pi-route" d="M104 297 V319" marker-end="url(#pi-arrow)"/>
      <image href="${imageBase}references.png" x="16" y="326" width="176" height="59"/>
      <text class="pi-small" x="104" y="431" text-anchor="middle">reference motion</text>
    </g>
    <g class="pi-block" data-block="1">
      <text class="pi-stage" x="327" y="23" text-anchor="middle">STAGE 1</text>
      <text class="pi-title" x="327" y="49" text-anchor="middle">Residual Teacher</text>
      <rect class="pi-frame" x="232" y="70" width="190" height="333" rx="13"/>
      <text class="pi-label" x="327" y="106" text-anchor="middle"><tspan x="327">Single Teacher</tspan><tspan x="327" dy="22">for All Objects</tspan></text>
      <g class="pi-policy" data-policy="teacher"><rect class="pi-box" x="250" y="186" width="86" height="86" rx="12"/><text class="pi-math" x="293" y="239" text-anchor="middle">π<tspan font-size="19" dy="7">T</tspan></text></g>
      <text class="pi-small" x="370" y="174" text-anchor="middle"><tspan x="370">residual</tspan><tspan x="370" dy="18">action</tspan></text>
      <path id="pi-residual" class="pi-route" d="M336 229 H374" marker-end="url(#pi-arrow)"/>
      <path id="pi-teacher-in" class="pi-route" d="M204 354 H293 V273" marker-end="url(#pi-arrow)"/>
      <path id="pi-add-reference" class="pi-route" d="M293 354 H391 V246" marker-end="url(#pi-arrow)"/>
      <circle class="pi-box" cx="391" cy="229" r="16"/><path d="M383 229 H399 M391 221 V237" stroke="#7953a5" stroke-width="1.8"/>
    </g>
    <g class="pi-block" data-block="2 3">
      <text class="pi-stage" x="632" y="23" text-anchor="middle">STAGE 2</text>
      <text class="pi-title" x="632" y="49" text-anchor="middle">Reference-wise Specialist</text>
      <rect class="pi-frame" x="458" y="70" width="348" height="333" rx="13"/>
      <rect class="pi-focus-line" data-focus="2" x="470" y="85" width="324" height="28" rx="5"/>
      <text class="pi-label" x="480" y="105"><tspan font-weight="600">1  Imitate the teacher</tspan> (DAgger)</text>
      <path id="pi-teacher-out" class="pi-route" d="M408 229 H443 V132 H519" marker-end="url(#pi-arrow)"/>
      <path id="pi-fan" class="pi-route" d="M473 132 H731 M525 132 V153 M628 132 V153 M731 132 V153"/>
      ${[0, 1, 2].map((i) => `<g class="pi-policy" data-policy="specialist-${i}">
        <rect class="pi-box" x="${490 + i * 103}" y="150" width="76" height="51" rx="7"/>
        <rect class="pi-box" x="${485 + i * 103}" y="156" width="76" height="51" rx="7"/>
        <text class="pi-math" x="${523 + i * 103}" y="190" text-anchor="middle" style="font-size:25px">E<tspan font-size="15" dy="5">k</tspan><tspan dy="-5">(o)</tspan></text></g>`).join('')}
      <text class="pi-small" x="632" y="229" text-anchor="middle">one specialist per reference</text>
      <path id="pi-refine" class="pi-route" d="M480 231 V255" marker-end="url(#pi-arrow)"/>
      <rect class="pi-focus-line" data-focus="3" x="470" y="261" width="324" height="28" rx="5"/>
      <text class="pi-label" x="480" y="281"><tspan font-weight="600">2  Refine by RL</tspan> (PPO)</text>
      <rect fill="#fbf5ed" x="574" y="305" width="111" height="69" rx="7"/>
      <path id="pi-motion" class="pi-reference" d="M487 352 C535 352 545 309 589 323 S649 373 696 338 S740 322 775 315"/>
      <path id="pi-motion-progress" class="pi-reference-progress" d="M487 352 C535 352 545 309 589 323 S649 373 696 338 S740 322 775 315"/>
      <path stroke="#c88736" stroke-width="1.4" stroke-dasharray="3 3" fill="none" d="M583 352 L594 326 M647 317 L660 345 M675 367 L690 342"/>
      <circle class="pi-perturb" cx="583" cy="352" r="4"/><circle class="pi-perturb" cx="647" cy="317" r="4"/><circle class="pi-perturb" cx="675" cy="367" r="4"/>
      <circle fill="#7953a5" cx="487" cy="352" r="5"/><circle class="pi-goal" cx="775" cy="315" r="5"/>
      <text class="pi-small" x="480" y="314">Initial Grasp</text><text class="pi-small" x="792" y="303" text-anchor="end" style="fill:#41835b">Functional Grasp</text>
      <text class="pi-small" x="632" y="391" text-anchor="middle">Perturbed Grasp</text>
      <text class="pi-small" x="632" y="431" text-anchor="middle">reference motion progress</text>
    </g>
    <g class="pi-block" data-block="4">
      <text class="pi-stage" x="920" y="23" text-anchor="middle">STAGE 3</text>
      <text class="pi-title" x="920" y="49" text-anchor="middle">Generalist</text>
      <rect class="pi-frame" x="838" y="70" width="164" height="333" rx="13"/>
      <text class="pi-label" x="920" y="110" text-anchor="middle">one policy</text>
      <text class="pi-small" x="920" y="136" text-anchor="middle"><tspan x="920">For all objects</tspan><tspan x="920" dy="19">&amp; different grasps</tspan></text>
      <g class="pi-policy" data-policy="generalist"><rect class="pi-box" x="855" y="186" width="130" height="86" rx="12"/>
      <text class="pi-math" x="920" y="238" text-anchor="middle" style="font-size:27px">π<tspan font-size="16" dy="6">θ</tspan><tspan dy="-6">(o, c)</tspan></text></g>
      <path id="pi-distill" class="pi-route" d="M806 229 H853" marker-end="url(#pi-arrow)"/>
      <text class="pi-small" x="824" y="181" text-anchor="middle" transform="rotate(-90 824 181)">distill</text>
      <text class="pi-small" x="920" y="330" text-anchor="middle">reference-free</text>
    </g>
    <g class="pi-block" data-block="5">
      <text class="pi-stage" x="1120" y="23" text-anchor="middle">ZERO-SHOT</text>
      <text class="pi-title" x="1120" y="49" text-anchor="middle">Sim-to-real</text>
      <rect class="pi-frame" x="1040" y="70" width="156" height="333" rx="13"/>
      <image href="${imageBase}objects.png" x="1060" y="91" width="116" height="87"/>
      <text class="pi-small" x="1118" y="196" text-anchor="middle"><tspan x="1118">Diverse Objects</tspan><tspan x="1118" dy="18">&amp; Initial Grasps</tspan></text>
      <path id="pi-deploy" class="pi-route" d="M985 229 H1022 V271 H1049" marker-end="url(#pi-arrow)"/>
      <image class="pi-output" href="${imageBase}real.png" x="1050" y="230" width="136" height="120"/>
      <text class="pi-label" x="1118" y="376" text-anchor="middle" style="fill:#41835b">Functional Grasp</text>
    </g>
    <g id="pi-particles" aria-hidden="true"></g>`;

  const chapters = [...animation.querySelectorAll('[data-chapter]')];
  const captions = [...animation.querySelectorAll('.pipeline-caption p')];
  const play = animation.querySelector('.pipeline-play');
  const timeline = animation.querySelector('.pipeline-timeline span');
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const blocks = [...svg.querySelectorAll('[data-block]')];
  const policies = [...svg.querySelectorAll('[data-policy]')];
  const routes = [...svg.querySelectorAll('.pi-route')];
  const progress = svg.querySelector('#pi-motion-progress');
  const particles = svg.querySelector('#pi-particles');
  const pathCache = new Map();
  const pathData = (id) => {
    if (!pathCache.has(id)) {
      const path = svg.querySelector(`#${id}`);
      pathCache.set(id, {path, length: path.getTotalLength()});
    }
    return pathCache.get(id);
  };
  const dots = Array.from({length: 6}, () => {
    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('r', '4.5'); dot.setAttribute('class', 'pi-token');
    particles.append(dot); return dot;
  });
  const halo = document.createElementNS(NS, 'circle');
  halo.setAttribute('class', 'pi-halo'); particles.append(halo);
  const durations = [4300, 4600, 4600, 5500, 4600, 4200];
  const motionLength = pathData('pi-motion').length;
  const centers = [104, 327, 632, 632, 920, 1118];
  const stageRoutes = [
    ['pi-retarget', 'pi-reference-in'],
    ['pi-teacher-in', 'pi-add-reference', 'pi-residual', 'pi-teacher-out'],
    ['pi-teacher-out', 'pi-fan'],
    ['pi-refine'], ['pi-distill'], ['pi-deploy']
  ];
  let stage = 0, elapsed = 0, previous = 0, frame = 0, visible = false;
  let playing = !motionQuery.matches;
  let lastSpecialist = -1;

  function positionDot(dot, id, fraction) {
    const {path, length} = pathData(id);
    const point = path.getPointAtLength(Math.max(0, Math.min(1, fraction)) * length);
    dot.setAttribute('cx', point.x); dot.setAttribute('cy', point.y);
    dot.style.visibility = 'visible';
  }
  function centerStage(smooth) {
    if (viewport.scrollWidth <= viewport.clientWidth + 1) return;
    const x = centers[stage] * svg.getBoundingClientRect().width / 1200;
    viewport.scrollTo({left: x - viewport.clientWidth / 2, behavior: smooth && !motionQuery.matches ? 'smooth' : 'instant'});
  }
  function selectStage(index, recenter = true) {
    stage = index; elapsed = 0; lastSpecialist = -1;
    animation.dataset.stage = String(stage);
    chapters.forEach((button, i) => button.setAttribute('aria-pressed', String(i === stage)));
    captions.forEach((caption, i) => { caption.hidden = i !== stage; });
    blocks.forEach((block) => block.classList.toggle('is-active', block.dataset.block.split(' ').includes(String(stage))));
    routes.forEach((route) => route.classList.toggle('is-active', stageRoutes[stage].includes(route.id)));
    policies.forEach((node) => node.classList.toggle('is-active', (stage === 1 && node.dataset.policy === 'teacher') || (stage >= 4 && node.dataset.policy === 'generalist')));
    svg.querySelectorAll('[data-focus]').forEach((row) => row.classList.toggle('is-active', Number(row.dataset.focus) === stage));
    svg.querySelector('.pi-output').classList.toggle('is-active', stage === 5);
    if (recenter) centerStage(playing);
    draw(motionQuery.matches ? .55 : 0);
  }
  function draw(fraction) {
    dots.forEach((dot) => { dot.style.visibility = 'hidden'; });
    halo.style.visibility = 'hidden';
    const cycle = (fraction * 2) % 1;
    if (stage === 0) {
      positionDot(dots[0], 'pi-retarget', cycle);
      positionDot(dots[1], 'pi-reference-in', (cycle + .5) % 1);
    } else if (stage === 1) {
      ['pi-teacher-in', 'pi-add-reference', 'pi-residual', 'pi-teacher-out'].forEach((id, i) => positionDot(dots[i], id, (cycle + i * .19) % 1));
    } else if (stage === 2) {
      positionDot(dots[0], 'pi-teacher-out', cycle);
      // Independent branches label per-reference policies; they are not a chain.
      [525, 628, 731].forEach((x, i) => {
        const t = (cycle + i / 3) % 1;
        const distance = (x - 473) + 22, travel = distance * t;
        dots[i + 1].setAttribute('cx', Math.min(x, 473 + travel));
        dots[i + 1].setAttribute('cy', 132 + Math.max(0, travel - (x - 473)));
        dots[i + 1].style.visibility = 'visible';
      });
    } else if (stage === 3) {
      positionDot(dots[0], 'pi-motion', fraction);
      const perturbations = [[583, 352], [647, 317], [675, 367]];
      const [x, y] = perturbations[Math.min(2, Math.floor(fraction * 3))];
      halo.setAttribute('cx', x); halo.setAttribute('cy', y);
      halo.setAttribute('r', 7 + (fraction * 3 % 1) * 8);
      halo.setAttribute('opacity', 1 - (fraction * 3 % 1) * .65);
      halo.style.visibility = 'visible';
    } else if (stage === 4) {
      positionDot(dots[0], 'pi-distill', (fraction * 3) % 1);
    } else {
      positionDot(dots[0], 'pi-deploy', cycle);
    }
    const specialist = stage === 2 || stage === 4 ? Math.min(2, Math.floor(fraction * 3)) : stage === 3 ? 0 : -1;
    if (specialist !== lastSpecialist) {
      policies.filter((p) => p.dataset.policy.startsWith('specialist')).forEach((p, i) => p.classList.toggle('is-active', i === specialist));
      lastSpecialist = specialist;
    }
    progress.style.strokeDasharray = String(motionLength);
    progress.style.strokeDashoffset = String(motionLength * (stage === 3 ? 1 - fraction : 1));
    timeline.style.transform = `scaleX(${(stage + fraction) / durations.length})`;
  }
  function sync() {
    const running = playing && visible && !document.hidden;
    play.classList.toggle('is-playing', playing);
    play.setAttribute('aria-label', playing ? 'Pause animation' : 'Play animation');
    play.title = playing ? 'Pause' : 'Play';
    animation.dataset.playing = String(playing);
    if (running && !frame) { previous = 0; frame = requestAnimationFrame(tick); }
    if (!running && frame) { cancelAnimationFrame(frame); frame = 0; previous = 0; }
  }
  function tick(now) {
    frame = 0;
    if (!playing || !visible || document.hidden) return;
    if (previous) elapsed += Math.min(now - previous, 100);
    previous = now;
    if (elapsed >= durations[stage]) selectStage((stage + 1) % durations.length);
    draw(elapsed / durations[stage]);
    frame = requestAnimationFrame(tick);
  }
  play.addEventListener('click', () => { playing = !playing; sync(); });
  animation.querySelector('.pipeline-next').addEventListener('click', () => {
    playing = false; selectStage((stage + 1) % durations.length); sync();
  });
  animation.querySelector('.pipeline-restart').addEventListener('click', () => {
    selectStage(0); sync();
  });
  chapters.forEach((button, index) => button.addEventListener('click', () => {
    playing = false; selectStage(index); sync();
  }));
  // A deliberate touch/drag pauses the auto-tour so the viewer can inspect the figure.
  viewport.addEventListener('pointerdown', () => { playing = false; sync(); });
  viewport.addEventListener('focus', () => { playing = false; sync(); });
  document.addEventListener('visibilitychange', sync);
  motionQuery.addEventListener('change', () => {
    playing = false; selectStage(stage); sync();
  });
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .12;
    sync();
  }, {threshold: .12}).observe(viewport);
  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => centerStage(false));
  }, {passive: true});
  animation.hidden = false;
  root.classList.add('is-animated');
  selectStage(0, false);
  sync();
})();
