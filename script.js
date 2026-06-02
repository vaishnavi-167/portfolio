/* =============================================
   CURSOR GLOW — follows mouse pointer
============================================= */
const glow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});

/* =============================================
   NAVBAR — adds shadow class on scroll
============================================= */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* =============================================
   HAMBURGER MENU — toggle open/close
============================================= */
const ham        = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

/* Close mobile menu when any link is clicked */
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    ham.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* =============================================
   SCROLL REVEAL — IntersectionObserver
   Animates .reveal, .reveal-l, .reveal-r
   elements as they enter the viewport
============================================= */
const revealEls = document.querySelectorAll('.reveal, .reveal-l, .reveal-r');
const observer  = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

/* =============================================
   CONTACT FORM — send button feedback
============================================= */
const form = document.getElementById('contactForm');
const sendBtn = document.getElementById('sendBtn');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  sendBtn.textContent = 'Sending...';

  emailjs.sendForm(
    'service_7kbbz0e',
    'template_zxpfvx8',
    this
  )
  .then(() => {

    sendBtn.textContent = '✓ Message Sent!';
    sendBtn.style.background = '#34d399';
    sendBtn.style.boxShadow = '0 0 28px rgba(52,211,153,0.4)';

    form.reset();

    setTimeout(() => {
      sendBtn.textContent = 'Send Message';
      sendBtn.style.background = 'var(--teal)';
      sendBtn.style.boxShadow = '0 0 28px var(--teal-glow)';
    }, 3000);

  })
  .catch(() => {

    sendBtn.textContent = 'Message Failed!';

    setTimeout(() => {
      sendBtn.textContent = 'Send Message';
    }, 3000);

  });
});

/* =============================================
   ACTIVE NAV HIGHLIGHT — highlights current
   section link in navbar as user scrolls
============================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--teal)'
      : '';
  });
});
