(() => {
  const root = document.documentElement;
  const theme = document.querySelector('#theme');
  const menu = document.querySelector('#menu');
  const navigation = document.querySelector('#navigation');
  const language = document.querySelector('#language');
  const portraitLink = document.querySelector('.portrait-link');
  const portrait = document.querySelector('#portrait');

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Private browsing */ }
  }

  document.querySelector('.tools').hidden = false;
  theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', dark);
    save('mc-theme', root.dataset.theme);
  });

  language.addEventListener('click', () => {
    root.lang = root.lang === 'en' ? 'zh-CN' : 'en';
    save('mc-language', root.lang);
  });

  function setMenu(open) {
    menu.setAttribute('aria-expanded', open);
    navigation.classList.toggle('open', open);
  }
  menu.addEventListener('click', event => {
    const open = !navigation.classList.contains('open');
    setMenu(open);
    if (open && event.detail === 0) navigation.querySelector('a').focus();
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });

  if (portrait && portrait.showModal) {
    portraitLink.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      portrait.showModal();
    });
    portrait.addEventListener('click', event => {
      if (event.target === portrait) portrait.close();
    });
  }
})();
