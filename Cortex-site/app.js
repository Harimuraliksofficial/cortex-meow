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
  [[0,1], 'Tickets / main · Claude + Gemini · Test the last seat.'],
  [[2], 'Attendance / main · OpenCode · Validate student IDs.'],
  [[1,3], 'Marks / main · Gemini + Antigravity · Check rounding rules.'],
  [[0,2], 'Portfolio / redesign · Claude + OpenCode · Review mobile layout.']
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

/* Interactive presentation steps. Without JS, all examples stay visible. */
document.querySelectorAll('[data-walk]').forEach(walk => {
  const steps = walk.querySelector('.steps');
  const buttons = steps.querySelectorAll('button');
  const panels = walk.querySelectorAll('article');
  function showStep(index) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
    panels.forEach((panel, i) => panel.hidden = i !== index);
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => showStep(i)));
  showStep(0);
  steps.hidden = false;
});

const example = document.querySelector('#example');
if (example) {
  const note = [0.8, 0.6, 0];
  const queries = [[0.6, 0.8, 0], note, [0, 0, 1]];
  const messages = [
    document.querySelector('#match').textContent,
    'These two example vectors point in exactly the same direction.',
    'The vectors are perpendicular. Even the nearest note can be irrelevant, so a service could reject weak matches using a score threshold.'
  ];
  example.addEventListener('change', () => {
    const query = queries[example.selectedIndex];
    const score = note.reduce((sum, n, i) => sum + n * query[i], 0);
    document.querySelector('#similarity').textContent = score.toFixed(2);
    document.querySelector('.meter div').style.width = score * 100 + '%';
    document.querySelector('#math').textContent = note.map((n,i) => n + ' × ' + query[i]).join(' + ') + ' = ' + score.toFixed(2);
    document.querySelector('#match').textContent = messages[example.selectedIndex];
  });
}

const samples = document.querySelectorAll('.sample');
if (samples.length) {
  const bytes = Array.from(samples, sample =>
    new TextEncoder().encode(sample.querySelector('p').innerText).length);
  samples.forEach((sample, i) => {
    sample.querySelector('output').textContent = bytes[i] + ' bytes';
    sample.querySelector('.meter div').style.width = (100 * bytes[i] / bytes[0]) + '%';
  });
}
