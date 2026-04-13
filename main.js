/* ==============================================
   Collaborative Itinerary Mapper — main.js
   ============================================== */

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      // Stagger siblings that haven't revealed yet
      const parent = entry.target.parentElement;
      const pending = Array.from(parent.querySelectorAll('.reveal:not(.visible)'));
      const idx = pending.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, Math.max(0, idx * 75));
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach(el => revealObserver.observe(el));


/* ── ACTIVE SIDEBAR LINK ── */
const sections = document.querySelectorAll('section[id], .hero[id]');
const sidebarLinks = document.querySelectorAll('.sidebar__link[data-section]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        sidebarLinks.forEach(link => {
          const isActive = link.dataset.section === id;
          link.classList.toggle('active', isActive);
        });
      }
    });
  },
  { threshold: 0.35 }
);
sections.forEach(s => sectionObserver.observe(s));


/* ── MOBILE NAV ── */
const mobileToggle = document.getElementById('mobileToggle');
const mobileDrawer = document.getElementById('mobileDrawer');

mobileToggle.addEventListener('click', () => {
  const open = mobileDrawer.classList.toggle('open');
  mobileToggle.setAttribute('aria-expanded', open);
  const spans = mobileToggle.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

function closeMobileNav() {
  mobileDrawer.classList.remove('open');
  mobileToggle.setAttribute('aria-expanded', 'false');
  mobileToggle.querySelectorAll('span').forEach(s => {
    s.style.transform = '';
    s.style.opacity   = '';
  });
}
