// FOSSIL: a few small touches, in the spirit of nohello.net.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 0. Light/dark toggle. Defaults to the system theme; a manual pick is remembered.
//    Picking the theme the system already uses clears the override, so the page
//    goes back to following the system.
(function themeToggle() {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const media = window.matchMedia('(prefers-color-scheme: dark)');

  const systemTheme = () => (media.matches ? 'dark' : 'light');
  const savedTheme = () => {
    try {
      const t = localStorage.getItem('theme');
      return t === 'light' || t === 'dark' ? t : null;
    } catch {
      return null; // storage blocked (e.g. some privacy modes)
    }
  };

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.setAttribute('content', theme === 'dark' ? '#0f131c' : '#fefefe');
    }
    if (button != null) {
      const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`;
      button.setAttribute('aria-label', label);
      button.title = label;
    }
  }

  apply(savedTheme() ?? systemTheme());

  if (button != null) {
    button.hidden = false;
    button.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try {
        if (next === systemTheme()) localStorage.removeItem('theme');
        else localStorage.setItem('theme', next);
      } catch {
        // can't persist; the toggle still works for this visit
      }
      apply(next);
    });
  }

  // Follow live system changes, unless the visitor has picked a theme.
  media.addEventListener('change', () => {
    if (savedTheme() == null) apply(systemTheme());
  });
})();

// 1. Cycle the language name in "Why ___ rewrites get so much attention".
//    (The phenomenon isn't exclusive to Rust, after all.)
(function cycleLanguages() {
  const el = document.getElementById('lang');
  if (el == null || reduceMotion) return;

  const langs = ['Rust', 'Go', 'Zig', 'C++'];
  let i = 0;
  let text = langs[0];
  let deleting = false;

  function tick() {
    const target = langs[i];
    if (!deleting) {
      if (text === target) {
        deleting = true;
        return setTimeout(tick, 2600);
      }
      text = target.slice(0, text.length + 1);
      el.textContent = text;
      return setTimeout(tick, 90);
    }
    if (text.length > 0) {
      text = text.slice(0, -1);
      el.textContent = text || '​'; // keep line height while empty
      return setTimeout(tick, 60);
    }
    deleting = false;
    i = (i + 1) % langs.length;
    return setTimeout(tick, 250);
  }

  setTimeout(tick, 3000);
})();

// 2. Easter egg: type "rewrite" anywhere and the page fossilizes.
(function easterEgg() {
  const code = 'rewrite';
  let pos = 0;
  const toast = document.getElementById('fossilized-toast');

  document.addEventListener('keydown', (e) => {
    if (e.key === code[pos]) {
      pos += 1;
      if (pos === code.length) {
        pos = 0;
        const on = document.body.classList.toggle('fossilized');
        if (toast != null) {
          toast.textContent = on
            ? '🦴 This page has been preserved for future archaeologists.'
            : '✨ Freshly announced again.';
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 3200);
        }
      }
    } else {
      pos = e.key === code[0] ? 1 : 0;
    }
  });
})();
