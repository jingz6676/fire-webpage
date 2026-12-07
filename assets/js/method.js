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
    <desc id="pipeline-description">Human Demonstration. Kinematic Retargeting. Stage 1: Residual Teacher. Stage 2: Reference-wise Specialist: Imitate the teacher (DAgger), Refine by RL (PPO). Stage 3: multi-specialist distillation with DAgger: the generalist acts, and the running demonstration’s specialist labels its states. Zero-shot Sim-to-real.</desc>
    <defs><marker id="pi-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" fill="#aa9bb9"/></marker><marker id="pi-observation-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" fill="#367f91"/></marker></defs>
    <g class="pi-block" data-block="0">
      <text class="pi-stage" x="104" y="23" text-anchor="middle">HUMAN DEMONSTRATION</text>
      <text class="pi-title" x="104" y="49" text-anchor="middle">MoCap + data glove</text>
      <rect class="pi-frame" x="4" y="70" width="200" height="333" rx="13"/>
      <g data-reveal="0" data-enter="0" data-lift="8"><image href="${imageBase}human.png" x="19" y="94" width="116" height="100"/>
      <image href="${imageBase}mocap.png" x="133" y="99" width="59" height="57"/>
      <text class="pi-small" x="104" y="219" text-anchor="middle">hand &amp; object poses</text></g>
      <path data-reveal="0" data-enter=".08" id="pi-retarget" class="pi-route" d="M104 227 V250" marker-end="url(#pi-arrow)"/>
      <g data-reveal="0" data-enter=".3" data-lift="8"><rect class="pi-box pi-soft" x="16" y="258" width="176" height="38" rx="7"/>
      <text class="pi-label" x="104" y="282" text-anchor="middle">Kinematic Retargeting</text></g>
      <path data-reveal="0" data-enter=".42" id="pi-reference-in" class="pi-route" d="M104 297 V319" marker-end="url(#pi-arrow)"/>
      <g data-reveal="0" data-enter=".62" data-lift="10"><image href="${imageBase}references.png" x="16" y="326" width="176" height="59"/>
      <text class="pi-small" x="104" y="431" text-anchor="middle">reference motion</text></g>
    </g>
    <g class="pi-block" data-block="1">
      <text class="pi-stage" x="327" y="23" text-anchor="middle">STAGE 1</text>
      <text class="pi-title" x="327" y="49" text-anchor="middle">Residual Teacher</text>
      <rect class="pi-frame" x="232" y="70" width="190" height="333" rx="13"/>
      <text data-reveal="1" data-enter=".28" class="pi-label" x="327" y="106" text-anchor="middle"><tspan x="327">Single Teacher</tspan><tspan x="327" dy="22">for All Objects</tspan></text>
      <text data-reveal="1" data-enter=".28" class="pi-small" x="327" y="153" text-anchor="middle">privileged teacher</text>
      <g data-reveal="1" data-enter=".28" data-lift="10" class="pi-policy" data-policy="teacher"><rect class="pi-box" x="250" y="186" width="86" height="86" rx="12"/><text class="pi-math" x="293" y="239" text-anchor="middle">π<tspan font-size="19" dy="7">T</tspan></text></g>
      <text data-reveal="1" data-enter=".4" class="pi-small" x="370" y="174" text-anchor="middle"><tspan x="370">residual</tspan><tspan x="370" dy="18">action</tspan></text>
      <path data-reveal="1" data-enter=".4" id="pi-residual" class="pi-route" d="M336 229 H374" marker-end="url(#pi-arrow)"/>
      <path data-reveal="1" data-enter="0" id="pi-teacher-in" class="pi-route" d="M204 354 H293 V273" marker-end="url(#pi-arrow)"/>
      <path data-reveal="1" data-enter=".32" id="pi-add-reference" class="pi-route" d="M293 354 H391 V246" marker-end="url(#pi-arrow)"/>
      <text data-reveal="1" data-enter=".65" class="pi-small" x="327" y="431" text-anchor="middle">simulator state</text>
      <text data-reveal="1" data-enter=".65" class="pi-small" x="327" y="450" text-anchor="middle">clock · reference frames</text>
      <g data-reveal="1" data-enter=".6"><circle class="pi-box" cx="391" cy="229" r="16"/><path d="M383 229 H399 M391 221 V237" stroke="#7953a5" stroke-width="1.8"/></g>
    </g>
    <g class="pi-block" data-block="2 3">
      <text class="pi-stage" x="632" y="23" text-anchor="middle">STAGE 2</text>
      <text class="pi-title" x="632" y="49" text-anchor="middle">Reference-wise Specialist</text>
      <rect class="pi-frame" x="458" y="70" width="348" height="333" rx="13"/>
      <rect class="pi-focus-line" data-focus="2" x="470" y="85" width="324" height="28" rx="5"/>
      <text data-reveal="2" data-enter="0" class="pi-label" x="480" y="105"><tspan font-weight="600">1  Imitate the teacher</tspan> (DAgger)</text>
      <path id="pi-teacher-out" class="pi-route" d="M408 229 H443 V132 H519" marker-end="url(#pi-arrow)"/>
      <path data-reveal="2" data-enter=".18" id="pi-fan" class="pi-route" d="M473 132 H731 M525 132 V153 M628 132 V153 M731 132 V153"/>
      ${[0, 1, 2].map((i) => `<g data-reveal="2" data-enter="${.36 + i * .2}" data-lift="12" class="pi-policy" data-policy="specialist-${i}">
        <rect class="pi-box" x="${490 + i * 103}" y="150" width="76" height="51" rx="7"/>
        <rect class="pi-box" x="${485 + i * 103}" y="156" width="76" height="51" rx="7"/>
        <text class="pi-math" x="${523 + i * 103}" y="190" text-anchor="middle" style="font-size:25px">E<tspan font-size="15" dy="5">k</tspan><tspan dy="-5">(o)</tspan></text><text class="pi-refined-tag" x="${551 + i * 103}" y="169" text-anchor="end">PPO</text></g>`).join('')}
      <text data-reveal="2" data-enter=".77" class="pi-small pi-specialist-caption" x="632" y="229" text-anchor="middle">one specialist per reference</text>
      <g data-reveal="3" data-enter="0"><path id="pi-refine" class="pi-route" d="M480 231 V255" marker-end="url(#pi-arrow)"/></g>
      <g data-reveal="3" data-enter=".13">
      <rect class="pi-focus-line" data-focus="3" x="470" y="261" width="324" height="28" rx="5"/>
      <text class="pi-label" x="480" y="281"><tspan font-weight="600">2  Refine by RL</tspan> (PPO)</text>
      <rect fill="#fbf5ed" x="574" y="305" width="111" height="69" rx="7"/>
      <path id="pi-motion" class="pi-reference" d="M487 352 C535 352 545 309 589 323 S649 373 696 338 S740 322 775 315"/>
      <path stroke="#c88736" stroke-width="1.4" stroke-dasharray="3 3" fill="none" d="M583 352 L594 326 M647 317 L660 345 M675 367 L690 342"/>
      <circle class="pi-perturb" cx="583" cy="352" r="4"/><circle class="pi-perturb" cx="647" cy="317" r="4"/><circle class="pi-perturb" cx="675" cy="367" r="4"/>
      <circle fill="#7953a5" cx="487" cy="352" r="5"/><circle class="pi-goal" cx="775" cy="315" r="5"/>
      <text class="pi-small" x="480" y="314">Initial Grasp</text><text class="pi-small" x="792" y="303" text-anchor="end" style="fill:#41835b">Functional Grasp</text>
      <text class="pi-small" x="632" y="391" text-anchor="middle">Perturbed Grasp</text>
      <text class="pi-small" x="632" y="431" text-anchor="middle">reference motion progress</text>
      <text class="pi-small" x="632" y="450" text-anchor="middle">deployable observation</text>
      </g>
    </g>
    <g class="pi-block" data-block="4">
      <text class="pi-stage" x="920" y="23" text-anchor="middle">STAGE 3</text>
      <text class="pi-title" x="920" y="49" text-anchor="middle">Generalist</text>
      <rect class="pi-frame" x="838" y="70" width="164" height="333" rx="13"/>
      <g data-reveal="4" data-enter=".04" data-lift="10"><text class="pi-label" x="920" y="105" text-anchor="middle">one policy</text>
      <text class="pi-small" x="920" y="130" text-anchor="middle"><tspan x="920">For all objects</tspan><tspan x="920" dy="19">&amp; different grasps</tspan></text>
      <text class="pi-small" x="920" y="174" text-anchor="middle">DAgger</text>
      <g class="pi-policy" data-policy="generalist"><rect class="pi-box" x="855" y="186" width="130" height="86" rx="12"/>
      <text class="pi-math" x="920" y="238" text-anchor="middle" style="font-size:27px">π<tspan font-size="16" dy="6">θ</tspan><tspan dy="-6">(o, c)</tspan></text></g></g>
      <path id="pi-distill" class="pi-route" d="M806 229 H853" marker-end="url(#pi-arrow)"/>
      <g data-reveal="4" data-enter=".1">
        <text class="pi-small" x="910" y="298" text-anchor="middle">the generalist acts</text>
        <path id="pi-act" class="pi-route" d="M977 273 V317" marker-end="url(#pi-arrow)"/>
        <rect class="pi-state-box" x="855" y="320" width="130" height="42" rx="8"/>
        <text class="pi-small pi-state-label" x="920" y="346" text-anchor="middle">visited states</text>
      </g>
      <text data-reveal="4" data-enter=".84" class="pi-small" x="920" y="388" text-anchor="middle">reference-free</text>
      <text data-reveal="4" data-enter=".1" class="pi-small" x="920" y="431" text-anchor="middle">deployable observation</text>
      <text data-reveal="4" data-enter=".1" class="pi-small" x="920" y="450" text-anchor="middle">+ object code</text>
    </g>
    <g class="pi-block" data-block="5">
      <text class="pi-stage" x="1120" y="23" text-anchor="middle">ZERO-SHOT</text>
      <text class="pi-title" x="1120" y="49" text-anchor="middle">Sim-to-real</text>
      <rect class="pi-frame" x="1040" y="70" width="156" height="333" rx="13"/>
      <g data-reveal="5" data-enter="0"><image href="${imageBase}objects.png" x="1060" y="91" width="116" height="87"/>
      <text class="pi-small" x="1118" y="196" text-anchor="middle"><tspan x="1118">Diverse Objects</tspan><tspan x="1118" dy="18">&amp; Initial Grasps</tspan></text></g>
      <path id="pi-deploy" class="pi-route" d="M1010 229 H1031" marker-end="url(#pi-arrow)"/>
      <g data-reveal="5" data-enter=".59" data-lift="10"><image class="pi-output" href="${imageBase}real.png" x="1050" y="230" width="136" height="120"/>
      <text class="pi-label" x="1118" y="376" text-anchor="middle" style="fill:#41835b">Functional Grasp</text></g>
    </g>
    <g id="pi-particles" aria-hidden="true"></g>`;

  const chapters = [...animation.querySelectorAll('[data-chapter]')];
  const captions = [...animation.querySelectorAll('.pipeline-caption p')];
  const play = animation.querySelector('.pipeline-play');
  const speed = animation.querySelector('.pipeline-speed');
  const timeline = animation.querySelector('.pipeline-timeline span');
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const blocks = [...svg.querySelectorAll('[data-block]')];
  const policies = [...svg.querySelectorAll('[data-policy]')];
  const reveals = [...svg.querySelectorAll('[data-reveal]')];
  const routes = [...svg.querySelectorAll('.pi-route')];
  const particles = svg.querySelector('#pi-particles');
  const pathCache = new Map();
  const traces = new Map();
  const traceLayer = document.createElementNS(NS, 'g');
  traceLayer.setAttribute('aria-hidden', 'true');
  svg.insertBefore(traceLayer, particles);
  const pathData = (id) => {
    if (!pathCache.has(id)) {
      const path = svg.querySelector(`#${id}`);
      pathCache.set(id, {path, length: path.getTotalLength()});
    }
    return pathCache.get(id);
  };
  // DAgger routes distinguish visited observations from action labels.
  // Only the specialist for the running demonstration labels each state.
  [525, 628, 731].forEach((x, i) => {
    const branch = document.createElementNS(NS, 'path');
    branch.id = `pi-branch-${i}`;
    branch.setAttribute('d', `M473 132 H${x} V153`);
    branch.style.visibility = 'hidden';
    svg.append(branch);
    const distill = document.createElementNS(NS, 'path');
    distill.id = `pi-label-${i}`;
    distill.setAttribute('d', `M${523 + i * 103} 207 V245 H782 Q807 245 807 229 H854`);
    distill.style.visibility = 'hidden';
    svg.append(distill);
    const observation = document.createElementNS(NS, 'path');
    observation.id = `pi-observation-${i}`;
    observation.setAttribute('d', `M855 341 H819 V122 H${x + 26} V151`);
    observation.style.visibility = 'hidden';
    svg.append(observation);
  });
  [...routes.map((r) => r.id), 'pi-branch-0', 'pi-branch-1', 'pi-branch-2', 'pi-label-0', 'pi-label-1', 'pi-label-2', 'pi-observation-0', 'pi-observation-1', 'pi-observation-2'].forEach((id) => {
    const {path, length} = pathData(id);
    const trace = document.createElementNS(NS, 'path');
    trace.setAttribute('d', path.getAttribute('d'));
    const observation = id.startsWith('pi-observation-');
    trace.setAttribute('class', observation ? 'pi-flow-trace pi-observation-trace' : 'pi-flow-trace');
    trace.setAttribute('marker-end', observation ? 'url(#pi-observation-arrow)' : 'url(#pi-arrow)');
    trace.style.strokeDasharray = String(length);
    traceLayer.append(trace); traces.set(id, trace);
  });
  const packets = Array.from({length: 5}, () => {
    const packet = document.createElementNS(NS, 'g');
    packet.innerHTML = '<rect class="pi-token" x="-10" y="-7" width="20" height="14" rx="3"/>';
    particles.append(packet); return packet;
  });
  const halo = document.createElementNS(NS, 'circle');
  halo.setAttribute('class', 'pi-halo'); particles.append(halo);
  const durations = [3600, 4200, 4800, 9000, 12000, 7000];
  const centers = [104, 327, 632, 632, 800, 1118];
  const stageRoutes = [
    ['pi-retarget', 'pi-reference-in'],
    ['pi-teacher-in', 'pi-add-reference', 'pi-residual'],
    ['pi-teacher-out', 'pi-fan'],
    ['pi-refine'], ['pi-act', 'pi-distill'], ['pi-deploy']
  ];
  let stage = 0, elapsed = 0, previous = 0, frame = 0, visible = false;
  let playbackRate = Number(speed.value);
  animation.dataset.speed = String(playbackRate);
  let playing = !motionQuery.matches, inspecting = motionQuery.matches;
  const clamp = (n) => Math.max(0, Math.min(1, n));
  const ease = (n) => { const t = clamp(n); return t * t * (3 - 2 * t); };
  const segment = (fraction, start, end) => clamp((fraction - start) / (end - start));

  function centerStage(smooth) {
    if (viewport.scrollWidth <= viewport.clientWidth + 1) return;
    const x = centers[stage] * svg.getBoundingClientRect().width / 1200;
    viewport.scrollTo({left: x - viewport.clientWidth / 2, behavior: smooth && !motionQuery.matches ? 'smooth' : 'instant'});
  }
  function selectStage(index, inspect = false, recenter = true) {
    stage = index; elapsed = 0; inspecting = inspect;
    animation.dataset.stage = String(stage);
    chapters.forEach((button, i) => button.setAttribute('aria-pressed', String(i === stage)));
    captions.forEach((caption, i) => { caption.hidden = i !== stage; });
    blocks.forEach((block) => {
      const beats = block.dataset.block.split(' ').map(Number);
      block.classList.toggle('is-active', beats.includes(stage));
      block.dataset.state = Math.min(...beats) > stage ? 'future' : beats.includes(stage) ? 'current' : 'past';
    });
    routes.forEach((route) => route.classList.toggle('is-active', stageRoutes[stage].includes(route.id)));
    svg.querySelectorAll('[data-focus]').forEach((row) => row.classList.toggle('is-active', Number(row.dataset.focus) === stage));
    svg.querySelector('.pi-output').classList.toggle('is-active', stage === 5);
    if (recenter) centerStage(playing);
    draw(inspect ? 1 : 0);
  }
  function flow(id, start, end, fraction, packetIndex = 0) {
    const t = segment(fraction, start, end);
    const {path, length} = pathData(id);
    const trace = traces.get(id);
    trace.style.visibility = fraction >= start ? 'visible' : 'hidden';
    trace.style.strokeDashoffset = String(length * (1 - t));
    // Arrival is followed by a readable hold, rather than an immediate wrap-around.
    if (fraction < start || fraction >= end) return;
    const point = path.getPointAtLength(t * length);
    const packet = packets[packetIndex];
    // The final connector fits between two panel borders, including its packet.
    packet.setAttribute('transform', `translate(${point.x} ${point.y}) scale(${id === 'pi-deploy' ? .6 : 1})`);
    packet.classList.toggle('is-observation', id.startsWith('pi-observation-'));
    packet.style.opacity = String(Math.min(1, t * 9, (1 - t) * 9));
    packet.style.visibility = 'visible';
  }
  function draw(fraction) {
    packets.forEach((packet) => { packet.style.visibility = 'hidden'; });
    traces.forEach((trace, id) => { trace.style.visibility = 'hidden'; trace.style.opacity = stage === 5 && id !== 'pi-deploy' ? '.4' : '1'; });
    halo.style.visibility = 'hidden';
    blocks.forEach((block) => {
      const first = Number(block.dataset.block.split(' ')[0]);
      block.style.opacity = String(first > stage ? 0 : first === stage && !inspecting ? ease(fraction / .1) : 1);
      block.style.visibility = first > stage ? 'hidden' : 'visible';
    });
    reveals.forEach((node) => {
      const beat = Number(node.dataset.reveal);
      const amount = beat < stage ? 1 : beat > stage ? 0 : ease((fraction - Number(node.dataset.enter || 0)) / .09);
      node.style.opacity = String(amount);
      node.style.visibility = amount === 0 ? 'hidden' : 'visible';
      if (node.dataset.lift) node.setAttribute('transform', `translate(0 ${(1 - amount) * Number(node.dataset.lift)})`);
    });
    // This annotation briefly makes room for the action-label routes underneath it.
    svg.querySelector('.pi-specialist-caption').style.visibility = stage >= 4 ? 'hidden' : stage >= 2 && (stage > 2 || fraction > .77) ? 'visible' : 'hidden';
    let specialist = -1, refinedCount = stage > 3 ? 3 : 0, updating = false;
    if (stage === 0) {
      flow('pi-retarget', .09, .32, fraction);
      flow('pi-reference-in', .43, .65, fraction, 1);
    } else if (stage === 1) {
      flow('pi-teacher-in', .04, .3, fraction);
      flow('pi-add-reference', .34, .65, fraction, 1);
      flow('pi-residual', .43, .65, fraction, 2);
    } else if (stage === 2) {
      flow('pi-teacher-out', .02, .23, fraction);
      [0, 1, 2].forEach((i) => flow(`pi-branch-${i}`, .22 + i * .2, .4 + i * .2, fraction, i + 1));
      specialist = Math.min(2, Math.max(0, Math.floor((fraction - .22) / .2)));
    } else if (stage === 3) {
      flow('pi-refine', .02, .16, fraction);
      // Each reference-wise specialist has its own refinement. The static
      // reference curve is context, not a clock that a deployed actor reads.
      const sequence = segment(fraction, .23, .91) * 3;
      specialist = Math.min(2, Math.floor(sequence));
      refinedCount = Math.floor(sequence);
      const local = sequence - specialist;
      const perturbations = [[583, 352], [647, 317], [675, 367]];
      if (fraction >= .23 && fraction < .91) {
        // Pulse the episode starts; do not invent recovery trajectories.
        const pulse = local * perturbations.length;
        const [x, y] = perturbations[Math.min(2, Math.floor(pulse))];
        halo.setAttribute('cx', x); halo.setAttribute('cy', y);
        halo.setAttribute('r', 7 + (pulse % 1) * 12);
        halo.setAttribute('opacity', 1 - (pulse % 1) * .6);
        halo.style.visibility = 'visible';
      }
    } else if (stage === 4) {
      // Three illustrative demonstrations, each with its own DAgger cycle:
      // the generalist acts -> its visited state -> the matching specialist
      // labels that state -> update the generalist. No multi-expert voting.
      const sequence = segment(fraction, .18, .91) * 3;
      specialist = Math.min(2, Math.floor(sequence));
      const local = sequence - specialist;
      if (fraction >= .18) {
        flow('pi-act', 0, .2, local);
        flow(`pi-observation-${specialist}`, .22, .56, local, 1);
        flow(`pi-label-${specialist}`, .58, .87, local, 2);
        updating = local >= .87;
      }
    } else {
      flow('pi-deploy', .25, .62, fraction);
    }
    policies.forEach((node) => {
      const name = node.dataset.policy;
      node.classList.toggle('is-active', name === 'teacher' ? stage === 1 : name === 'generalist' ? stage >= 4 : name === `specialist-${specialist}`);
      node.classList.toggle('is-refined', name.startsWith('specialist-') && Number(name.split('-')[1]) < refinedCount);
      node.classList.toggle('is-updating', name === 'generalist' && updating);
    });
    // Keep a complete, representative closed loop when paused or at deployment.
    if ((stage === 4 && fraction >= .91) || stage === 5) {
      if (stage === 4) traces.forEach((trace) => { trace.style.visibility = 'hidden'; });
      ['pi-act', 'pi-observation-1', 'pi-label-1'].forEach((id) => {
        const trace = traces.get(id);
        trace.style.visibility = 'visible';
        trace.style.strokeDashoffset = '0';
      });
      // A single representative specialist makes the state/label pairing clear.
      if (stage === 4) {
        policies.filter((node) => node.dataset.policy.startsWith('specialist-')).forEach((node) => {
          node.classList.toggle('is-active', node.dataset.policy === 'specialist-1');
        });
      }
    }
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
    if (previous) elapsed += Math.min(now - previous, 100) * playbackRate;
    previous = now;
    if (elapsed >= durations[stage]) selectStage((stage + 1) % durations.length);
    draw(elapsed / durations[stage]);
    frame = requestAnimationFrame(tick);
  }
  play.addEventListener('click', () => {
    playing = !playing;
    if (playing && inspecting) { inspecting = false; elapsed = 0; draw(0); }
    sync();
  });
  speed.addEventListener('change', () => {
    playbackRate = Number(speed.value);
    animation.dataset.speed = String(playbackRate);
    // Keep the current frame and play/pause state; start timing at the new rate.
    previous = 0;
  });
  animation.querySelector('.pipeline-next').addEventListener('click', () => {
    playing = false; selectStage((stage + 1) % durations.length, true); sync();
  });
  animation.querySelector('.pipeline-restart').addEventListener('click', () => {
    playing = true; selectStage(0); sync();
  });
  chapters.forEach((button, index) => button.addEventListener('click', () => {
    playing = false; selectStage(index, true); sync();
  }));
  // Normal clicks and vertical scrolling do not silently pause the animation.
  // Deliberate horizontal inspection (touch, wheel, or keyboard) does.
  let dragStart = null;
  viewport.addEventListener('pointerdown', (event) => { dragStart = {x: event.clientX, y: event.clientY}; });
  viewport.addEventListener('pointermove', (event) => {
    if (!dragStart) return;
    const dx = Math.abs(event.clientX - dragStart.x), dy = Math.abs(event.clientY - dragStart.y);
    if (dx > 12 && dx > dy) { playing = false; dragStart = null; sync(); }
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((type) => viewport.addEventListener(type, () => { dragStart = null; }));
  viewport.addEventListener('wheel', (event) => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey) { playing = false; sync(); }
  }, {passive: true});
  viewport.addEventListener('focus', () => {
    if (viewport.matches(':focus-visible')) { playing = false; sync(); }
  });
  viewport.addEventListener('keydown', (event) => {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) { playing = false; sync(); }
  });
  document.addEventListener('visibilitychange', sync);
  motionQuery.addEventListener('change', () => {
    playing = false; selectStage(motionQuery.matches ? 5 : stage, true); sync();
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
  selectStage(motionQuery.matches ? 5 : 0, motionQuery.matches, motionQuery.matches);
  sync();
})();
