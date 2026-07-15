// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Active link highlighting on scroll
const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.nav-links a');
const setActive = () => {
  let current = 'home';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.id;
  });
  links.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
};
window.addEventListener('scroll', setActive);
setActive();

// Terminal-style typing animation in the hero panel
const typeLogEl = document.getElementById('typeLog');
const logLines = [
  { text: '$ verify --document contract_final.pdf', cls: 'dim' },
  { text: '> reading X.509 certificate chain...', cls: 'dim' },
  { text: '> extracting signer CN...', cls: 'dim' },
  { text: '> matching CN against stamped name...', cls: 'dim' },
  { text: '✓ signature valid', cls: 'ok' },
  { text: '✓ signed by: Shivani Bhople', cls: 'ok' },
  { text: '✓ status: VERIFIED', cls: 'ok' },
];

function typeLog(el, lines) {
  if (!el) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    el.innerHTML = lines.map(l => `<div class="${l.cls}">${l.text}</div>`).join('');
    return;
  }

  let lineIndex = 0;
  let charIndex = 0;
  el.innerHTML = '';

  function typeChar() {
    if (lineIndex >= lines.length) {
      // restart loop after a pause
      setTimeout(() => {
        el.innerHTML = '';
        lineIndex = 0;
        charIndex = 0;
        typeChar();
      }, 2200);
      return;
    }
    const line = lines[lineIndex];
    if (charIndex === 0) {
      const div = document.createElement('div');
      div.className = line.cls;
      div.innerHTML = '<span class="caret"></span>';
      el.appendChild(div);
    }
    const currentDiv = el.lastElementChild;
    charIndex++;
    currentDiv.innerHTML = line.text.slice(0, charIndex) + '<span class="caret"></span>';

    if (charIndex >= line.text.length) {
      currentDiv.innerHTML = line.text;
      lineIndex++;
      charIndex = 0;
      setTimeout(typeChar, 260);
    } else {
      setTimeout(typeChar, 18);
    }
  }
  typeChar();
}
typeLog(typeLogEl, logLines);

// Contact form -> opens the user's email client with a pre-filled message
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = data.get('name');
  const email = data.get('email');
  const message = data.get('message');

  const to = 'shivanibhoplesb@gmail.com'; // TODO: replace with your real email
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
});
