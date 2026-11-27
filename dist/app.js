const dialog = document.querySelector('#request-dialog');
const dialogContent = dialog.querySelector('.dialog-inner');
const form = document.querySelector('#request-form');
const serviceLabel = document.querySelector('#request-service');
const categoryField = document.querySelector('#category');
const requestTitle = document.querySelector('#request-title');
const fallbackLink = document.querySelector('#email-fallback');
const formStatus = document.querySelector('#form-status');
const fallbackAddress = fallbackLink.getAttribute('href');
const submitButton = form.querySelector('[type="submit"]');
let selectedService = '';
let pending = false;
let lastSubmission = '';
let submissionId = '';

function openRequest(trigger) {
  form.reset();
  selectedService = trigger.dataset.service || '';
  serviceLabel.textContent = trigger.dataset.serviceLabel || form.dataset.contact;
  categoryField.value = trigger.dataset.category || 'Consultanță';
  formStatus.hidden = true;
  fallbackLink.hidden = true;
  dialog.showModal();
  dialogContent.scrollTop = 0;
  requestTitle.focus({ preventScroll: true });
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

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (pending) return;
  const data = Object.fromEntries(new FormData(form));
  Object.keys(data).forEach((key) => { data[key] = data[key].trim(); });
  data.service = selectedService;
  const category = categoryField.selectedOptions[0].textContent;
  const body = requestText(data, category);
  const subject = form.dataset.subject + ' — ' + category;
  const payload = JSON.stringify(data);
  fallbackLink.href = `${fallbackAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  fallbackLink.hidden = true;
  formStatus.hidden = false;
  formStatus.textContent = form.dataset.sending;
  pending = true;
  submitButton.disabled = true;
  let failureMessage = form.dataset.emailReady;

  try {
    if (location.protocol === 'file:') {
      failureMessage = form.dataset.localOnly;
      throw new Error('local');
    }
    if (payload !== lastSubmission) {
      lastSubmission = payload;
      submissionId = crypto.randomUUID();
    }
    const response = await fetch('/api/solicitari/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': submissionId },
      body: payload,
      signal: AbortSignal.timeout(16000),
    });
    const result = await response.json();
    if (response.status === 503) failureMessage = form.dataset.emailUnconfigured;
    else if (response.status === 502) failureMessage = form.dataset.emailDelivery;
    if (!response.ok || result.ok !== true) throw new Error('delivery');
    lastSubmission = '';
    form.reset();
    categoryField.value = data.category;
    formStatus.textContent = form.dataset.sent;
  } catch {
    formStatus.textContent = failureMessage;
    fallbackLink.hidden = false;
  } finally {
    pending = false;
    submitButton.disabled = false;
  }
});

form.addEventListener('input', () => {
  if (!pending) {
    fallbackLink.hidden = true;
    formStatus.hidden = true;
  }
});

const header = document.querySelector('.site-header');
const menuToggle = header.querySelector('.menu-toggle');
const menu = document.querySelector('#mobile-menu');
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
    menu.focus({ preventScroll: true });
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
  if (event.target.closest('a')) setMenu(false, true);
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
