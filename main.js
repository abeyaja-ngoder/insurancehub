import SITE from './content/site.js';
import part1 from './content/articles-01.js';
import part2 from './content/articles-02.js';
import part3 from './content/articles-03.js';
import part4 from './content/articles-04.js';
import part5 from './content/articles-05.js';
import part6 from './content/articles-06.js';

const ARTICLES = [...part1, ...part2, ...part3, ...part4, ...part5, ...part6];
const FEATURED_ARTICLE = ARTICLES.find((article) => article.featured) ?? ARTICLES[0];
const CATEGORY_KEYS = { insurance: 'cat_insurance', finance: 'cat_finance' };
const TOPIC_KEYS = {
  budgeting: 'category_budgeting',
  saving: 'category_saving',
  investing: 'category_investing',
  credit: 'category_credit',
  insurance: 'category_insurance',
  retirement: 'category_retirement',
};
const ARTICLE_TOPICS = {
  'insurance-underwriting-red-flags': ['insurance'],
  'how-to-read-insurance-declarations-page': ['insurance'],
  'actual-cash-value-vs-replacement-cost': ['insurance'],
  'insurance-subrogation-explained': ['insurance'],
  'coordination-of-benefits-insurance': ['insurance'],
  'insurance-coverage-gap-audit': ['insurance'],
  'life-insurance-beneficiary-mistakes': ['insurance'],
  'vacant-home-insurance-clause': ['insurance'],
  'proof-of-loss-insurance-claim': ['insurance'],
  'insurance-loss-runs-explained': ['insurance'],
  'what-reinsurance-means': ['insurance'],
  'insurance-binder-vs-policy': ['insurance'],
  'coinsurance-clause-property-insurance': ['insurance'],
  'reservation-of-rights-letter': ['insurance'],
  'claims-made-vs-occurrence-cover': ['insurance'],
  'cash-flow-calendar-irregular-income': ['budgeting'],
  'freelancer-tax-reserve-system': ['saving', 'budgeting'],
  'net-worth-vs-cash-flow': ['saving', 'investing'],
  'personal-finance-account-architecture': ['budgeting', 'saving'],
  'lifestyle-creep-after-income-rise': ['budgeting', 'saving'],
  'credit-utilization-statement-date': ['credit'],
  'buy-now-pay-later-true-cost': ['credit'],
  'debt-to-income-ratio-explained': ['credit', 'budgeting'],
  'bank-fee-audit': ['saving', 'budgeting'],
  'money-market-fund-vs-savings-account': ['saving', 'investing'],
  'sequence-of-returns-risk': ['investing', 'retirement'],
  'inflation-proof-personal-budget': ['budgeting', 'retirement'],
  'cost-of-choosing-high-insurance-deductible': ['saving', 'insurance'],
  'managing-a-financial-windfall': ['saving', 'investing', 'retirement'],
  'money-review-after-income-change': ['budgeting', 'saving'],
};
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ADSENSE_CLIENT_PATTERN = /^ca-pub-\d+$/;
const state = { filter: 'all', query: '' };
let catalog = {};

const STATIC_PAGES = {
  about: { title: 'about_title', intro: 'about_intro', sections: ['about_what', 'about_how', 'about_disclaimer', 'about_ads'] },
  privacy: { title: 'privacy_title', intro: 'privacy_intro', sections: ['privacy_collect', 'privacy_storage', 'privacy_ads', 'privacy_rights', 'privacy_changes'] },
  terms: { title: 'terms_title', intro: 'terms_intro', sections: ['terms_use', 'terms_info', 'terms_accuracy', 'terms_links', 'terms_liability', 'terms_changes'] },
  disclaimer: { title: 'disclaimer_title', intro: 'disclaimer_intro', sections: ['disclaimer_not_advice', 'disclaimer_policy', 'disclaimer_figures', 'disclaimer_claims'] },
  contact: { title: 'contact_title', intro: 'contact_intro', sections: [], form: true },
};

function interpolate(text, values = {}) {
  return String(text).replace(/\{(\w+)\}/g, (match, key) => Object.hasOwn(values, key) ? String(values[key]) : match);
}

function t(key, values) {
  if (window.miniappI18n?.t) return window.miniappI18n.t(key, values) ?? key;
  return interpolate(catalog[key] ?? key, values);
}

async function loadCatalog() {
  if (window.miniappI18n) return;
  try {
    const response = await fetch('locales/en.json', { cache: 'no-cache' });
    if (response.ok) catalog = await response.json();
  } catch (error) {
    console.warn('Could not load the text catalog.', error);
  }
}

const byId = (id) => document.getElementById(id);
const setText = (id, value) => { const el = byId(id); if (el) el.textContent = value; };
const setHidden = (id, hidden) => { const el = byId(id); if (el) el.hidden = hidden; };

function setMetaDescription(text) { document.querySelector('meta[name="description"]')?.setAttribute('content', text); }
function formatDate(iso) {
  const date = new Date(`${iso}T00:00:00`);
  return Number.isNaN(date.getTime()) ? iso : date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
function articleUrl(slug) { return `article.html?slug=${encodeURIComponent(slug)}`; }
function articleTopics(article) { return ARTICLE_TOPICS[article.slug] ?? [article.category]; }

// Prevent accidental rapid double-activation of this app's own controls.
// AdSense elements are intentionally excluded; Google owns ad-click handling.
function installClickGuard() {
  document.addEventListener('click', (event) => {
    const control = event.target.closest('button, .btn, .site-nav a, .card h3 a, .card-cta');
    if (!control || control.matches('[data-ad-place]')) return;
    if (control.dataset.guardLock === 'true') {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    control.dataset.guardLock = 'true';
    window.setTimeout(() => { delete control.dataset.guardLock; }, 650);
  }, true);
}

async function loadTheme() {
  try {
    const saved = await window.miniappsAI?.storage?.getItem('theme');
    if (saved === 'dark') document.body.classList.add('dark-mode');
  } catch (error) {
    console.warn('Theme preference could not be loaded.', error);
  }
}

function initTheme() {
  byId('theme-toggle')?.addEventListener('click', async () => {
    const dark = document.body.classList.toggle('dark-mode');
    try { await window.miniappsAI?.storage?.setItem('theme', dark ? 'dark' : 'light'); } catch (error) { console.warn('Theme preference could not be saved.', error); }
  });
  document.querySelector('[data-theme-toggle]')?.addEventListener('click', async () => {
    const dark = document.body.classList.toggle('dark-mode');
    try { await window.miniappsAI?.storage?.setItem('theme', dark ? 'dark' : 'light'); } catch (error) { console.warn('Theme preference could not be saved.', error); }
  });
}

function renderBody(container, body) {
  if (!container) return;
  const blocks = String(body).split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  container.replaceChildren(...blocks.map((block) => {
    const lines = block.split('\n').map((line) => line.trim());
    if (lines[0].startsWith('## ')) { const heading = document.createElement('h2'); heading.textContent = lines[0].slice(3); return heading; }
    if (lines.every((line) => line.startsWith('- '))) {
      const list = document.createElement('ul');
      lines.forEach((line) => { const item = document.createElement('li'); item.textContent = line.slice(2); list.append(item); });
      return list;
    }
    const paragraph = document.createElement('p'); paragraph.textContent = lines.join(' '); return paragraph;
  }));
}

function buildCard(article, { featured = false } = {}) {
  const card = document.createElement('article');
  card.className = featured ? 'card card--featured' : 'card';
  const kicker = document.createElement('p'); kicker.className = 'kicker';
  const primaryTopic = articleTopics(article)[0];
  kicker.textContent = t(TOPIC_KEYS[primaryTopic] ?? CATEGORY_KEYS[article.category] ?? CATEGORY_KEYS.finance);
  const heading = document.createElement('h3');
  const link = document.createElement('a'); link.href = articleUrl(article.slug); link.textContent = article.title; heading.append(link);
  const summary = document.createElement('p'); summary.className = 'card-summary'; summary.textContent = article.summary;
  const meta = document.createElement('p'); meta.className = 'card-meta';
  const readTime = document.createElement('span'); readTime.textContent = t('read_time', { minutes: article.minutes });
  const updated = document.createElement('span'); updated.textContent = t('card_updated', { date: formatDate(article.updated) });
  meta.append(readTime, updated); card.append(kicker, heading, summary, meta); return card;
}

function renderFeatured() {
  if (!FEATURED_ARTICLE) return;
  setText('featured-title', FEATURED_ARTICLE.title);
  setText('featured-summary', FEATURED_ARTICLE.summary);
  setText('featured-meta', t('featured_meta', { minutes: FEATURED_ARTICLE.minutes, date: formatDate(FEATURED_ARTICLE.updated) }));
  byId('featured-link')?.setAttribute('href', articleUrl(FEATURED_ARTICLE.slug));
}

function setFilter(filter) {
  state.filter = filter || 'all';
  renderArticleList();
  byId('articles')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initHome() {
  renderFeatured();
  document.querySelectorAll('.chip').forEach((chip) => chip.addEventListener('click', () => setFilter(chip.dataset.filter)));
  document.querySelectorAll('[data-category-filter]').forEach((tile) => tile.addEventListener('click', () => setFilter(tile.dataset.categoryFilter)));
  document.querySelectorAll('[data-filter-link]').forEach((link) => link.addEventListener('click', () => { state.filter = link.dataset.filterLink; }));
  byId('search-input')?.addEventListener('input', (event) => { state.query = event.target.value; renderArticleList(); });
  byId('sidebar-search')?.addEventListener('input', (event) => { state.query = event.target.value; const main = byId('search-input'); if (main) main.value = state.query; renderArticleList(); });
  byId('sidebar-search')?.addEventListener('keydown', (event) => { if (event.key === 'Enter') byId('articles')?.scrollIntoView({ behavior: 'smooth' }); });
  document.querySelector('[data-sidebar-search]')?.addEventListener('click', () => byId('articles')?.scrollIntoView({ behavior: 'smooth' }));
  document.querySelector('[data-focus-search]')?.addEventListener('click', () => { byId('search-input')?.focus(); byId('articles')?.scrollIntoView({ behavior: 'smooth' }); });
  initNewsletter();
  renderArticleList();
}

function renderArticleList() {
  const query = state.query.trim().toLowerCase();
  const matches = ARTICLES.filter((article) => {
    if (state.filter !== 'all' && article.category !== state.filter && !articleTopics(article).includes(state.filter)) return false;
    if (!query) return true;
    return article.title.toLowerCase().includes(query) || article.summary.toLowerCase().includes(query);
  });
  const showFeatured = state.filter === 'all' && !query && Boolean(FEATURED_ARTICLE);
  const listed = showFeatured ? matches.filter((article) => article !== FEATURED_ARTICLE) : matches;
  byId('article-grid')?.replaceChildren(...listed.map((article) => buildCard(article)));
  setText('results-count', t('results_count', { count: matches.length }));
  setHidden('empty-state', matches.length > 0);
  setHidden('featured', !showFeatured);
  document.querySelectorAll('.chip').forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.filter === state.filter)));
}

function initNewsletter() {
  byId('newsletter-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = byId('newsletter-email');
    const status = byId('newsletter-status');
    if (!input || !status) return;
    if (!EMAIL_PATTERN.test(input.value.trim())) { status.textContent = t('newsletter_error'); input.focus(); return; }
    status.textContent = t('newsletter_success');
    input.value = '';
  });
}

function initArticle() {
  const slug = new URLSearchParams(window.location.search).get('slug');
  const index = ARTICLES.findIndex((article) => article.slug === slug);
  if (index === -1) { setHidden('article-view', true); setHidden('article-missing', false); document.title = `${t('article_not_found_title')} | ${t('brand')}`; return; }
  const article = ARTICLES[index];
  const categoryLabel = t(CATEGORY_KEYS[article.category] ?? CATEGORY_KEYS.finance);
  document.title = `${article.title} | ${t('brand')}`;
  setMetaDescription(article.summary); setText('crumb-category', categoryLabel); setText('article-category', categoryLabel); setText('article-title', article.title); setText('article-read-time', t('read_time', { minutes: article.minutes })); setText('article-updated', t('article_updated', { date: formatDate(article.updated) })); setText('article-summary', article.summary); renderBody(byId('article-body'), article.body); renderPager(index); renderRelated(article);
}

function renderPager(index) {
  const previous = ARTICLES[index - 1]; const next = ARTICLES[index + 1]; const prevLink = byId('prev-link'); const nextLink = byId('next-link');
  if (prevLink) { prevLink.hidden = !previous; if (previous) { prevLink.href = articleUrl(previous.slug); setText('prev-title', previous.title); } }
  if (nextLink) { nextLink.hidden = !next; if (next) { nextLink.href = articleUrl(next.slug); setText('next-title', next.title); } }
}
function renderRelated(article) {
  const related = ARTICLES.filter((item) => item.slug !== article.slug && item.category === article.category).slice(0, 3);
  byId('related-grid')?.replaceChildren(...related.map((item) => buildCard(item))); setHidden('related-section', related.length === 0);
}

function initStaticPage() {
  const requested = new URLSearchParams(window.location.search).get('page'); const key = requested && Object.hasOwn(STATIC_PAGES, requested) ? requested : 'about'; const config = STATIC_PAGES[key]; const title = t(config.title);
  document.title = `${title} | ${t('brand')}`; setText('page-title', title); setText('page-intro', t(config.intro));
  const sections = byId('page-sections');
  if (sections) sections.replaceChildren(...config.sections.flatMap((prefix) => { const heading = document.createElement('h2'); heading.textContent = t(`${prefix}_heading`); const body = document.createElement('p'); body.textContent = t(`${prefix}_body`); return [heading, body]; }));
  if (config.form) { setHidden('contact-section', false); initContactForm(); }
}

function showFieldError(field, message) { const errorEl = byId(field.errorId); if (errorEl) { errorEl.textContent = message || ''; errorEl.hidden = !message; } field.input.setAttribute('aria-invalid', String(Boolean(message))); }
function initContactForm() {
  const form = byId('contact-form'); if (!form) return;
  setText('contact-direct', t('contact_direct', { email: SITE.contactEmail }));
  const fields = {
    name: { input: byId('contact-name'), errorId: 'contact-name-error', errorKey: 'contact_error_name', isValid: (value) => value.length > 0 },
    email: { input: byId('contact-email'), errorId: 'contact-email-error', errorKey: 'contact_error_email', isValid: (value) => EMAIL_PATTERN.test(value) },
    message: { input: byId('contact-message'), errorId: 'contact-message-error', errorKey: 'contact_error_message', isValid: (value) => value.length > 0 },
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault(); const values = {}; let firstInvalid = null;
    Object.entries(fields).forEach(([name, field]) => { if (!field.input) return; const value = field.input.value.trim(); const valid = field.isValid(value); values[name] = value; showFieldError(field, valid ? '' : t(field.errorKey)); if (!valid && !firstInvalid) firstInvalid = field.input; });
    setText('contact-status', ''); if (firstInvalid) { firstInvalid.focus(); return; }
    const subject = t('contact_subject'); const body = `${values.message}\n\n${values.name}\n${values.email}`; const mailto = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setText('contact-status', t('contact_success')); window.location.href = mailto;
  });
}

function renderAds() {
  if (!ADSENSE_CLIENT_PATTERN.test(SITE.adsenseClient)) return;
  document.querySelectorAll('[data-ad-place]').forEach((box) => {
    const slotId = SITE.adSlots?.[box.dataset.adPlace]; if (!slotId) return;
    const unit = document.createElement('ins'); unit.className = 'adsbygoogle'; unit.style.display = 'block'; unit.dataset.adClient = SITE.adsenseClient; unit.dataset.adSlot = slotId; unit.dataset.adFormat = 'auto'; unit.dataset.fullWidthResponsive = 'true'; box.append(unit);
    try { window.adsbygoogle = window.adsbygoogle || []; window.adsbygoogle.push({}); } catch (error) { console.warn('AdSense could not load this ad slot.', error); }
  });
}

async function boot() {
  await loadCatalog();
  await loadTheme();
  initTheme();
  installClickGuard();
  document.querySelectorAll('[data-copyright]').forEach((el) => { el.textContent = t('footer_copyright', { year: new Date().getFullYear() }); });
  renderAds();
  switch (document.body.dataset.page) { case 'home': initHome(); break; case 'article': initArticle(); break; case 'static': initStaticPage(); break; default: break; }
}

boot().catch((error) => console.error('The page could not start.', error));
