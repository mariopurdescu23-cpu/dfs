// Cursor timing and hover states adapted from Aura's Cursor.svelte (MIT).
(() => {
  const pointer = window.gsap;
  if (!pointer) return;

  const motion = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
  const dot = document.querySelector('.pointer-dot');
  const label = document.querySelector('.pointer-label');
  const labelText = label.firstElementChild;
  const blue = getComputedStyle(document.documentElement).getPropertyValue('--blue').trim();
  const dotShadow = '0 0 0 3px rgba(255,255,255,0.85), 0 2px 10px rgba(10,10,10,0.15)';
  const ringShadow = '0 0 0 1.5px rgba(23,91,251,0.9)';
  let mode = 'hidden';

  pointer.set([dot, label], { xPercent: -50, yPercent: -50 });
  pointer.set(label, { scale: .4 });
  const xDot = pointer.quickTo(dot, 'x', { duration: .25, ease: 'power3' });
  const yDot = pointer.quickTo(dot, 'y', { duration: .25, ease: 'power3' });
  const xLabel = pointer.quickTo(label, 'x', { duration: .35, ease: 'power3' });
  const yLabel = pointer.quickTo(label, 'y', { duration: .35, ease: 'power3' });

  function applyMode(next) {
    if (mode === next) return;
    const initial = mode === 'hidden';
    mode = next;

    pointer.killTweensOf(label, 'scale,autoAlpha');
    pointer.killTweensOf(dot, 'autoAlpha,scale,backgroundColor,boxShadow');
    pointer.to(label, {
      scale: next === 'label' ? 1 : .4,
      autoAlpha: next === 'label' ? 1 : 0,
      duration: next === 'label' ? .4 : .3,
      ease: next === 'label' ? 'expo.out' : 'power2.in',
    });
    pointer.to(dot, {
      autoAlpha: next === 'dot' || next === 'ring' ? 1 : 0,
      duration: initial ? .3 : .2,
    });
    pointer.to(dot, {
      scale: next === 'ring' ? 3 : 1,
      backgroundColor: next === 'ring' ? 'rgba(23,91,251,0.12)' : blue,
      boxShadow: next === 'ring' ? ringShadow : dotShadow,
      duration: .3,
      ease: 'expo.out',
    });
  }

  function move(event) {
    if (event.pointerType !== 'mouse' || !motion.matches || document.querySelector('dialog[open]')) {
      applyMode('hidden');
      return;
    }

    xDot(event.clientX);
    yDot(event.clientY);
    xLabel(event.clientX);
    yLabel(event.clientY);

    const control = event.target.closest('a, button, [contenteditable="true"], [data-cursor-label]');
    if (control?.dataset.cursorLabel) {
      if (labelText.textContent !== control.dataset.cursorLabel) labelText.textContent = control.dataset.cursorLabel;
      applyMode('label');
    } else {
      applyMode(control ? 'ring' : 'dot');
    }
  }

  window.addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => applyMode('hidden'));
  window.addEventListener('blur', () => applyMode('hidden'));
  window.addEventListener('pagehide', () => applyMode('hidden'));
  motion.addEventListener('change', () => applyMode('hidden'));
})();

const hero = document.querySelector('.hero');
if (hero && window.gsap) {
  const desktopMotion = matchMedia('(min-width: 761px) and (hover: hover) and (prefers-reduced-motion: no-preference)');
  const equipment = hero.querySelector('.hero-equipment');
  const xEquipment = window.gsap.quickTo(equipment, 'x', { duration: 1.1, ease: 'power3.out' });
  const yEquipment = window.gsap.quickTo(equipment, 'y', { duration: 1.1, ease: 'power3.out' });
  const scaleEquipment = window.gsap.quickTo(equipment, 'scale', { duration: .8, ease: 'power3.out' });
  const titleLines = Array.from(hero.querySelectorAll('.hero-line > span'), line => ({
    x: window.gsap.quickTo(line, 'x', { duration: 1.2, ease: 'power2.out' }),
    y: window.gsap.quickTo(line, 'y', { duration: 1.2, ease: 'power2.out' }),
  }));
  const mobileMotion = matchMedia('(pointer: coarse) and (hover: none) and (prefers-reduced-motion: no-preference)');
  const tiltButton = hero.querySelector('.hero-tilt');
  const tiltImage = equipment.querySelector('img');
  const tiltX = window.gsap.quickTo(tiltImage, 'x', { duration: .55, ease: 'power2.out' });
  const tiltY = window.gsap.quickTo(tiltImage, 'y', { duration: .55, ease: 'power2.out' });
  const tiltSupported = window.isSecureContext && Boolean(window.DeviceOrientationEvent);
  const needsPermission = tiltSupported && typeof DeviceOrientationEvent.requestPermission === 'function';
  let heroVisible = false;
  let tiltAllowed = !needsPermission;
  let tiltEnabled = !needsPermission;
  let requestingTilt = false;
  let trackingTilt = false;
  let neutralTilt;

  function centerHero() {
    xEquipment(0);
    yEquipment(0);
    scaleEquipment(1);
    for (const line of titleLines) {
      line.x(0);
      line.y(0);
    }
  }

  function axisPosition(value, extent) {
    return Math.max(-.42, Math.min(.42, value / extent - .5));
  }

  function tiltDelta(value, origin) {
    return ((value - origin + 540) % 360) - 180;
  }

  function followTilt({ beta, gamma }) {
    if (!Number.isFinite(beta) || !Number.isFinite(gamma)) return;
    const angle = screen.orientation?.angle ?? window.orientation ?? 0;
    if (!neutralTilt || neutralTilt.angle !== angle) neutralTilt = { beta, gamma, angle };
    const pitch = tiltDelta(beta, neutralTilt.beta);
    const roll = tiltDelta(gamma, neutralTilt.gamma);
    const radians = angle * Math.PI / 180;
    const horizontal = roll * Math.cos(radians) + pitch * Math.sin(radians);
    const vertical = pitch * Math.cos(radians) - roll * Math.sin(radians);
    tiltX(Math.max(-9, Math.min(9, horizontal * .45)));
    tiltY(Math.max(-7, Math.min(7, vertical * .35)));
  }

  function syncTilt() {
    const available = tiltSupported && mobileMotion.matches;
    tiltButton.hidden = !available || !needsPermission;
    const shouldTrack = available && heroVisible && tiltEnabled;
    if (trackingTilt === shouldTrack) return;
    trackingTilt = shouldTrack;
    if (trackingTilt) {
      window.addEventListener('deviceorientation', followTilt, { passive: true });
    } else {
      window.removeEventListener('deviceorientation', followTilt);
      neutralTilt = null;
      tiltX(0);
      tiltY(0);
    }
  }

  tiltButton.addEventListener('click', async () => {
    if (!needsPermission || requestingTilt) return;
    if (!tiltAllowed) {
      requestingTilt = true;
      try {
        tiltAllowed = (await DeviceOrientationEvent.requestPermission()) === 'granted';
      } catch {
        tiltAllowed = false;
      } finally {
        requestingTilt = false;
      }
      if (!tiltAllowed) return;
    }
    tiltEnabled = !tiltEnabled;
    tiltButton.setAttribute('aria-pressed', String(tiltEnabled));
    syncTilt();
  });
  mobileMotion.addEventListener('change', syncTilt);
  syncTilt();

  new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    if (!heroVisible) centerHero();
    syncTilt();
  }).observe(hero);

  // Track across the fixed header and viewport gutters, where leaving the hero element is normal.
  window.addEventListener('pointermove', event => {
    if (!desktopMotion.matches || event.pointerType !== 'mouse' || !heroVisible) return;
    const x = axisPosition(event.clientX, window.innerWidth);
    const y = axisPosition(event.clientY, window.innerHeight);
    xEquipment(x * 46);
    yEquipment(y * 34);
    scaleEquipment(1 + Math.abs(x) * .036);
    for (const line of titleLines) {
      line.x(x * 9);
      line.y(y * 7);
    }
  }, { passive: true });
  desktopMotion.addEventListener('change', centerHero);
}

for (const button of document.querySelectorAll('[data-fill-press]')) {
  let timer;
  function fill(x, y) {
    button.style.setProperty('--fill-x', x + '%');
    button.style.setProperty('--fill-y', y + '%');
    button.classList.add('is-filled');
    clearTimeout(timer);
    timer = setTimeout(() => button.classList.remove('is-filled'), 1100);
  }

  button.addEventListener('pointerdown', event => {
    const box = button.getBoundingClientRect();
    fill((event.clientX - box.left) * 100 / box.width, (event.clientY - box.top) * 100 / box.height);
  });
  button.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') fill(50, 50);
  });
}
