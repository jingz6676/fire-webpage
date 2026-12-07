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

  const opening = document.querySelector('.video-opening');
  const openingStage = opening.querySelector('.opening-stage');
  const leadVideo = document.getElementById('opening-lead');
  const wall = opening.querySelector('.opening-wall');
  const wallVideos = [...opening.querySelectorAll('.wall-video')];
  const showcaseToggle = document.getElementById('showcase-toggle');
  const openingProgress = document.getElementById('opening-progress');
  const frameDuration = 1 / 24;
  const clamp = value => Math.max(0, Math.min(1, value));
  let openingFrame = null;
  let targetTime = 0;
  let seekPending = false;
  let wallLoaded = false;
  let wallVisible = false;
  let stageInView = false;
  let leadFailed = Boolean(leadVideo.error);
  let wallPlaybackRequested = !reducedMotion.matches;
  const wallStarting = new WeakSet();
  const wallBlocked = new WeakSet();

  // Native scrolling is the clock. There is no autoplay, inertia, or idle timer
  // advancing the lead; a completed seek only catches the latest scroll target.
  function seekLead() {
    if (reducedMotion.matches || leadFailed || document.hidden || seekPending || leadVideo.seeking || leadVideo.readyState < 1) return;
    if (Math.abs(leadVideo.currentTime - targetTime) < frameDuration / 2) return;
    seekPending = true;
    try {
      leadVideo.currentTime = targetTime;
    } catch {
      seekPending = false;
    }
  }
  leadVideo.addEventListener('seeked', () => {
    seekPending = false;
    seekLead();
  });
  leadVideo.addEventListener('play', () => {
    if (!reducedMotion.matches && !leadFailed) leadVideo.pause();
  });

  function loadWall() {
    if (wallLoaded) return;
    wallLoaded = true;
    wallVideos.forEach(video => {
      video.muted = true;
      video.loop = true;
      video.preload = 'auto';
      if (video.dataset.src) {
        video.src = video.dataset.src;
        delete video.dataset.src;
      }
      video.load();
    });
  }
  function canPlayWall() {
    return wallVisible && stageInView && wallPlaybackRequested && !document.hidden;
  }
  function updateShowcaseControl() {
    const requested = wallPlaybackRequested && wallVisible && !wallVideos.every(video => wallBlocked.has(video));
    showcaseToggle.classList.toggle('is-paused', !requested);
    showcaseToggle.setAttribute('aria-label', requested ? 'Pause videos' : 'Play videos');
  }
  function syncWall() {
    const play = canPlayWall();
    if (play) loadWall();
    wallVideos.forEach(video => {
      if (!play) {
        if (!video.paused) video.pause();
      } else if (video.paused && !wallStarting.has(video) && !wallBlocked.has(video)) {
        wallStarting.add(video);
        video.play().catch(error => {
          // A browser may require a gesture before allowing simultaneous media.
          // The visible play control retries all clips with that gesture.
          if (error.name !== 'AbortError' && canPlayWall()) wallBlocked.add(video);
        }).finally(() => {
          wallStarting.delete(video);
          if (!canPlayWall()) video.pause();
          else if (video.paused && !wallBlocked.has(video)) scheduleOpening();
          if (wallVideos.every(item => item.paused && !wallStarting.has(item))) {
            showcaseToggle.classList.add('is-paused');
            showcaseToggle.setAttribute('aria-label', 'Play videos');
          }
        });
      }
    });
    updateShowcaseControl();
  }

  function updateOpening() {
    openingFrame = null;
    const rect = opening.getBoundingClientRect();
    const shortStory = reducedMotion.matches || leadFailed;
    const playbackRect = (shortStory ? wall : openingStage).getBoundingClientRect();
    stageInView = playbackRect.bottom > 0 && playbackRect.top < window.innerHeight;
    const travel = Math.max(1, opening.offsetHeight - openingStage.offsetHeight);
    const progress = shortStory ? 1 : clamp(-rect.top / travel);
    const scrubProgress = clamp(progress / 0.8);
    const wallReveal = shortStory ? 1 : clamp((progress - 0.8) / 0.14);
    wallVisible = wallReveal > 0.05;
    opening.style.setProperty('--wall-reveal', String(wallReveal));
    opening.style.setProperty('--scrub-progress', String(scrubProgress));
    opening.classList.toggle('is-wall-visible', wallVisible);
    wall.setAttribute('aria-hidden', String(!wallVisible));
    showcaseToggle.hidden = !wallVisible;
    if (openingProgress) {
      openingProgress.hidden = shortStory || wallReveal === 1;
      openingProgress.setAttribute('aria-valuenow', String(Math.round(scrubProgress * 100)));
    }
    if (!shortStory && Number.isFinite(leadVideo.duration) && leadVideo.duration > 0) {
      const end = Math.max(0, leadVideo.duration - frameDuration);
      targetTime = Math.min(end, Math.floor(scrubProgress * end / frameDuration) * frameDuration);
      seekLead();
    }
    // Leave the first half of the scroll for the lead's download and decoding.
    // Reduced-motion visitors get static posters until they explicitly play.
    if ((!shortStory && progress > 0.5) || (shortStory && wallPlaybackRequested)) loadWall();
    syncWall();
  }
  function scheduleOpening() {
    if (openingFrame === null) openingFrame = requestAnimationFrame(updateOpening);
  }
  function setOpeningMode() {
    const shortStory = reducedMotion.matches || leadFailed;
    opening.classList.toggle('is-enhanced', !shortStory);
    opening.classList.toggle('is-reduced-motion', reducedMotion.matches);
    opening.classList.toggle('is-fallback', leadFailed);
    leadVideo.controls = reducedMotion.matches && !leadFailed;
    leadVideo.autoplay = false;
    leadVideo.loop = false;
    leadVideo.pause();
    scheduleOpening();
  }

  wallVideos.forEach(video => {
    video.addEventListener('playing', () => {
      if (!canPlayWall()) video.pause();
      else updateShowcaseControl();
    });
  });
  showcaseToggle.addEventListener('click', () => {
    const hasPlayback = wallVideos.some(video => !video.paused || wallStarting.has(video));
    wallPlaybackRequested = !hasPlayback;
    wallVideos.forEach(video => wallBlocked.delete(video));
    syncWall();
  });
  leadVideo.addEventListener('loadedmetadata', scheduleOpening);
  leadVideo.addEventListener('loadeddata', scheduleOpening);
  leadVideo.addEventListener('error', () => {
    leadFailed = true;
    setOpeningMode();
  });
  window.addEventListener('scroll', scheduleOpening, {passive: true});
  window.addEventListener('resize', scheduleOpening, {passive: true});
  window.addEventListener('pageshow', scheduleOpening);
  window.addEventListener('pagehide', () => wallVideos.forEach(video => video.pause()));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      wallVideos.forEach(video => video.pause());
      leadVideo.pause();
    } else scheduleOpening();
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) wallPlaybackRequested = false;
    setOpeningMode();
  });
  setOpeningMode();

  // Each viewer has its own object tabs and optional recording choices.
  function enhanceRecordingTabs(tabList) {
    const tabs = [...tabList.querySelectorAll(':scope > [role="tab"]')];
    function activate(tab) {
      tabs.forEach(item => {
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
    tabList.hidden = false;
    tabs.forEach(tab => tab.addEventListener('click', () => activate(tab)));
    keyboardTabs(tabs, activate);
    activate(tabs[0]);
  }
  document.querySelectorAll('.recording-viewer').forEach(viewer => {
    viewer.classList.add('is-enhanced');
    const objectTabs = viewer.querySelector(':scope > .recording-tools');
    objectTabs.setAttribute('aria-orientation', 'horizontal');
    enhanceRecordingTabs(objectTabs);
    viewer.querySelectorAll('.recording-takes').forEach(enhanceRecordingTabs);
  });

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
    sim: { name: 'Isaac Lab', values: [99.9, 100, 90.7, 99.2, 92.8, 100], mean: 97.1, baseline: 76.2, note: 'We report mean success rates across objects, averaging demonstrations within each object.' },
    transfer: { name: 'MuJoCo', values: [93.3, 67.4, 72.1, 67.5, 85.4, 95.2], mean: 80.1, baseline: 62.5, note: 'All policies are trained in Isaac Lab with physics randomization and external perturbations, and evaluated in both Isaac Lab and MuJoCo to assess sim-to-sim transferability.' },
    real: { name: 'Real-world deployment', values: [100, 50, 40, 70, 80, 90], mean: 71.7, baseline: 36.7, note: 'We deploy a single unified FIRE policy trained entirely in simulation on the real robot without real-world training data or fine-tuning, conducting ten trials per object.' }
  };
  const settingTabs = [...document.querySelectorAll('[data-setting]')];
  function chooseSetting(tab) {
    const data = results[tab.dataset.setting];
    document.getElementById('real-setup').hidden = tab.dataset.setting !== 'real';
    settingTabs.forEach(item => { item.setAttribute('aria-selected', String(item === tab)); item.tabIndex = item === tab ? 0 : -1; });
    document.getElementById('results-panel').setAttribute('aria-labelledby', tab.id);
    document.getElementById('setting-name').textContent = data.name;
    document.querySelectorAll('#tool-bars .bar-row').forEach((row, index) => {
      row.querySelector('.bar-fill').style.setProperty('--value', `${data.values[index]}%`);
      row.querySelector('.bar-value').textContent = `${data.values[index].toFixed(1)}%`;
    });
    [['result-total', data.mean], ['baseline-total', data.baseline]].forEach(([id, value]) => {
      document.getElementById(id).replaceChildren(document.createTextNode(value.toFixed(1)), Object.assign(document.createElement('span'), {textContent: '%'}));
    });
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

  const copyCitation = document.getElementById('copy-citation');
  const citationCode = document.getElementById('bibtex-code');
  const copyStatus = document.getElementById('copy-status');
  let copyReset;
  copyCitation.hidden = false;
  copyCitation.addEventListener('click', async () => {
    clearTimeout(copyReset);
    copyStatus.textContent = '';
    try {
      await navigator.clipboard.writeText(citationCode.textContent);
      copyCitation.textContent = 'Copied';
      copyStatus.textContent = 'BibTeX copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citationCode);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyStatus.textContent = 'Citation selected. Press Ctrl+C or ⌘C to copy.';
    }
    copyReset = setTimeout(() => {
      copyCitation.textContent = 'Copy';
      copyStatus.textContent = '';
    }, 3000);
  });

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
    ['abstract', 'overview', 'method', 'results'].forEach(id => sectionObserver.observe(document.getElementById(id)));
  }
})();
