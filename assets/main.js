/* =========================================================
   Private Credit AI — Main JS
   EmailJS constants: swap these three values in one place
   ========================================================= */

const EMAILJS_SERVICE_ID  = 'service_6nnadxl';
const EMAILJS_TEMPLATE_ID = 'template_qcpuctb';
const EMAILJS_PUBLIC_KEY  = '23CKkSUy3hM8ouO6e';

/* =========================================================
   EmailJS init
   ========================================================= */
(function initEmailJS() {
  if (typeof emailjs === 'undefined') return;
  emailjs.init(EMAILJS_PUBLIC_KEY);
})();

/* =========================================================
   Form handler — works for every form on the site
   ========================================================= */
function handleForm(formEl) {
  if (!formEl) return;

  const submitBtn = formEl.querySelector('[type="submit"]');
  const successEl = formEl.closest('.form-wrapper')?.querySelector('.form-success')
                 || formEl.parentElement.querySelector('.form-success');
  const errorEl   = formEl.querySelector('.form-error');

  formEl.addEventListener('submit', function (e) {
    e.preventDefault();

    if (typeof emailjs === 'undefined') {
      showError('EmailJS failed to load. Please refresh and try again.');
      return;
    }

    const btnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    if (errorEl) errorEl.style.display = 'none';

    const data = {};
    new FormData(formEl).forEach((val, key) => { data[key] = val; });
    data.page = window.location.pathname;
    data.submitted_at = new Date().toISOString();

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, data)
      .then(() => {
        formEl.style.display = 'none';
        if (successEl) successEl.style.display = 'block';
      })
      .catch((err) => {
        console.error('EmailJS error:', err);
        showError('Something went wrong. Please try again or email us directly.');
        submitBtn.disabled = false;
        submitBtn.textContent = btnText;
      });

    function showError(msg) {
      if (!errorEl) return;
      errorEl.textContent = msg;
      errorEl.style.display = 'block';
    }
  });
}

/* Attach handler to every form on page load */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('form[data-emailjs]').forEach(handleForm);
});

/* =========================================================
   Nav — mobile toggle + scroll shrink
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav__toggle');
  const links  = document.querySelector('.nav__links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });

    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => links.classList.remove('open'));
    });
  }
});

/* =========================================================
   Smooth scroll for anchor links
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
});

/* =========================================================
   FAQ accordion
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.faq-item__q').forEach(btn => {
    btn.addEventListener('click', function () {
      const item = this.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
});

/* =========================================================
   Chatbot pre-fill utility (called from chatbot.js)
   ========================================================= */
function prefillForm(role, interest) {
  const roleSelect     = document.querySelector('#lead-role, [name="role"]');
  const interestSelect = document.querySelector('#lead-interest, [name="interest"]');

  if (roleSelect && role) {
    roleSelect.value = role;
    roleSelect.dispatchEvent(new Event('change'));
  }
  if (interestSelect && interest) {
    interestSelect.value = interest;
    interestSelect.dispatchEvent(new Event('change'));
  }
}

function scrollToForm() {
  const form = document.querySelector('#get-access, .form-card, form[data-emailjs]');
  if (!form) return;
  const offset = 80;
  const top = form.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}
