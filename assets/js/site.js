const root = document.documentElement;

// Theme
const themeButton = document.querySelector('.theme-button');
const labelTheme = () => {
  themeButton.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
};
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  labelTheme();
});
labelTheme();

// Menu on small screens
const menuButton = document.querySelector('.menu-button');
const setMenu = open => {
  document.body.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', open);
};
menuButton.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
document.querySelector('main').addEventListener('click', () => setMenu(false));
document.querySelectorAll('.sidebar a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); menuButton.focus(); }
});

// Contents list and math in notes
const toc = document.querySelector('.toc');
if (toc) {
  const headings = document.querySelectorAll('.note h2[id]');
  headings.forEach(h => {
    const a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    toc.append(a);
  });
  toc.hidden = headings.length < 2;
}
if (window.renderMathInElement) {
  renderMathInElement(document.querySelector('main'), {
    delimiters: [
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false }
    ]
  });
}

// Highlight the current heading in a note's contents list
const follow = (items, onChange) => {
  let last;
  const update = () => {
    let now = items[0];
    for (const item of items) if (item.target.getBoundingClientRect().top < innerHeight * 0.4) now = item;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = items[items.length - 1];
    if (now !== last) onChange(last = now);
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
};
if (toc && !toc.hidden) {
  const items = [...toc.children].map(link => ({ link, target: document.getElementById(decodeURIComponent(link.hash.slice(1))) }));
  follow(items, item => items.forEach(i => i === item ? i.link.setAttribute('aria-current', 'true') : i.link.removeAttribute('aria-current')));
}

// Copy citation
document.querySelectorAll('.copy').forEach(button => button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = 'Copied';
  } catch (e) {
    button.textContent = 'Could not copy';
  }
  setTimeout(() => { button.textContent = 'Copy citation'; }, 1800);
}));

// Notes topic filter
const topicButtons = [...document.querySelectorAll('.topic-buttons button')];
topicButtons.forEach(button => button.addEventListener('click', () => {
  const topic = button.dataset.topic;
  topicButtons.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('.items .row').forEach(row => {
    row.hidden = topic !== '' && row.dataset.topic !== topic;
  });
}));
