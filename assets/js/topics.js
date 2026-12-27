// The shop and the bibliography render the same topic tags on different elements.
(() => {
  const bar = document.querySelector('.topics');
  const buttons = bar.querySelectorAll('[data-topic]');
  const works = [...document.querySelectorAll('[data-topics]')];
  const groups = document.querySelectorAll('.paper-group');
  const count = document.querySelector('.paper-count');
  const inventory = document.querySelector('.items');

  function filter(button) {
    const topic = button.dataset.topic;
    for (const tab of buttons) tab.setAttribute('aria-pressed', tab === button);
    for (const work of works) {
      work.hidden = topic !== 'all' && !work.dataset.topics.split(' ').includes(topic);
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-topics]:not([hidden])');
    const visible = works.filter(work => !work.hidden);
    if (count) count.textContent = visible.length;
    if (inventory) {
      inventory.dataset.filter = topic;
      inventory.style.setProperty('--matches', visible.length);
      inventory.dispatchEvent(new CustomEvent('filterpapers', {detail: visible}));
    } else if (document.querySelector('.work:target[hidden]')) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
  }
  for (const button of buttons) button.addEventListener('click', () => filter(button));
  window.addEventListener('hashchange', () => {
    if (document.querySelector('.work:target[hidden]')) {
      filter(buttons[0]);
      document.querySelector('.work:target').scrollIntoView();
    }
  });
  bar.hidden = false;
})();
