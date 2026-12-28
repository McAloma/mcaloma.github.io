(() => {
  const list = document.querySelector('.paper-list');
  const papers = [...list.querySelectorAll('[data-select]')];
  const screen = document.querySelector('#results');
  const plots = screen.querySelectorAll('[data-result]');
  const descriptions = document.querySelectorAll('[data-paper]');
  const paging = screen.querySelector('.paging');
  let visible = papers;
  let current;
  let view = 'method';
  const player = window.PaperDiagrams?.createPlayer?.(screen, next => {
    if (next !== view) select(current, {mode: next});
  });

  function select(paper, {share = true, reveal = false, mode = view, restart = true} = {}) {
    current = paper;
    view = player ? mode : 'results';
    const id = paper.dataset.select;
    for (const link of papers) link.setAttribute('aria-pressed', link === paper);
    for (const plot of plots) {
      plot.hidden = plot.dataset.result !== id;
      if (!plot.hidden) player?.show(plot, view, restart);
    }
    for (const summary of descriptions) summary.hidden = summary.dataset.paper !== id;
    paging.querySelector('.position').textContent = (visible.indexOf(paper) + 1) + ' / ' + visible.length;
    paging.hidden = visible.length < 2;
    const hash = (view === 'results' ? '#results-' : '#paper-') + id;
    if (share && location.hash !== hash) history.replaceState(history.state, '', hash);
    if (reveal) {
      const block = matchMedia('(max-width: 910px)').matches ? 'start' : 'nearest';
      screen.scrollIntoView({block, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    }
  }

  // Without JavaScript each link still opens the corresponding full citation.
  for (const paper of papers) {
    paper.setAttribute('role', 'button');
    paper.setAttribute('aria-controls', 'results overview');
    paper.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(paper, {reveal: true, mode: 'method'});
    });
    paper.addEventListener('keydown', event => {
      if (event.key === ' ') {
        event.preventDefault();
        paper.click();
        return;
      }
      if (!event.key.startsWith('Arrow')) return;
      const columns = getComputedStyle(list).gridTemplateColumns.split(' ').length;
      const delta = {ArrowDown: columns, ArrowUp: -columns, ArrowLeft: -1, ArrowRight: 1}[event.key];
      if (!delta) return;
      event.preventDefault();
      const index = visible.indexOf(paper);
      const next = index + delta;
      if (event.key === 'ArrowDown' && next >= visible.length) visible[index % columns].focus();
      else if (event.key === 'ArrowUp' && next < 0) {
        visible[index + columns * Math.floor((visible.length - 1 - index) / columns)].focus();
      } else visible[(next + visible.length) % visible.length].focus();
    });
  }

  for (const button of paging.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => {
      const next = visible.indexOf(current) + Number(button.dataset.step);
      select(visible[(next + visible.length) % visible.length]);
    });
  }
  list.addEventListener('filterpapers', event => {
    visible = event.detail;
    if (visible.length) select(visible.includes(current) ? current : visible[0], {restart: false});
  });

  function localizeOptions() {
    const lang = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
    for (const option of screen.querySelectorAll('option')) option.textContent = option.dataset[lang];
  }
  localizeOptions();
  document.querySelector('#language').addEventListener('click', localizeOptions);
  for (const picker of screen.querySelectorAll('select')) {
    const cases = picker.closest('article').querySelectorAll('figure');
    const update = () => cases.forEach((figure, i) => { figure.hidden = i !== picker.selectedIndex; });
    picker.addEventListener('change', update);
    picker.parentElement.hidden = false;
    update();
  }

  const comparison = document.querySelector('.comparison');
  if (comparison.showModal) {
    for (const button of screen.querySelectorAll('.enlarge')) {
      const article = button.closest('article');
      button.hidden = false;
      button.addEventListener('click', () => {
        const row = article.querySelector('figure:not([hidden]) .retrieval');
        const label = article.querySelector('option:checked').textContent;
        comparison.querySelector('h2').textContent = article.querySelector('h3').textContent + ' · ' + label;
        comparison.dataset.tier = article.dataset.tier;
        comparison.querySelector('.retrieval').replaceChildren(...row.cloneNode(true).children);
        comparison.showModal();
      });
      for (const row of article.querySelectorAll('.retrieval')) {
        row.setAttribute('aria-haspopup', 'dialog');
        row.addEventListener('click', event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          button.click();
        });
      }
    }
    comparison.addEventListener('click', event => {
      if (event.target === comparison) comparison.close();
    });
  }

  function fromLink() {
    // Old bookmarks still open the corresponding paper.
    const match = location.hash.match(/^#(paper|equip|results)-(.+)$/);
    const paper = match && papers.find(link => link.dataset.select === match[2]);
    if (paper?.hidden) document.querySelector('[data-topic="all"]').click();
    if (paper) select(paper, {reveal: true, mode: match[1] === 'results' ? 'results' : 'method'});
    else if (!current) select(papers[0], {share: false});
  }
  fromLink();
  window.addEventListener('hashchange', fromLink);
})();
