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
  const [rateNumerator, rateDenominator] = (leadVideo.dataset.rate || '24/1').split('/').map(Number);
  const framesPerSecond = rateNumerator > 0 && rateDenominator > 0 ? rateNumerator / rateDenominator : 24;
  const clamp = value => Math.max(0, Math.min(1, value));
  const smoothstep = value => value * value * (3 - 2 * value);
  let openingFrame = null;
  let targetFrame = 0;
  let lastAskedFrame = -1;
  let seekPending = false;
  let wallLoaded = false;
  let wallVisible = false;
  let stageInView = false;
  let leadInView = false;
  let leadFailed = Boolean(leadVideo.error);
  let wallPlaybackRequested = !reducedMotion.matches;
  let arrivalReady = false;
  let arrivalResolved = false;
  const initialHash = location.hash;
  const initialArticleTarget = (() => {
    try {
      const target = document.getElementById(decodeURIComponent(initialHash.slice(1)));
      return target && document.querySelector('.site-content')?.contains(target) ? target : null;
    } catch { return null; }
  })();
  let modeInitialized = false;
  let primeTimer = null;
  let primeAttempted = false;
  let decodePriming = false;
  const wallStarting = new WeakSet();
  const wallBlocked = new WeakSet();

  // CSS owns the lengths of the three stages, so the sticky layout and the
  // media clock continue to agree after a resize or a change in art direction.
  function openingMarks() {
    const style = getComputedStyle(opening);
    const screen = Math.max(1, openingStage.offsetHeight);
    const screens = (name, fallback) => Math.max(0, parseFloat(style.getPropertyValue(name)) || fallback);
    const played = screens('--lead-screens', 2.2) * screen;
    const revealed = played + screens('--reveal-screens', 0.6) * screen;
    const coverStart = revealed + screens('--wall-screens', 1) * screen;
    return {played, revealed, coverStart, coverEnd: coverStart + screen, screen};
  }
  function resetLeadSeek() {
    seekPending = false;
    lastAskedFrame = -1;
  }
  // Native scrolling is the only clock. Seek to the center of one decoded
  // frame at a time; a completed seek catches up only to the latest request.
  function seekLead() {
    if (reducedMotion.matches || leadFailed || document.hidden || !stageInView || seekPending || leadVideo.seeking || leadVideo.readyState < 1 || decodePriming) return;
    if (targetFrame === lastAskedFrame || !Number.isFinite(leadVideo.duration)) return;
    seekPending = true;
    lastAskedFrame = targetFrame;
    try {
      leadVideo.currentTime = Math.min(Math.max(0, leadVideo.duration - 0.001), (targetFrame + 0.5) / framesPerSecond);
    } catch {
      resetLeadSeek();
    }
  }
  leadVideo.addEventListener('seeked', () => {
    seekPending = false;
    seekLead();
  });
  leadVideo.addEventListener('emptied', resetLeadSeek);
  leadVideo.addEventListener('play', () => {
    if (!reducedMotion.matches && !decodePriming) leadVideo.pause();
  });
  function primeLeadIfNeeded() {
    if (primeTimer !== null || primeAttempted || leadVideo.readyState >= 2 || !leadInView || !arrivalReady || reducedMotion.matches || leadFailed || document.hidden) return;
    // Some mobile browsers do not decode a first frame until play is requested.
    // This is a one-time decode prompt, immediately paused when it can play.
    primeTimer = setTimeout(() => {
      primeTimer = null;
      if (leadVideo.readyState >= 2 || !leadInView || reducedMotion.matches || leadFailed || document.hidden) return;
      primeAttempted = true;
      decodePriming = true;
      leadVideo.muted = true;
      leadVideo.play().catch(() => {}).finally(() => {
        leadVideo.pause();
        decodePriming = false;
        resetLeadSeek();
        seekLead();
      });
    }, 2000);
  }
  function loadLead() {
    if (!arrivalReady || leadFailed || !leadInView || document.hidden) return;
    if (leadVideo.dataset.src) {
      leadVideo.preload = 'auto';
      leadVideo.src = leadVideo.dataset.src;
      delete leadVideo.dataset.src;
      leadVideo.load();
    }
    primeLeadIfNeeded();
  }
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
    return arrivalReady && wallVisible && stageInView && wallPlaybackRequested && !document.hidden;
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
    const marks = openingMarks();
    const offset = -rect.top;
    const playbackRect = (shortStory ? wall : openingStage).getBoundingClientRect();
    // A sticky element's box remains visible while the article covers it.
    // The scroll range, rather than that box alone, determines playback.
    stageInView = playbackRect.bottom > 0 && playbackRect.top < window.innerHeight && (shortStory || offset < marks.coverEnd);
    const scrubProgress = shortStory ? 1 : clamp(offset / Math.max(1, marks.played));
    const wallReveal = shortStory ? 1 : smoothstep(clamp((offset - marks.played) / Math.max(1, marks.revealed - marks.played)));
    const pageLift = shortStory ? 0 : clamp((offset - marks.coverStart) / marks.screen);
    wallVisible = wallReveal > 0.05;
    const leadRect = leadVideo.getBoundingClientRect();
    leadInView = !leadFailed && leadRect.bottom > 0 && leadRect.top < window.innerHeight && (shortStory || (stageInView && wallReveal < 1));
    opening.style.setProperty('--wall-reveal', String(wallReveal));
    opening.style.setProperty('--scrub-progress', String(scrubProgress));
    opening.style.setProperty('--page-lift', String(pageLift));
    opening.classList.toggle('is-wall-visible', wallVisible);
    wall.setAttribute('aria-hidden', String(!wallVisible));
    showcaseToggle.hidden = !wallVisible;
    if (openingProgress) {
      openingProgress.hidden = shortStory || wallReveal === 1;
      openingProgress.setAttribute('aria-valuenow', String(Math.round(scrubProgress * 100)));
    }
    loadLead();
    if (!shortStory && Number.isFinite(leadVideo.duration) && leadVideo.duration > 0) {
      const frameCount = Math.max(1, Math.round(leadVideo.duration * framesPerSecond));
      targetFrame = Math.round(scrubProgress * (frameCount - 1));
      seekLead();
    }
    // An article deep link must not download the hidden opening wall. The first
    // half of a visible lead is reserved for its own download and decoding.
    if (arrivalReady && stageInView && !document.hidden && ((!shortStory && scrubProgress > 0.5) || (shortStory && wallPlaybackRequested))) loadWall();
    syncWall();
  }
  function scheduleOpening() {
    if (openingFrame === null) openingFrame = requestAnimationFrame(updateOpening);
  }
  function setOpeningMode() {
    const shortStory = reducedMotion.matches || leadFailed;
    const content = document.querySelector('.site-content');
    const changingLayout = modeInitialized && opening.classList.contains('is-enhanced') === shortStory;
    const oldScroll = window.scrollY;
    const oldContentTop = content ? content.getBoundingClientRect().top + oldScroll : null;
    const openingTop = opening.getBoundingClientRect().top + oldScroll;
    const wasInOpening = oldScroll >= openingTop && oldContentTop !== null && oldScroll < oldContentTop;
    opening.classList.toggle('is-enhanced', !shortStory);
    opening.classList.toggle('is-reduced-motion', reducedMotion.matches);
    opening.classList.toggle('is-fallback', leadFailed);
    leadVideo.controls = reducedMotion.matches && !leadFailed;
    leadVideo.autoplay = false;
    leadVideo.loop = false;
    leadVideo.pause();
    resetLeadSeek();
    if (changingLayout) {
      if (wasInOpening) window.scrollTo({top: openingTop, behavior: 'instant'});
      else if (oldContentTop !== null && oldScroll >= oldContentTop) {
        const newContentTop = content.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({top: oldScroll + newContentTop - oldContentTop, behavior: 'instant'});
      }
    }
    modeInitialized = true;
    scheduleOpening();
  }
  function arriveAtOpening() {
    // Initial anchor navigation can animate through the entire sticky opening
    // because the document uses smooth scrolling. Resolve that arrival before
    // fetching media; later, ordinary navigation keeps its normal behavior.
    requestAnimationFrame(() => {
      if (!arrivalResolved && initialArticleTarget && location.hash === initialHash) {
        initialArticleTarget.scrollIntoView({behavior: 'instant', block: 'start'});
      }
      arrivalResolved = true;
      arrivalReady = true;
      scheduleOpening();
    });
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
  leadVideo.addEventListener('loadedmetadata', () => {
    resetLeadSeek();
    scheduleOpening();
  });
  leadVideo.addEventListener('loadeddata', scheduleOpening);
  leadVideo.addEventListener('durationchange', scheduleOpening);
  leadVideo.addEventListener('error', () => {
    resetLeadSeek();
    leadFailed = true;
    setOpeningMode();
  });
  window.addEventListener('scroll', scheduleOpening, {passive: true});
  window.addEventListener('resize', scheduleOpening, {passive: true});
  window.addEventListener('load', arriveAtOpening, {once: true});
  window.addEventListener('pageshow', arriveAtOpening);
  window.addEventListener('pagehide', () => {
    arrivalReady = false;
    wallVideos.forEach(video => video.pause());
    leadVideo.pause();
  });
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
  if (document.readyState === 'complete') arriveAtOpening();
  else setTimeout(arriveAtOpening, 1500);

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
