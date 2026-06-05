/* ── Accordion ── */
document.querySelectorAll('.acc-header').forEach(header => {
  header.addEventListener('click', () => {
    const body = header.nextElementSibling;
    const isOpen = header.classList.contains('active');

    // Close all
    document.querySelectorAll('.acc-header').forEach(h => {
      h.classList.remove('active');
      h.nextElementSibling.style.maxHeight = null;
    });

    // Open clicked if it was closed
    if (!isOpen) {
      header.classList.add('active');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
});

/* ── Tour booking modal ── */
const tourModal      = document.getElementById('tourModal');
const tourModalClose = document.getElementById('tourModalClose');
const openModalBtns  = document.querySelectorAll('[data-open-modal]');
const tourForm       = document.getElementById('tourBookingForm');
const tourFormMsg    = document.getElementById('tourFormMessage');

function openModal() {
  if (!tourModal) return;
  tourModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  if (!tourModal) return;
  tourModal.classList.remove('active');
  document.body.style.overflow = '';
}

openModalBtns.forEach(btn => btn.addEventListener('click', openModal));
if (tourModalClose) tourModalClose.addEventListener('click', closeModal);
if (tourModal) tourModal.addEventListener('click', e => { if (e.target === tourModal) closeModal(); });

/* ── Tour form (Formspree) ── */
if (tourForm) {
  tourForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = tourForm.querySelector('.form-submit');
    const orig = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;

    try {
      const res = await fetch(tourForm.action, {
        method: 'POST',
        body: new FormData(tourForm),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        tourFormMsg.textContent = "Thank you! We'll contact you shortly to confirm your booking.";
        tourFormMsg.className = 'form-message success';
        tourForm.reset();
        setTimeout(closeModal, 3500);
      } else { throw new Error(); }
    } catch {
      tourFormMsg.textContent = 'Something went wrong. Please email temirtravel2024@gmail.com';
      tourFormMsg.className = 'form-message error';
    } finally {
      btn.textContent = orig;
      btn.disabled = false;
    }
  });
}
