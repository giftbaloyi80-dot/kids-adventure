const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '✕' : '☰';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
  if (toggle) toggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Replace this placeholder with the business's real WhatsApp number, including country code.
const WHATSAPP_NUMBER = '27734657775';
document.getElementById('quote-form')?.addEventListener('submit', event => {
  event.preventDefault();
  if (!WHATSAPP_NUMBER) {
    alert('The WhatsApp number has not been added yet. Please contact Kids Adventure directly for now.');
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = [
    'Hi Kids Adventure! I would like to request a quote.',
    '',
    'Name: ' + data.get('name'),
    'Contact number: ' + data.get('phone'),
    'Interested in: ' + data.get('interest'),
    'More details: ' + (data.get('message') || 'Not provided')
  ].join('\n');
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message), '_blank', 'noopener');
});