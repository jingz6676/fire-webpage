/* Lightweight progressive enhancement, informed by the FLoRe project's
   viewport-aware media pattern and CRAG's example selectors. No runtime dependencies. */
(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menu = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  const setMenu = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    mobileNav.hidden = !open;
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const showcaseVideos = [...document.querySelectorAll('.showcase-video')];
  const showcaseToggle = document.getElementById('showcase-toggle');
  const visibleClips = new Set();
  let showcasePlaying = !reducedMotion.matches;
  function updateShowcaseControl() {
    const playing = showcaseVideos.some(video => !video.paused);
    showcaseToggle.classList.toggle('is-paused', !playing);
    showcaseToggle.setAttribute('aria-label', playing ? 'Pause videos' : 'Play videos');
  }
  function syncShowcase() {
    showcaseVideos.forEach(video => {
      if (showcasePlaying && visibleClips.has(video) && !document.hidden) {
        video.play().catch(updateShowcaseControl);
      } else video.pause();
    });
    updateShowcaseControl();
  }
  const clipObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.intersectionRatio >= 0.25) visibleClips.add(entry.target);
      else visibleClips.delete(entry.target);
    });
    syncShowcase();
  }, {threshold:[0,0.25]});
  showcaseVideos.forEach(video => {
    clipObserver.observe(video);
    video.addEventListener('playing', updateShowcaseControl);
    video.addEventListener('pause', updateShowcaseControl);
  });
  showcaseToggle.addEventListener('click', () => {
    showcasePlaying = !showcaseVideos.some(video => !video.paused);
    syncShowcase();
  });
  document.addEventListener('visibilitychange', syncShowcase);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) { showcasePlaying = false; syncShowcase(); }
  });
  syncShowcase();

  // A large simulation player with six manuscript tool labels.
  const simulationViewer = document.querySelector('.simulation-viewer');
  const simulationTabs = [...document.querySelectorAll('.simulation-tools [role="tab"]')];
  const simulationOrientation = window.matchMedia('(max-width: 760px)');
  function setSimulationOrientation() {
    document.querySelector('.simulation-tools').setAttribute('aria-orientation', simulationOrientation.matches ? 'horizontal' : 'vertical');
  }
  function chooseSimulation(tab) {
    simulationTabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', item.id);
      panel.tabIndex = 0;
      panel.hidden = !active;
    });
  }
  simulationViewer.classList.add('is-enhanced');
  document.querySelector('.simulation-tools').hidden = false;
  setSimulationOrientation();
  simulationOrientation.addEventListener('change', setSimulationOrientation);
  simulationTabs.forEach(tab => tab.addEventListener('click', () => chooseSimulation(tab)));
  keyboardTabs(simulationTabs, chooseSimulation);
  chooseSimulation(simulationTabs[0]);

  // Inline footage loads only when it is visible and respects manual pause.
  document.querySelectorAll('.inline-video').forEach(video => {
    let inView = false;
    let wantsPlayback = !reducedMotion.matches;
    let automaticPause = false;
    const sync = () => {
      if (inView && video.dataset.src) {
        video.src = video.dataset.src;
        delete video.dataset.src;
      }
      if (inView && wantsPlayback && !document.hidden) video.play().catch(() => {});
      else if (!video.paused) { automaticPause = true; video.pause(); }
    };
    video.addEventListener('inspect-pose', () => { wantsPlayback = false; sync(); });
    video.addEventListener('play', () => { wantsPlayback = true; });
    video.addEventListener('pause', () => {
      if (automaticPause) automaticPause = false;
      else wantsPlayback = false;
    });
    new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
      sync();
    }, {threshold:0.2}).observe(video);
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) { wantsPlayback = false; sync(); }
    });
  });

  // The task example can be inspected at its starting and final held poses.
  const graspVideo = document.querySelector('.teaser-video video');
  const graspStates = document.querySelector('.grasp-states');
  graspStates.hidden = false;
  const graspButtons = [...graspStates.querySelectorAll('button')];
  function updateGraspState() {
    graspButtons[0].classList.toggle('is-current', graspVideo.currentTime < 1.5);
    graspButtons[1].classList.toggle('is-current', graspVideo.currentTime >= 11);
  }
  graspButtons.forEach(button => button.addEventListener('click', () => {
    graspVideo.dispatchEvent(new Event('inspect-pose'));
    const seek = () => {
      graspVideo.currentTime = Number(button.dataset.graspTime);
      graspVideo.pause();
      updateGraspState();
    };
    if (graspVideo.readyState >= 1) seek();
    else {
      graspVideo.addEventListener('loadedmetadata', seek, {once:true});
      graspVideo.preload = 'metadata';
      if (graspVideo.dataset.src) {
        graspVideo.src = graspVideo.dataset.src;
        delete graspVideo.dataset.src;
      }
      graspVideo.load();
    }
  }));
  graspVideo.addEventListener('timeupdate', updateGraspState);
  updateGraspState();

  // Keyboard navigation for tool and evaluation tabs.
  function keyboardTabs(tabs, activate) {
    tabs.forEach((tab, index) => tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight' || (event.key === 'ArrowDown' && tab.closest('[aria-orientation="vertical"]'))) next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft' || (event.key === 'ArrowUp' && tab.closest('[aria-orientation="vertical"]'))) next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      activate(tabs[next]);
    }));
  }

  // Values transcribed from the manuscript's comparison and real-world evaluation tables.
  const results = {
    sim: { name: 'Isaac Lab', values: [99.9, 100, 90.7, 99.2, 92.8, 100], mean: 97.1, baseline: 76.2, context: 'Evaluation in simulation.', note: 'We report mean success rates across objects, averaging demonstrations within each object.' },
    transfer: { name: 'MuJoCo', values: [93.3, 67.4, 72.1, 67.5, 85.4, 95.2], mean: 80.1, baseline: 62.5, context: 'sim-to-sim transferability', note: 'All policies are trained in Isaac Lab with physics randomization and external perturbations, and evaluated in both Isaac Lab and MuJoCo to assess sim-to-sim transferability.' },
    real: { name: 'Real-world deployment', values: [100, 50, 40, 70, 80, 90], mean: 71.7, baseline: 36.7, context: 'conducting ten trials per object.', note: 'We deploy a single unified FIRE policy trained entirely in simulation on the real robot without real-world training data or fine-tuning, conducting ten trials per object.' }
  };
  const settingTabs = [...document.querySelectorAll('[data-setting]')];
  function chooseSetting(tab) {
    const data = results[tab.dataset.setting];
    settingTabs.forEach(item => { item.setAttribute('aria-selected', String(item === tab)); item.tabIndex = item === tab ? 0 : -1; });
    document.getElementById('results-panel').setAttribute('aria-labelledby', tab.id);
    document.getElementById('setting-name').textContent = data.name;
    document.querySelectorAll('#tool-bars .bar-row').forEach((row, index) => {
      row.querySelector('.bar-fill').style.setProperty('--value', `${data.values[index]}%`);
      row.querySelector('.bar-value').textContent = `${data.values[index].toFixed(1)}%`;
    });
    const total = document.getElementById('result-total');
    total.replaceChildren(document.createTextNode(data.mean.toFixed(1)), Object.assign(document.createElement('span'), {textContent: '%'}));
    document.getElementById('baseline-total').textContent = `${data.baseline.toFixed(1)}%`;
    document.getElementById('result-context').textContent = data.context;
    document.getElementById('results-description').textContent = data.note;
  }
  settingTabs.forEach(tab => tab.addEventListener('click', () => chooseSetting(tab)));
  keyboardTabs(settingTabs, chooseSetting);

  const dialog = document.getElementById('figure-dialog');
  let figureOpener;
  document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
    if (!dialog.showModal) { window.open(button.dataset.image, '_blank', 'noopener'); return; }
    figureOpener = button;
    const image = document.getElementById('expanded-figure');
    image.src = button.dataset.image;
    image.alt = button.dataset.alt;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  }));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { document.body.style.overflow = ''; figureOpener?.focus(); });

  if ('IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('.desktop-nav a')];
    new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => { if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
      });
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 }).observe(document.getElementById('demonstrations'));
    // A shared observer below handles all content sections without changing their visibility.
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) links.forEach(link => { if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
    }), { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
    ['overview', 'method', 'results'].forEach(id => sectionObserver.observe(document.getElementById(id)));
  }
})();
