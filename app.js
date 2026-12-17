const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
}
menu?.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
nav?.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav?.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const examples = [
  [[0,1], 'Tickets / main · Claude + Antigravity · Test the last seat.'],
  [[2], 'Attendance / main · Codex · Validate student IDs.'],
  [[1,3], 'Marks / main · Antigravity + Agent N · Check rounding rules.'],
  [[0,2], 'Portfolio / redesign · Claude + Codex · Review mobile layout.']
];
const projects = document.querySelectorAll('[data-project]');
projects.forEach((button, index) => button.onclick = () => {
  const [active, message] = examples[index];
  document.querySelector('.paths path').setAttribute('d', active.map(
    i => `M${50 + index * 100} 0V18H${50 + i * 100}V36`
  ).join(' '));
  projects.forEach(item => item.setAttribute('aria-pressed', item === button));
  document.querySelectorAll('.agents div').forEach((item, i) => item.classList.toggle('active', active.includes(i)));
  document.querySelector('output').textContent = message;
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.remove('waiting');
      observer.unobserve(entry.target);
    }
  }));
  document.querySelectorAll('.reveal').forEach(section => {
    if (section.getBoundingClientRect().top >= innerHeight) section.classList.add('waiting');
    observer.observe(section);
  });
}
const motion = document.querySelector('#motion');
if (motion) {
  const paused = matchMedia('(prefers-reduced-motion: reduce)');
  function setPaused(on) {
    document.body.classList.toggle('paused', on);
    motion.textContent = on ? 'Play motion' : 'Pause motion';
    motion.setAttribute('aria-pressed', on);
  }
  motion.hidden = false;
  setPaused(paused.matches);
  motion.onclick = () => setPaused(!document.body.classList.contains('paused'));
}
document.querySelectorAll('pre').forEach(block => {
  const button = document.createElement('button');
  button.textContent = 'Copy';
  button.setAttribute('aria-live','polite');
  button.onclick = async () => {
    const code = block.querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      button.textContent = 'Ctrl + C';
    }
    setTimeout(() => button.textContent = 'Copy', 2200);
  };
  block.append(button);
});
