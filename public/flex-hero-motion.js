// The diagrams and text keep their original layout, even on language changes.
(() => {
  'use strict';

  const controls = {
    ko: ['애니메이션 일시정지', '애니메이션 재생'],
    en: ['Pause animation', 'Play animation'],
    ja: ['アニメーションを一時停止', 'アニメーションを再生'],
    'zh-CN': ['暂停动画', '播放动画'],
    'zh-TW': ['暫停動畫', '播放動畫'],
    de: ['Animation pausieren', 'Animation abspielen'],
    es: ['Pausar animación', 'Reproducir animación'],
    fr: ['Mettre l’animation en pause', 'Lire l’animation'],
    ru: ['Приостановить анимацию', 'Воспроизвести анимацию'],
  };

  // Block-level headings span the whole column. Only their actual glyphs and
  // the clickable controls need clearance. Do not force new line breaks.
  function textBounds(copy) {
    const boxes = [];
    const range = document.createRange();
    for (const el of copy.querySelectorAll('h1, p')) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        if (!walker.currentNode.textContent.trim()) continue;
        range.selectNodeContents(walker.currentNode);
        boxes.push(...range.getClientRects());
      }
    }
    for (const link of copy.querySelectorAll('.actions > *')) {
      boxes.push(link.getBoundingClientRect());
    }
    return boxes.filter(box => box.width && box.height);
  }

  function availableSpace(parent, copy, diagram) {
    const outer = parent.getBoundingClientRect();
    const text = copy.getBoundingClientRect();
    const panel = diagram?.getBoundingClientRect();
    const inset = Math.max(12, Math.min(36, outer.width * .016));
    const limit = panel ? 820 : 860;
    const minimum = panel ? 190 : 245;
    let best;
    function fit(left, right, top, bottom, penalty = 0) {
      const width = Math.floor(Math.min(right - left, (bottom - top) * 1.9, limit));
      if (width < minimum || !Number.isFinite(width)) return;
      const score = width - penalty;
      if (best && best.score >= score) return;
      best = {
        width, score,
        x: Math.round((left + right - width) / 2 - outer.left),
        y: Math.round((top + bottom - width / 1.9) / 2 - outer.top),
      };
    }

    if (panel && panel.top >= text.bottom) {
      // Stacked tablet layout can leave room next to the original process panel.
      fit(panel.right + inset, outer.right, panel.top, panel.bottom);
      return best;
    }
    const boxes = textBounds(copy);
    if (!boxes.length) return;
    const right = panel ? panel.left - inset : copy.querySelector('h1').getBoundingClientRect().right;
    const top = panel ? Math.min(text.top, panel.top) : outer.top + 14;
    const bottom = panel ? Math.max(text.bottom, panel.bottom) : outer.bottom - 14;
    const edge = rows => Math.max(...rows.map(row => row.right)) + inset;
    fit(edge(boxes), right, top, bottom);

    // If a long headline uses the entire top row, use the open space to the
    // right of the lower copy. Prefer a centered placement at similar sizes.
    if (panel) {
      const below = copy.querySelector('h1').getBoundingClientRect().bottom + inset;
      const lower = boxes.filter(row => row.bottom > below - inset);
      if (lower.length) fit(edge(lower), right, below, bottom + 16, 40);
    }
    return best;
  }

  window.flexHeroMotion = (selector, draw) => {
    const stage = document.querySelector(selector);
    if (!stage) return;
    const parent = stage.parentElement;
    const inline = stage.hasAttribute('data-flex-workflow');
    const diagram = inline ? null : parent.querySelector('.es-diagram');
    const copy = diagram ? parent.firstElementChild : parent;
    const poster = stage.querySelector('img');
    const canvas = stage.querySelector('canvas');
    const button = stage.querySelector('button');
    const ctx = canvas.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const duration = Number(stage.dataset.seconds) * 1000;
    const supported = !!ctx?.roundRect && !!window.IntersectionObserver;
    let visible = false, paused = false, elapsed = 0, previous = 0, frame;

    function paint() {
      ctx.setTransform(canvas.width / 760, 0, 0, canvas.height / 400, 0, 0);
      ctx.clearRect(0, 0, 760, 400);
      draw(ctx, elapsed / 1000);
    }
    function tick(now) {
      if (now - previous >= 32) {
        elapsed = (elapsed + Math.min(80, now - previous)) % duration;
        previous = now;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      const labels = controls[document.documentElement.lang] || controls.en;
      button.setAttribute('aria-label', labels[paused ? 1 : 0]);
      button.dataset.paused = String(paused);
      if (stage.hidden || !supported || (reduce.matches && !inline)) {
        if (poster) poster.hidden = false;
        canvas.hidden = button.hidden = true;
        return;
      }
      if (!visible || document.hidden) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const width = Math.round(stage.clientWidth * dpr);
      const height = Math.round(stage.clientHeight * dpr);
      if (!width || !height) return;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      paint();
      if (poster) poster.hidden = true;
      canvas.hidden = false;
      button.hidden = reduce.matches;
      if (!paused && !reduce.matches) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function layout() {
      if (inline) {
        stage.hidden = !supported;
        sync();
        return;
      }
      const space = availableSpace(parent, copy, diagram);
      stage.hidden = !space;
      if (space) {
        stage.style.left = space.x + 'px';
        stage.style.top = space.y + 'px';
        stage.style.width = space.width + 'px';
      }
      sync();
    }

    button.addEventListener('click', () => { paused = !paused; sync(); });
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('flex:languagechanged', layout);
    reduce.addEventListener('change', sync);
    if (supported) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }).observe(stage);
    }
    if (window.ResizeObserver) {
      const resize = new ResizeObserver(layout);
      for (const el of new Set([parent, copy, diagram, copy.querySelector('h1'), copy.querySelector('.actions')])) {
        if (el) resize.observe(el);
      }
    } else {
      window.addEventListener('resize', layout);
    }
    document.fonts?.ready.then(layout);
    layout();
  };
})();
