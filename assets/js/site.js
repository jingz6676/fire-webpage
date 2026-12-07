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
  const showcaseVideos = [...opening.querySelectorAll('.showcase-video')];
  const leadVideo = showcaseVideos[0];
  const showcaseToggle = document.getElementById('showcase-toggle');
  const visibleClips = new Set();
  let showcasePlaying = !reducedMotion.matches;
  let introActive = !reducedMotion.matches && showcaseVideos.length > 1;
  let introPlayed = 0;
  let previousIntroTime = null;
  let introFrame = null;
  opening.classList.add(introActive ? 'is-intro' : 'is-expanded');
  // Fetch the other openings while the lead plays, without starting hidden clips.
  showcaseVideos.slice(1).forEach(video => { video.preload = 'auto'; });

  function canPlayShowcase(video) {
    return showcasePlaying && visibleClips.has(video) && !document.hidden &&
      (!introActive || video === leadVideo);
  }
  function updateShowcaseControl() {
    const playing = showcaseVideos.some(video => !video.paused);
    showcaseToggle.classList.toggle('is-paused', !playing);
    showcaseToggle.setAttribute('aria-label', playing ? 'Pause videos' : 'Play videos');
  }
  function syncShowcase() {
    if (!canPlayShowcase(leadVideo)) previousIntroTime = null;
    showcaseVideos.forEach(video => {
      if (canPlayShowcase(video)) {
        video.play().catch(updateShowcaseControl);
      } else video.pause();
    });
    updateShowcaseControl();
  }
  function expandShowcase() {
    if (!introActive) return;
    introActive = false;
    previousIntroTime = null;
    if (introFrame !== null) leadVideo.cancelVideoFrameCallback?.(introFrame);
    introFrame = null;
    // Start the remaining visible clips before their CSS fade-in begins.
    syncShowcase();
    opening.classList.remove('is-intro');
    opening.classList.add('is-expanded');
  }
  function recordIntroProgress(mediaTime) {
    if (!introActive) return;
    if (canPlayShowcase(leadVideo) && !leadVideo.paused && !leadVideo.seeking) {
      if (previousIntroTime !== null) {
        let delta = mediaTime - previousIntroTime;
        if (delta < 0 && leadVideo.loop && Number.isFinite(leadVideo.duration)) delta += leadVideo.duration;
        // A seek or a long discontinuity is not time spent showing the motion.
        if (delta > 0 && delta < 1) introPlayed += delta;
      }
      previousIntroTime = mediaTime;
      if (introPlayed >= 3.5) expandShowcase();
    } else previousIntroTime = null;
  }
  function onIntroFrame(_now, metadata) {
    introFrame = null;
    recordIntroProgress(metadata.mediaTime);
    if (introActive) introFrame = leadVideo.requestVideoFrameCallback(onIntroFrame);
  }
  if (introActive && leadVideo.requestVideoFrameCallback) {
    introFrame = leadVideo.requestVideoFrameCallback(onIntroFrame);
  } else {
    leadVideo.addEventListener('timeupdate', () => recordIntroProgress(leadVideo.currentTime));
  }
  ['pause', 'waiting', 'seeking', 'emptied'].forEach(event => {
    leadVideo.addEventListener(event, () => { previousIntroTime = null; });
  });
  const clipObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.intersectionRatio >= 0.25) visibleClips.add(entry.target);
      else visibleClips.delete(entry.target);
    });
    syncShowcase();
  }, {threshold:[0,0.25]});
  showcaseVideos.forEach(video => {
    clipObserver.observe(video);
    video.addEventListener('playing', () => {
      if (!canPlayShowcase(video)) video.pause();
      updateShowcaseControl();
    });
    video.addEventListener('pause', updateShowcaseControl);
  });
  showcaseToggle.addEventListener('click', () => {
    showcasePlaying = !showcaseVideos.some(video => !video.paused);
    syncShowcase();
  });
  document.addEventListener('visibilitychange', syncShowcase);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      showcasePlaying = false;
      expandShowcase();
      syncShowcase();
    }
  });
  syncShowcase();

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
