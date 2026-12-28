// One canvas and one timeline for the entire paper collection.
(() => {
  const diagrams = window.PaperDiagrams;
  if (!diagrams) return;
  diagrams.createPlayer = (screen, onView) => {
    const controls = screen.querySelector('.view-controls');
    const method = screen.querySelector('.method');
    const canvas = method.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const caption = method.querySelector('.method-caption');
    const modes = controls.querySelectorAll('[data-view]');
    const playback = controls.querySelector('.playback');
    const toggle = playback.querySelector('.play-toggle');
    const stages = [...method.querySelectorAll('.stages button')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const duration = 10200;
    let article, scene, color, zh, active, frame, lastTime, progress, stopAt;
    let playing = false;
    let visible = !('IntersectionObserver' in window);

    function render() {
      if (!scene || method.hidden) return;
      scene.render(ctx, progress, color, zh);
      const index = Math.min(stages.length - 1, Math.floor(progress * stages.length));
      if (index !== active) {
        active = index;
        caption.textContent = scene.steps[index][zh ? 3 : 2];
        stages.forEach((button, i) => button.setAttribute('aria-current', i === index ? 'step' : 'false'));
      }
      const fill = (progress * stages.length - index) * 100;
      stages[index].style.setProperty('--played', fill + '%');
    }

    function updateLanguage() {
      if (!scene) return;
      zh = document.documentElement.lang === 'zh-CN';
      stages.forEach((button, i) => {
        const [enLabel, zhLabel, enText, zhText] = scene.steps[i];
        const label = zh ? zhLabel : enLabel;
        button.querySelector('strong').textContent = label;
        button.setAttribute('aria-label', label + '. ' + (zh ? zhText : enText));
      });
      active = null;
      render();
    }

    function tick(time) {
      if (lastTime === undefined) lastTime = time;
      if (time - lastTime >= 1000 / 32) {
        progress = Math.min(stopAt, progress + (time - lastTime) / duration);
        lastTime = time;
        render();
      }
      if (progress < stopAt) frame = requestAnimationFrame(tick);
      else play(false);
    }

    function play(start) {
      cancelAnimationFrame(frame);
      lastTime = undefined;
      playing = start;
      toggle.hidden = progress === 1;
      toggle.querySelector('.pause').hidden = !playing;
      toggle.querySelector('.play').hidden = playing;
      if (playing && visible && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function start(from, to = 1) {
      progress = from;
      stopAt = to;
      render();
      play(from < to);
    }

    function show(next, view, restart = true) {
      const changed = next !== article;
      if (changed) {
        article = next;
        scene = diagrams.get(article.dataset.result);
        article.querySelector('header').after(controls, method);
        color = getComputedStyle(article).getPropertyValue('--tier').trim();
      }
      const animated = !!scene && view === 'method';
      controls.hidden = !scene;
      for (const button of modes) button.setAttribute('aria-pressed', button.dataset.view === view);
      article.querySelector('.experiment').hidden = animated;
      playback.hidden = method.hidden = !animated;
      if (!animated) {
        play(false);
      } else if (changed || restart) {
        progress = reduced.matches ? 1 : 0;
        updateLanguage();
        stopAt = 1;
        play(!reduced.matches);
      }
    }

    for (const mode of modes) mode.addEventListener('click', () => onView(mode.dataset.view));
    toggle.addEventListener('click', () => {
      stopAt = 1;
      play(!playing);
    });
    playback.querySelector('.restart').addEventListener('click', () => start(0));
    stages.forEach((button, i) => button.addEventListener('click', () => {
      // Hold on the selected step, just before the next caption would appear.
      const end = i === stages.length - 1 ? 1 : (i + 1) / stages.length - .0001;
      start(reduced.matches ? end : i / stages.length, end);
    }));
    document.querySelector('#language').addEventListener('click', updateLanguage);
    reduced.addEventListener('change', () => {
      if (reduced.matches && !method.hidden) start(1);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        play(playing);
      }).observe(canvas);
    }
    document.addEventListener('visibilitychange', () => play(playing));
    document.fonts.ready.then(render);
    return { show };
  };
})();
