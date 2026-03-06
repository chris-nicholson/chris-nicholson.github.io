/* =========================================================
   YEAR
   ========================================================= */
document.getElementById('year').textContent = new Date().getFullYear();

/* =========================================================
   NAV — scrolled state + active link highlighting
   ========================================================= */
const header   = document.querySelector('.site-header');
const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
  // Scrolled border
  header.classList.toggle('scrolled', window.scrollY > 10);

  // Active nav link
  let current = '';
  sections.forEach(section => {
    const sectionTop    = section.offsetTop - 90;
    const sectionBottom = sectionTop + section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${current}`
    );
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* =========================================================
   SMOOTH SCROLL — prevent jump, account for fixed nav
   ========================================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const targetId = anchor.getAttribute('href');
    const target   = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const navHeight = document.querySelector('.site-header').offsetHeight;
    const top       = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =========================================================
   REVEAL ON SCROLL (IntersectionObserver)
   ========================================================= */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

// Add reveal class to elements we want to animate in
const revealTargets = [
  '.section__header',
  '.home__content',
  '.about__bio',
  '.about__card',
  '.post',
  '.contact__intro',
  '.contact__links',
];

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger same-parent siblings
    el.style.transitionDelay = `${i * 0.06}s`;
    revealObserver.observe(el);
  });
});

// Immediately reveal anything already in viewport on load
window.addEventListener('load', () => {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('visible');
      revealObserver.unobserve(el);
    }
  });
});

/* =========================================================
   CURSOR ACCENT — subtle color trail on about cards
   ========================================================= */
const colorMap = {
  mint:    'var(--mint)',
  coral:   'var(--coral)',
  lilac:   'var(--lilac)',
  glacier: 'var(--glacier)',
};

document.querySelectorAll('.about__card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    const color = colorMap[card.dataset.color];
    if (color) card.style.setProperty('--card-accent', color);
  });
});

