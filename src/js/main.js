/* ── Navbar scroll ── */
const navbar = document.getElementById('navbar');
const hasHero = document.querySelector('.hero');

function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.remove('navbar--transparent');
    navbar.classList.add('navbar--solid');
  } else {
    navbar.classList.remove('navbar--solid');
    navbar.classList.add('navbar--transparent');
  }
}

if (hasHero) {
  navbar.classList.add('navbar--transparent');
  window.addEventListener('scroll', updateNavbar, { passive: true });
} else {
  navbar.classList.add('navbar--solid');
}

/* ── Mobile nav ── */
const toggle = document.getElementById('navbarToggle');
const menu   = document.getElementById('navbarMenu');
const overlay = document.getElementById('navbarOverlay');

function openNav() {
  menu.classList.add('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeNav() {
  menu.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (toggle) toggle.addEventListener('click', () => menu.classList.contains('open') ? closeNav() : openNav());
if (overlay) overlay.addEventListener('click', closeNav);
document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', closeNav));

/* ── Video modal ── */
const videoModal     = document.getElementById('videoModal');
const videoIframe    = document.getElementById('videoIframe');
const watchVideoBtn  = document.getElementById('watchVideoBtn');
const videoClose     = document.getElementById('videoModalClose');
const VIDEO_SRC = 'https://www.youtube.com/embed/WNeVK08n9zs?si=IQWVK_MDL0Z32Va9&autoplay=1';

function openVideo() {
  if (!videoModal) return;
  videoIframe.src = VIDEO_SRC;
  videoModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeVideo() {
  if (!videoModal) return;
  videoModal.classList.remove('active');
  videoIframe.src = '';
  document.body.style.overflow = '';
}

if (watchVideoBtn) watchVideoBtn.addEventListener('click', openVideo);
if (videoClose) videoClose.addEventListener('click', closeVideo);
if (videoModal) videoModal.addEventListener('click', e => { if (e.target === videoModal) closeVideo(); });

/* ── Hero Swiper ── */
if (document.querySelector('.hero-swiper')) {
  new Swiper('.hero-swiper', {
    loop: true,
    speed: 1200,
    autoplay: { delay: 5500, disableOnInteraction: false },
    effect: 'fade',
    fadeEffect: { crossFade: true },
    pagination: { el: '.hero-swiper .swiper-pagination', clickable: true },
  });
}

/* ── Reviews Swiper ── */
if (document.querySelector('.reviews-swiper')) {
  new Swiper('.reviews-swiper', {
    loop: true,
    speed: 600,
    autoplay: { delay: 6500, disableOnInteraction: false },
    slidesPerView: 1,
    pagination: { el: '.reviews-swiper .swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.reviews-swiper .swiper-button-next',
      prevEl: '.reviews-swiper .swiper-button-prev',
    },
  });
}

/* ── Back to top ── */
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Contact form (Formspree) ── */
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = contactForm.querySelector('.form-submit');
    const orig = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;
    formMessage.className = 'form-message';
    formMessage.style.display = 'none';

    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        formMessage.textContent = "Thank you! We'll be in touch shortly.";
        formMessage.className = 'form-message success';
        contactForm.reset();
      } else {
        throw new Error();
      }
    } catch {
      formMessage.textContent = 'Something went wrong. Please email us directly at temirtravel2024@gmail.com';
      formMessage.className = 'form-message error';
    } finally {
      btn.textContent = orig;
      btn.disabled = false;
    }
  });
}
