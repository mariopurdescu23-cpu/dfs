const dialog = document.querySelector('#request-dialog');
const dialogContent = dialog.querySelector('.dialog-inner');
const form = document.querySelector('#request-form');
const serviceLabel = document.querySelector('#request-service');
const categoryField = document.querySelector('#category');
const categoryGroup = document.querySelector('#request-category-field');
const requestTitle = document.querySelector('#request-title');
const messageLabel = form.querySelector('[for="message"]');
const requestGuide = dialog.querySelector('.request-guide');
const feedbackGuide = dialog.querySelector('.feedback-guide');
const fallbackLink = document.querySelector('#email-fallback');
const formStatus = document.querySelector('#form-status');
const fallbackAddress = fallbackLink.getAttribute('href');
const focusDialogTitle = matchMedia('(pointer: coarse), (max-height: 520px)');
let selectedService = '';

function openRequest(trigger) {
  form.reset();
  const feedback = trigger.hasAttribute('data-feedback');
  selectedService = trigger.dataset.service || '';
  serviceLabel.textContent = trigger.dataset.serviceLabel || form.dataset.contact;
  categoryField.value = trigger.dataset.category || 'Consultanță';
  categoryGroup.hidden = feedback;
  requestGuide.hidden = feedback;
  feedbackGuide.hidden = !feedback;
  requestTitle.textContent = feedback ? requestTitle.dataset.feedbackTitle : requestTitle.dataset.requestTitle;
  messageLabel.textContent = feedback ? messageLabel.dataset.feedbackMessage : messageLabel.dataset.requestMessage;
  formStatus.hidden = true;
  fallbackLink.hidden = true;
  dialog.showModal();
  dialogContent.scrollTop = 0;
  const focusTarget = focusDialogTitle.matches ? requestTitle : form.elements.name;
  focusTarget.focus({ preventScroll: true });
}

for (const trigger of document.querySelectorAll('[data-request]')) {
  trigger.addEventListener('click', () => openRequest(trigger));
}
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

function requestText(data) {
  return [
    `Serviciu: ${data.service || 'Solicitare generală'}`,
    `Categorie: ${data.category}`,
    `Nume: ${data.name}`,
    `Companie: ${data.company || '—'}`,
    `E-mail: ${data.email}`,
    `Telefon: ${data.phone || '—'}`,
    '',
    data.message,
  ].join('\r\n');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  Object.keys(data).forEach((key) => { data[key] = data[key].trim(); });
  data.service = selectedService;
  const body = requestText(data);
  const subject = form.dataset.subject + ' — ' + (selectedService === 'Feedback' ?
    serviceLabel.textContent : categoryField.selectedOptions[0].textContent);
  fallbackLink.href = `${fallbackAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  fallbackLink.hidden = false;
  formStatus.textContent = form.dataset.emailReady;
  formStatus.hidden = false;
  fallbackLink.click();
});

form.addEventListener('input', () => {
  fallbackLink.hidden = true;
  formStatus.hidden = true;
});

const header = document.querySelector('.site-header');
const menuToggle = header.querySelector('.menu-toggle');
const navigation = header.querySelector('.site-nav');
const languageSwitch = header.querySelector('.language-switch');
const languageToggle = languageSwitch.querySelector('.language-trigger');
const languageOptions = languageSwitch.querySelector('.language-options');
const mobile = matchMedia('(max-width: 880px)');
header.dataset.menuReady = '';
let languagePinned = false;

function setMenu(open) {
  header.toggleAttribute('data-menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? menuToggle.dataset.closeLabel : menuToggle.dataset.openLabel);
}

function setLanguage(open) {
  languageOptions.hidden = !open;
  languageToggle.setAttribute('aria-expanded', String(open));
  if (open) setMenu(false);
  else languagePinned = false;
}

menuToggle.addEventListener('click', () => {
  const open = !header.hasAttribute('data-menu-open');
  setLanguage(false);
  setMenu(open);
  if (open) navigation.querySelector('a').focus();
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !languageOptions.hidden) {
    setLanguage(false);
    languageToggle.focus();
    return;
  }
  if (event.key === 'Escape' && header.hasAttribute('data-menu-open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

header.addEventListener('focusout', (event) => {
  if (!dialog.open && !header.contains(event.relatedTarget)) setMenu(false);
});

mobile.addEventListener('change', () => setMenu(false));

languageToggle.addEventListener('click', () => {
  if (languagePinned) {
    setLanguage(false);
  } else {
    languagePinned = true;
    setLanguage(true);
  }
});
languageSwitch.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') setLanguage(true);
});
languageSwitch.addEventListener('pointerleave', (event) => {
  if (event.pointerType === 'mouse' && !languagePinned && !languageSwitch.contains(document.activeElement)) setLanguage(false);
});
languageSwitch.addEventListener('focusout', (event) => {
  if (!languageSwitch.contains(event.relatedTarget)) setLanguage(false);
});
document.addEventListener('pointerdown', (event) => {
  if (!languageSwitch.contains(event.target)) setLanguage(false);
});

if (location.protocol !== 'file:' && !navigator.connection?.saveData) {
  const prefetched = new Set();

  function warmNavigation(event) {
    const link = event.target.closest('a[href]');
    if (!link || link.origin !== location.origin || link.pathname === location.pathname || prefetched.has(link.pathname)) return;
    prefetched.add(link.pathname);
    const hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.href = link.href;
    document.head.append(hint);
  }

  header.addEventListener('pointerover', warmNavigation, { passive: true });
  header.addEventListener('focusin', warmNavigation);
}

for (const stage of document.querySelectorAll('[data-reviews]')) {
  const reviews = Array.from(stage.querySelectorAll('.review-card'));
  if (reviews.length < 2) continue;
  const section = stage.closest('section');
  const controls = Array.from(section.querySelectorAll('[data-review-index]'));
  let current = 0;
  let touchStart;

  function showReview(index) {
    if (index === current) return;
    reviews[current].hidden = true;
    controls[current].setAttribute('aria-pressed', 'false');
    current = index;
    reviews[current].hidden = false;
    controls[current].setAttribute('aria-pressed', 'true');
  }

  function adjacent(direction) {
    return (current + direction + reviews.length) % reviews.length;
  }

  controls.forEach((control, index) => {
    control.addEventListener('click', () => showReview(index));
    control.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const next = adjacent(event.key === 'ArrowRight' ? 1 : -1);
      showReview(next);
      controls[next].focus();
    });
  });

  stage.addEventListener('touchstart', (event) => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  stage.addEventListener('touchend', (event) => {
    if (!touchStart) return;
    const end = event.changedTouches[0];
    const x = end.clientX - touchStart.clientX;
    const y = end.clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(x) >= 44 && Math.abs(x) > Math.abs(y)) showReview(adjacent(x < 0 ? 1 : -1));
  }, { passive: true });
  stage.addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });
}
