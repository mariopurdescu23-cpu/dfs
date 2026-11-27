import { readFile } from 'node:fs/promises';
import { copy, locales } from './locales.mjs';
import { servicesFor } from './service-translations.mjs';

const form = await readFile(new URL('./request-form.html', import.meta.url), 'utf8');
export const contactEmail = 'info@dfs.com.ro';
const company = 'DFS — Deep Foundation Services';
const languages = Object.keys(locales);
const menu = ['home', 'services', 'about', 'contact'];
const catalogues = Object.fromEntries(languages.map(locale => [locale, servicesFor(locale)]));

function escape(text) {
  return text.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function pathFor(locale, key) {
  const prefix = locale === 'ro' ? '' : locale + '/';
  const section = copy[locale].slug[key];
  if (section !== undefined) return prefix + section;
  const service = catalogues[locale].find(item => item.key === key);
  return prefix + copy[locale].slug.services + service.slug + '/';
}

function pageLink(ctx, key, locale = ctx.locale) {
  const path = pathFor(locale, key);
  return ctx.hosted ? '/' + path : ctx.base + path + 'index.html';
}

function request(label, classes = '', { service, cursorLabel } = {}) {
  const details = service ? ` data-service="${escape(service.requestName)}" data-service-label="${escape(service.title)}" data-category="${escape(service.category)}"` : '';
  const pointer = cursorLabel ? ` data-cursor-label="${escape(cursorLabel)}" data-fill-press` : '';
  return `<button class="button ${classes}" type="button" data-request${details}${pointer} aria-haspopup="dialog">${escape(label)}</button>`;
}

function brand(ctx, dark = false) {
  const home = escape(ctx.t.nav.home);
  return `<a class="brand" href="${pageLink(ctx, 'home')}" aria-label="DFS — ${home}" data-cursor-label="${home}"><img src="${ctx.base}assets/${dark ? 'sigla-hero.webp' : 'sigla-nav.webp'}" width="450" height="183" alt=""><span>Deep Foundation<br>Services</span></a>`;
}

function navigation(ctx, markCurrent = false) {
  return menu.map(key => {
    const current = markCurrent && key === ctx.section ? ` aria-current="${key === ctx.key ? 'page' : 'location'}"` : '';
    return `<a href="${pageLink(ctx, key)}"${current}>${ctx.t.nav[key]}</a>`;
  }).join('');
}

function languageSwitch(ctx) {
  return `<div class="language-switch">
    <button type="button" class="language-trigger" aria-expanded="false" aria-controls="language-options" aria-label="${ctx.t.language}">
      <span>${ctx.locale.toUpperCase()}</span><span class="language-chevron" aria-hidden="true"></span>
    </button>
    <div class="language-options" id="language-options" hidden>
      <ul>${languages.map(locale => {
        const active = ctx.locale === locale;
        return `<li><a lang="${locale}" hreflang="${locale}" href="${pageLink(ctx, ctx.key, locale)}"${active ? ' aria-current="true"' : ''}>${locales[locale]}${active ? '<span aria-hidden="true">✓</span>' : ''}</a></li>`;
      }).join('')}</ul>
    </div>
  </div>`;
}

function header(ctx) {
  const talk = ctx.t.talk;
  const cursor = { cursorLabel: talk };
  return `<header class="site-header">
  ${brand(ctx)}
  <nav id="principal" class="site-nav" aria-label="${ctx.t.primaryNav}">${navigation(ctx, true)}</nav>
  <div class="header-actions">
    ${languageSwitch(ctx)}
    ${request(talk, 'button-primary desktop-request', cursor)}
    <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="${ctx.t.openMenu}" data-open-label="${ctx.t.openMenu}" data-close-label="${ctx.t.closeMenu}"><span></span><span></span></button>
  </div>
</header>`;
}

function mobileMenu(ctx) {
  const { t } = ctx;
  return `<div class="mobile-menu" id="mobile-menu" tabindex="-1" aria-hidden="true" inert>
  <div class="mobile-menu-content">
    <nav id="mobile-nav" class="mobile-nav" aria-label="${t.primaryNav}">${navigation(ctx, true)}</nav>
    <div class="mobile-menu-actions">
      ${request(t.talk, 'button-primary', { cursorLabel: t.talk })}
      <div class="mobile-language">
        <span>${t.language}</span>
        <div class="mobile-language-links" role="group" aria-label="${t.language}">
          ${languages.map(locale => `<a lang="${locale}" hreflang="${locale}" href="${pageLink(ctx, ctx.key, locale)}" aria-label="${locales[locale]}"${ctx.locale === locale ? ' aria-current="true"' : ''}>${locale.toUpperCase()}</a>`).join('')}
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function footer(ctx) {
  const { t, items } = ctx;
  return `<footer class="site-footer">
  <div class="footer-inner footer-grid">
    <div class="footer-company">
      ${brand(ctx, true)}
      <p>${t.siteDescription}</p>
      <a class="footer-request" href="${pageLink(ctx, 'contact')}"><span aria-hidden="true"></span>${t.sendRequest}</a>
    </div>
    <nav class="footer-column" aria-labelledby="footer-nav-title">
      <h2 id="footer-nav-title">${t.navigation}</h2>
      ${navigation(ctx)}
    </nav>
    <div class="footer-column">
      <h2>${t.nav.contact}</h2>
      <a href="mailto:${contactEmail}">${contactEmail}</a>
      <a href="${pageLink(ctx, 'contact')}">${t.contactNotesLink}</a>
    </div>
    <div class="footer-column">
      <h2>${t.nav.services}</h2>
      ${[items[0], items[1], items[3]].map(service => `<a href="${pageLink(ctx, service.key)}">${service.title}</a>`).join('')}
      <a href="${pageLink(ctx, 'services')}">${t.allServices}</a>
    </div>
  </div>
  <div class="footer-inner footer-bottom">
    <p>© ${new Date().getUTCFullYear()} Deep Foundation Services</p>
    <a href="#continut">${t.top}</a>
  </div>
</footer>`;
}

function documentHtml(ctx, title, description, content, versions) {
  const { base, t, hosted, locale } = ctx;
  const asset = (path) => base + path + (hosted && versions[path] ? '?v=' + versions[path] : '');
  const formCopy = { ...t, contactEmail, logoAsset: asset('assets/sigla-hero.webp') };
  return `<!doctype html>
<html lang="${locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <meta name="description" content="${escape(description)}">
  <title>${escape(title)}</title>
  <link rel="icon" href="${asset('assets/favicon-dfs.png')}" type="image/png" sizes="64x64">
  <link rel="stylesheet" href="${asset('assets/fonts/fonts.css')}">
  <link rel="stylesheet" href="${asset('styles.css')}">
  <script src="${asset('assets/gsap.min.js')}" defer></script>
  <script src="${asset('cursor.js')}" defer></script>
  <script src="${asset('app.js')}" defer></script>
</head>
<body>
  <a class="skip-link" href="#continut">${t.skip}</a>
  ${header(ctx)}
  ${mobileMenu(ctx)}
  <main id="continut" tabindex="-1">
    ${content(ctx)}
  </main>
  ${footer(ctx)}
  <div class="pointer-dot" aria-hidden="true"></div>
  <div class="pointer-label" aria-hidden="true"><span></span></div>
${form.replace(/\{\{(\w+)\}\}/g, (_, key) => escape(formCopy[key]))}</body>
</html>
`;
}

function render(locale, { key, section = key, title, description, content }, versions) {
  const path = pathFor(locale, key);
  const base = path.replace(/[^/]+\//g, '../');
  const ctx = { locale, key, section, t: copy[locale], items: catalogues[locale] };
  return {
    path,
    html: documentHtml({ ...ctx, base, hosted: false }, title, description, content, versions),
    hostedHtml: documentHtml({ ...ctx, base: '/', hosted: true }, title, description, content, versions),
  };
}

function photo(ctx, { file, alt }, priority = false) {
  return `<img src="${ctx.base}assets/${file}" width="1536" height="1024" alt="${escape(alt)}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function titleWithAccent([main, accent], reveal = false) {
  const title = escape(main);
  const first = reveal ? `<span class="title-reveal">${title}</span>` : title;
  const accentClass = reveal ? 'display-accent title-reveal' : 'display-accent';
  return `${first} <em class="${accentClass}">${escape(accent)}</em>`;
}

function hero(ctx) {
  const { t, base } = ctx;
  return `<section class="hero layout" id="home" aria-labelledby="hero-title">
  <div class="hero-grid" aria-hidden="true"></div>
  <div class="hero-equipment" aria-hidden="true"><img src="${base}assets/utilaj-hero.webp" width="900" height="1200" alt="" fetchpriority="high"></div>
  <button type="button" class="hero-tilt" aria-label="${t.heroTilt}" title="${t.heroTilt}" aria-pressed="false" hidden><span aria-hidden="true"></span></button>
  <div class="hero-context"><p>Deep Foundation Services</p><p>${t.heroContext}</p></div>
  <h1 class="hero-title" id="hero-title">
    <span class="hero-line"><span>${t.hero[0]}</span></span>
    <span class="hero-line"><span>${t.hero[1]}</span></span>
    <span class="hero-line"><span class="display-accent">${t.hero[2]}</span></span>
  </h1>
  <div class="hero-bottom">
    <div>
      <p class="intro">${t.heroIntro}</p>
      <div class="actions">
        <a class="button button-dark" href="${pageLink(ctx, 'services')}" data-cursor-label="${t.seeServices}" data-fill-press>${t.explore}</a>
        ${request(t.talkDfs, 'button-outline', { cursorLabel: t.talk })}
      </div>
    </div>
    <a class="scroll-cue" href="#servicii">${t.nav.services}</a>
  </div>
</section>`;
}

function panel(ctx, service, index) {
  const { t } = ctx;
  return `<article class="service-layer">
  <div class="service-panel">
    <div class="panel-copy">
      <p class="eyebrow panel-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</p>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <a class="button button-outline" href="${pageLink(ctx, service.key)}" data-cursor-label="${t.details}">${t.viewService}<span class="visually-hidden"> — ${service.title}</span></a>
    </div>
    <figure class="panel-image">${photo(ctx, service.image)}</figure>
  </div>
</article>`;
}

function serviceGrid(ctx) {
  return `<div class="service-grid">${ctx.items.map(service => `
    <article class="catalog-card">
      <a class="catalog-link" href="${pageLink(ctx, service.key)}" data-cursor-label="${ctx.t.viewService}">
        <figure>${photo(ctx, service.image)}</figure>
        <div class="catalog-copy"><h2>${service.title}</h2><p>${service.description}</p><span class="text-link">${ctx.t.viewService}</span></div>
      </a>
    </article>`).join('')}</div>`;
}

function processSection(ctx) {
  const { t } = ctx;
  return `<section id="proces" class="process section-gap" aria-labelledby="process-title">
  <div class="layout process-layout">
    <div class="process-intro">
      <p class="eyebrow">${t.processKicker}</p>
      <h2 id="process-title">${titleWithAccent(t.processHeading)}</h2>
      <p class="intro">${t.processIntro}</p>
    </div>
    <ol class="process-timeline">${t.steps.map(([title, description], i) => `
      <li><span class="step-number" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${title}</h3><p>${description}</p></li>`).join('')}</ol>
  </div>
</section>`;
}

function contactSection(ctx, service) {
  const { t } = ctx;
  return `<section id="contact" class="contact-band" aria-labelledby="contact-title">
  <div class="layout contact-content">
    <p class="eyebrow">${t.contactKicker}</p>
    <h2 id="contact-title">${titleWithAccent(t.contactHeading)}</h2>
    <p class="intro">${t.contactLead}</p>
    <div class="actions">${request(service ? t.requestService : t.sendRequest, 'button-light', { service, cursorLabel: t.talk })}<a class="text-link" href="mailto:${contactEmail}">${contactEmail}</a></div>
  </div>
</section>`;
}

function home(ctx) {
  const { t } = ctx;
  return `${hero(ctx)}
<section class="manifesto section-gap">
  <div class="layout manifesto-inner">
    <p class="eyebrow">Deep Foundation Services</p>
    <h2>${titleWithAccent(t.manifesto)}</h2>
    <a class="text-link" href="${pageLink(ctx, 'about')}">${t.nav.about}</a>
  </div>
</section>
<section class="services-band section-gap" id="servicii" aria-labelledby="services-title">
  <div class="layout">
    <div class="section-heading">
      <div><p class="eyebrow">${t.ourServices}</p><h2 id="services-title">${titleWithAccent(t.servicesHeading)}</h2></div>
      <a class="button button-outline" href="${pageLink(ctx, 'services')}">${t.allServices}</a>
    </div>
    <div class="service-stack">${ctx.items.map((service, index) => panel(ctx, service, index)).join('')}</div>
  </div>
</section>
${processSection(ctx)}
${contactSection(ctx)}`;
}

function catalog(ctx) {
  const { t } = ctx;
  return `<section class="page-intro layout">
  <p class="eyebrow">${t.catalogKicker}</p>
  <h1><span class="title-reveal">${escape(t.catalogTitle)}</span> <img class="catalog-title-logo title-reveal" src="${ctx.base}assets/sigla-nav.webp" width="450" height="183" alt="DFS"></h1>
  <p class="intro">${t.siteDescription} ${t.catalogPrompt}</p>
</section>
<section class="catalog section-gap" aria-label="${t.catalogLabel}">
  <div class="layout">${serviceGrid(ctx)}</div>
</section>
${contactSection(ctx)}`;
}

function servicePage(ctx, service) {
  const { t } = ctx;
  const others = ctx.items.filter(item => item !== service);
  const related = [
    ...others.filter(item => item.category === service.category),
    ...others.filter(item => item.category !== service.category),
  ].slice(0, 2);
  return `<article class="service-detail reading-layout section-gap">
  <a class="eyebrow back-link" href="${pageLink(ctx, 'services')}">${t.backToServices}</a>
  <header class="detail-heading">
    <h1>${service.title}</h1>
    <p class="intro">${service.description}</p>
    <p>${service.intro}</p>
  </header>
  <figure class="detail-image">${photo(ctx, service.image, true)}</figure>
  <section aria-labelledby="features-title" class="detail-features">
    <h2 class="eyebrow" id="features-title">${t.features}</h2>
    <div class="feature-grid">
      ${service.features.map(([title, description]) => `<article class="feature"><span class="feature-check" aria-hidden="true">✓</span><div><h3>${title}</h3><p>${description}</p></div></article>`).join('')}
    </div>
  </section>
  ${request(t.requestService, 'button-primary', { service })}
</article>
<aside class="related reading-layout section-gap" aria-labelledby="related-title">
  <h2 id="related-title">${t.related}</h2>
  <ul>${related.map(item => `<li><a class="text-link" href="${pageLink(ctx, item.key)}">${item.title}</a></li>`).join('')}</ul>
</aside>
${contactSection(ctx, service)}`;
}

function about(ctx) {
  const { t } = ctx;
  return `<section class="reading-layout detail-heading about-intro">
  <p class="eyebrow">${t.nav.about}</p>
  <h1>${titleWithAccent(['Deep Foundation', 'Services.'], true)}</h1>
  <p class="intro">${t.aboutLead}</p>
  <p>${t.aboutBody}</p>
  <figure class="detail-image">${photo(ctx, { file: 'foraj-dfs.webp', alt: t.aboutImage }, true)}</figure>
  <a class="button button-dark" href="${pageLink(ctx, 'services')}">${t.seeWork}</a>
</section>
${contactSection(ctx)}`;
}

function contact(ctx) {
  const { t } = ctx;
  return `<section class="layout page-intro contact-page">
  <div>
    <p class="eyebrow">${t.contactKicker}</p>
    <h1>${titleWithAccent(t.contactTitle, true)}</h1>
    <p class="intro">${t.contactIntro}</p>
    <div class="actions">${request(t.sendRequest, 'button-dark')}<a class="text-link" href="mailto:${contactEmail}">${contactEmail}</a></div>
  </div>
  <aside class="contact-notes">
    <h2>${t.include}</h2>
    <ul>${t.includeItems.map(item => `<li>${item}</li>`).join('')}</ul>
    <a class="text-link" href="${pageLink(ctx, 'services')}">${t.pickService}</a>
  </aside>
</section>`;
}

export function createPages(versions) {
  return languages.flatMap(locale => {
    const t = copy[locale];
    const items = catalogues[locale];
    return [
      { key: 'home', content: home, description: t.siteDescription },
      { key: 'services', content: catalog, description: t.siteDescription },
      { key: 'about', content: about, description: t.aboutLead },
      { key: 'contact', content: contact, description: t.contactIntro },
      ...items.map(service => ({
        key: service.key,
        section: 'services',
        title: service.title,
        description: service.description,
        content: ctx => servicePage(ctx, service),
      })),
    ].map(page => render(locale, {
      ...page,
      title: page.key === 'home' ? company : (page.title || t.nav[page.key]) + ' — ' + company,
    }, versions));
  });
}

export function processShortcuts() {
  return languages.map(locale => ({
    locale,
    path: pathFor(locale, 'process'),
    target: '/' + pathFor(locale, 'home') + '#proces',
    label: copy[locale].processKicker,
  }));
}
