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

function requestText(data, category) {
  return [
    `Serviciu: ${data.service || 'Solicitare generală'}`,
    `Categorie: ${category}`,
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
  const category = categoryField.selectedOptions[0].textContent;
  const body = requestText(data, category);
  const subject = form.dataset.subject + ' — ' + (selectedService === 'Feedback' ?
    serviceLabel.textContent : category);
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
const menu = document.querySelector('#mobile-menu');
const menuFirstLink = menu.querySelector('.mobile-nav a');
const pageContent = document.querySelectorAll('.skip-link, main, .site-footer');
const languageSwitch = header.querySelector('.language-switch');
const languageToggle = languageSwitch.querySelector('.language-trigger');
const languageOptions = languageSwitch.querySelector('.language-options');
const mobile = matchMedia('(max-width: 880px)');
let languagePinned = false;

function setMenu(open, restoreFocus = false) {
  if (menu.hasAttribute('data-open') === open) return;
  if (restoreFocus) menuToggle.focus({ preventScroll: true });
  menu.toggleAttribute('data-open', open);
  menu.inert = !open;
  menu.setAttribute('aria-hidden', String(!open));
  document.documentElement.classList.toggle('mobile-menu-open', open);
  for (const element of pageContent) element.inert = open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? menuToggle.dataset.closeLabel : menuToggle.dataset.openLabel);
  if (open) {
    menu.scrollTop = 0;
    menuFirstLink.focus({ preventScroll: true });
  }
}

function setLanguage(open) {
  languageOptions.hidden = !open;
  languageToggle.setAttribute('aria-expanded', String(open));
  if (open) setMenu(false);
  else languagePinned = false;
}

menuToggle.addEventListener('click', () => {
  const open = !menu.hasAttribute('data-open');
  setLanguage(false);
  setMenu(open, !open);
});

menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || dialog.open) return;
  if (!languageOptions.hidden) {
    setLanguage(false);
    languageToggle.focus();
  } else if (menu.hasAttribute('data-open')) {
    event.preventDefault();
    setMenu(false, true);
  }
});

mobile.addEventListener('change', () => {
  const menuFocused = menu.contains(document.activeElement) || document.activeElement === menuToggle;
  setMenu(false);
  setLanguage(false);
  if (menuFocused && !mobile.matches) header.querySelector('.site-nav a').focus({ preventScroll: true });
});

window.addEventListener('pageshow', (event) => {
  if (event.persisted) setMenu(false);
});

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
  menu.addEventListener('pointerover', warmNavigation, { passive: true });
  menu.addEventListener('focusin', warmNavigation);
}

const stack = document.querySelector('.service-stack');
if (stack) {
  const layers = Array.from(stack.children);
  const stacked = matchMedia('(min-height: 580px) and (prefers-reduced-motion: no-preference)');
  let frame = 0;

  function scheduleStackUpdate() {
    if (frame || !stacked.matches) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const positions = layers.map(layer => layer.getBoundingClientRect());
      for (const [index, rect] of positions.slice(0, -1).entries()) {
        const distance = positions[index + 1].top - rect.top;
        const covered = Math.max(0, Math.min(1, 1 - distance / rect.height)).toFixed(3);
        const panel = layers[index].firstElementChild;
        if (panel.style.getPropertyValue('--covered') !== covered) panel.style.setProperty('--covered', covered);
      }
    });
  }

  window.addEventListener('scroll', scheduleStackUpdate, { passive: true });
  window.addEventListener('resize', scheduleStackUpdate);
  stacked.addEventListener('change', scheduleStackUpdate);
  new ResizeObserver(scheduleStackUpdate).observe(stack);
  scheduleStackUpdate();
}

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
for (const stage of document.querySelectorAll('[data-reviews]')) {
  const reviews = Array.from(stage.querySelectorAll('.review-card'));
  if (reviews.length < 2) continue;
  const section = stage.closest('section');
  const controls = Array.from(section.querySelectorAll('[data-review-index]'));
  let current = 0;
  let touchStart;
  let outgoingAnimation;

  async function showReview(index) {
    if (index === current || outgoingAnimation) return;
    if (!reduceMotion.matches) {
      outgoingAnimation = reviews[current].animate([
        { opacity: 1, transform: 'translateY(0) scale(1)' },
        { opacity: 0, transform: 'translateY(10px) scale(.98)' },
      ], { duration: 400, easing: 'ease-in-out', fill: 'forwards' });
      await outgoingAnimation.finished;
    }
    reviews[current].setAttribute('aria-hidden', 'true');
    outgoingAnimation?.cancel();
    outgoingAnimation = null;
    controls[current].setAttribute('aria-pressed', 'false');
    current = index;
    reviews[current].setAttribute('aria-hidden', 'false');
    controls[current].setAttribute('aria-pressed', 'true');
    if (!reduceMotion.matches) {
      reviews[current].animate([
        { opacity: 0, transform: 'translateY(-10px) scale(.98)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' },
      ], { duration: 600, easing: 'ease-out' });
    }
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
