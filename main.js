import { GUIDES } from './guides.js';
import { initPolicies } from './policies.js';
import { initCalculator } from './calculator.js';
import { initNeedsCalc } from './needs-calc.js';

const t = (key, values) => window.miniappI18n?.t(key, values) ?? key;

const els = {};
const state = { activeGuide: null };

function collectElements() {
  [
    'nav-policies', 'nav-calculator', 'nav-guides', 'nav-tools', 'nav-about',
    'tab-policies', 'tab-calculator', 'tab-guides', 'tab-guide-detail',
    'tab-tools', 'tab-about', 'tab-privacy', 'tab-terms', 'tab-contact',
    'heroTrackButton', 'heroGuidesButton',
    'heroStatPolicies', 'heroStatPremium', 'heroStatGuides',
    'policiesAddButton', 'policiesForm', 'policiesFormTitle',
    'policiesName', 'policiesType', 'policiesProvider', 'policiesPremium',
    'policiesDeductible', 'policiesCoverage', 'policiesRenewal', 'policiesNotes',
    'policiesError', 'policiesSaveButton', 'policiesCancelButton',
    'policiesStatus', 'policiesList', 'policiesEmpty',
    'policiesTotalPremium', 'policiesTotalCoverage', 'policiesCount', 'policiesUpcoming',
    'policiesExportJson', 'policiesExportCsv', 'policiesImportButton', 'policiesImportInput',
    'calcForm', 'calcPremium', 'calcDeductible', 'calcAnnualUsage', 'calcCoinsurance',
    'calcAnnualPremium', 'calcOutOfPocket', 'calcTotalCost', 'calcCoverageShare', 'calcCompareGrid',
    'needsIncome', 'needsYears', 'needsDebts', 'needsDependents', 'needsExisting',
    'needsIncomeReplacement', 'needsDependentCost', 'needsRecommended', 'needsGap', 'needsStatus',
    'renewalList', 'renewalEmpty',
    'guidesGrid', 'guidesEmpty', 'guidesSearchInput', 'guideDetailTitle', 'guideMeta', 'guideBody', 'guideStats', 'guideBackButton', 'breadcrumbGuides', 'breadcrumbCurrent',
    'contactForm', 'contactName', 'contactEmail', 'contactMessage', 'contactError', 'contactStatus',
    'footerAboutButton', 'footerContactButton', 'footerPrivacyButton', 'footerTermsButton',
    'menuToggle', 'sidebar', 'sidebarOverlay'
  ].forEach((id) => { els[id] = document.getElementById(id); });
}

function closeSidebar() {
  if (!els.sidebar) return;
  els.sidebar.classList.remove('is-open');
  if (els.sidebarOverlay) els.sidebarOverlay.hidden = true;
  if (els.menuToggle) {
    els.menuToggle.setAttribute('aria-expanded', 'false');
  }
}

function openSidebar() {
  if (!els.sidebar) return;
  els.sidebar.classList.add('is-open');
  if (els.sidebarOverlay) els.sidebarOverlay.hidden = false;
  if (els.menuToggle) {
    els.menuToggle.setAttribute('aria-expanded', 'true');
  }
}

function toggleSidebar() {
  if (!els.sidebar) return;
  if (els.sidebar.classList.contains('is-open')) closeSidebar();
  else openSidebar();
}

function setTab(name) {
  const isPolicies = name === 'policies';
  const isCalculator = name === 'calculator';
  const isGuides = name === 'guides';
  const isGuideDetail = name === 'guide-detail';
  const isAbout = name === 'about';
  const isPrivacy = name === 'privacy';
  const isTerms = name === 'terms';
  const isContact = name === 'contact';
  const isTools = name === 'tools';

  els['tab-policies'].hidden = !isPolicies;
  els['tab-calculator'].hidden = !isCalculator;
  els['tab-guides'].hidden = !isGuides;
  els['tab-guide-detail'].hidden = !isGuideDetail;
  els['tab-tools'].hidden = !isTools;
  els['tab-about'].hidden = !isAbout;
  els['tab-privacy'].hidden = !isPrivacy;
  els['tab-terms'].hidden = !isTerms;
  els['tab-contact'].hidden = !isContact;

  const active = isGuideDetail ? 'guides' : (isAbout || isContact || isPrivacy || isTerms ? 'about' : name);
  els['nav-policies'].classList.toggle('is-active', active === 'policies');
  els['nav-calculator'].classList.toggle('is-active', active === 'calculator');
  els['nav-guides'].classList.toggle('is-active', active === 'guides');
  els['nav-tools'].classList.toggle('is-active', active === 'tools');
  els['nav-about'].classList.toggle('is-active', active === 'about');
  els['nav-policies'].setAttribute('aria-selected', String(active === 'policies'));
  els['nav-calculator'].setAttribute('aria-selected', String(active === 'calculator'));
  els['nav-guides'].setAttribute('aria-selected', String(active === 'guides'));
  els['nav-tools'].setAttribute('aria-selected', String(active === 'tools'));
  els['nav-about'].setAttribute('aria-selected', String(active === 'about'));
  if (isTools) renderRenewalCalendar();
  closeSidebar();
}

function renderGuides(filter = '') {
  const grid = els['guidesGrid'];
  const empty = els['guidesEmpty'];
  grid.innerHTML = '';
  const q = filter.trim().toLowerCase();
  const filtered = q
    ? GUIDES.filter((g) => (g.title + ' ' + g.summary).toLowerCase().includes(q))
    : GUIDES;
  for (const guide of filtered) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'guide-card';
    card.setAttribute('aria-label', t('guides.openAria', { title: guide.title }));

    const icon = document.createElement('span');
    icon.className = 'guide-icon';
    icon.textContent = guide.icon;

    const body = document.createElement('span');
    body.className = 'guide-card-body';

    const title = document.createElement('span');
    title.className = 'guide-card-title';
    title.textContent = guide.title;

    const summary = document.createElement('span');
    summary.className = 'guide-card-summary';
    summary.textContent = guide.summary;

    const meta = document.createElement('span');
    meta.className = 'guide-card-meta';
    meta.textContent = guide.readTime;

    body.append(title, summary, meta);
    card.append(icon, body);
    card.addEventListener('click', () => openGuide(guide.id));
    grid.appendChild(card);
  }
  if (empty) empty.hidden = filtered.length > 0;
}

function openGuide(id) {
  const guide = GUIDES.find((g) => g.id === id);
  if (!guide) return;
  state.activeGuide = guide;

  els['guideDetailTitle'].textContent = guide.title;
  if (els['breadcrumbCurrent']) els['breadcrumbCurrent'].textContent = guide.title;
  const ledeEl = document.getElementById('guideLede');
  if (ledeEl) ledeEl.textContent = guide.lede || '';
  const metaParts = [guide.readTime];
  if (guide.published) metaParts.push(t('guides.published', { date: guide.published }));
  if (guide.updated) metaParts.push(t('guides.updated', { date: guide.updated }));
  els['guideMeta'].textContent = metaParts.join(' · ');

  const statsEl = els['guideStats'];
  if (statsEl) {
    statsEl.innerHTML = '';
    if (Array.isArray(guide.stats) && guide.stats.length) {
      for (const s of guide.stats) {
        const cell = document.createElement('div');
        cell.className = 'guide-stat-cell';
        const label = document.createElement('span');
        label.className = 'guide-stat-label';
        label.textContent = s.label;
        const value = document.createElement('span');
        value.className = 'guide-stat-value';
        value.textContent = s.value;
        cell.append(label, value);
        statsEl.appendChild(cell);
      }
      statsEl.hidden = false;
    } else {
      statsEl.hidden = true;
    }
  }

  const body = els['guideBody'];
  body.innerHTML = '';
  if (guide.sourceUrl) {
    const source = document.createElement('p');
    source.className = 'guide-source';
    const sourceLabel = document.createElement('span');
    sourceLabel.textContent = t('guides.sourceLabel') + ' ';
    const sourceLink = document.createElement('a');
    sourceLink.href = guide.sourceUrl;
    sourceLink.target = '_blank';
    sourceLink.rel = 'noopener noreferrer';
    sourceLink.textContent = guide.source;
    source.append(sourceLabel, sourceLink);
    body.appendChild(source);
  }
  for (const section of guide.sections) {
    const h2 = document.createElement('h2');
    h2.textContent = section.heading;
    const p = document.createElement('p');
    p.textContent = section.body;
    body.append(h2, p);
  }
  if (Array.isArray(guide.faq) && guide.faq.length) {
    const faqHeading = document.createElement('h2');
    faqHeading.textContent = t('guides.faqHeading');
    body.appendChild(faqHeading);
    for (const item of guide.faq) {
      const faqItem = document.createElement('div');
      faqItem.className = 'guide-faq-item';
      const q = document.createElement('p');
      q.className = 'guide-faq-q';
      q.textContent = item.q;
      const a = document.createElement('p');
      a.className = 'guide-faq-a';
      a.textContent = item.a;
      faqItem.append(q, a);
      body.appendChild(faqItem);
    }
  }

  setTab('guide-detail');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

let policiesModule = null;

function renderRenewalCalendar() {
  const list = els['renewalList'];
  const empty = els['renewalEmpty'];
  if (!list) return;
  const policies = policiesModule?.getPolicies?.() || [];
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const upcoming = policies
    .filter((p) => p.renewalDate)
    .map((p) => {
      const d = new Date(p.renewalDate + 'T00:00:00');
      const days = Math.round((d - now) / (1000 * 60 * 60 * 24));
      return { ...p, days };
    })
    .filter((p) => p.days !== null && p.days >= 0 && p.days <= 90)
    .sort((a, b) => a.days - b.days);

  list.innerHTML = '';
  if (!upcoming.length) {
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  for (const p of upcoming) {
    const li = document.createElement('li');
    li.className = 'renewal-item';
    const dot = document.createElement('span');
    dot.className = 'renewal-dot';
    dot.classList.add(p.days <= 30 ? 'warning' : 'ok');
    const body = document.createElement('div');
    body.className = 'renewal-body';
    const name = document.createElement('p');
    name.className = 'renewal-name';
    name.textContent = p.name || '—';
    const meta = document.createElement('p');
    meta.className = 'renewal-meta';
    meta.textContent = `${p.provider || '—'} · ${p.renewalDate}`;
    body.append(name, meta);
    const days = document.createElement('span');
    days.className = 'renewal-days';
    days.textContent = t('tools.daysLeft', { days: p.days });
    li.append(dot, body, days);
    list.appendChild(li);
  }
}

function wireEvents() {
  els.menuToggle?.addEventListener('click', toggleSidebar);
  els.sidebarOverlay?.addEventListener('click', closeSidebar);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSidebar(); });

  els['nav-policies'].addEventListener('click', () => setTab('policies'));
  els['nav-calculator'].addEventListener('click', () => setTab('calculator'));
  els['nav-guides'].addEventListener('click', () => setTab('guides'));
  els['nav-tools'].addEventListener('click', () => setTab('tools'));
  els['nav-about'].addEventListener('click', () => setTab('about'));

  els['guideBackButton'].addEventListener('click', () => setTab('guides'));
  if (els['breadcrumbGuides']) els['breadcrumbGuides'].addEventListener('click', () => setTab('guides'));
  if (els['guidesSearchInput']) {
    els['guidesSearchInput'].addEventListener('input', (e) => renderGuides(e.target.value));
  }
  els['footerAboutButton'].addEventListener('click', () => setTab('about'));
  els['footerContactButton'].addEventListener('click', () => setTab('contact'));
  els['footerPrivacyButton'].addEventListener('click', () => setTab('privacy'));
  els['footerTermsButton'].addEventListener('click', () => setTab('terms'));

  els['heroTrackButton'].addEventListener('click', () => setTab('policies'));
  els['heroGuidesButton'].addEventListener('click', () => setTab('guides'));

  els['contactForm'].addEventListener('submit', (event) => {
    event.preventDefault();
    const name = els['contactName'].value.trim();
    const email = els['contactEmail'].value.trim();
    const message = els['contactMessage'].value.trim();
    els['contactError'].hidden = true;
    els['contactStatus'].hidden = true;
    if (!name) { els['contactError'].textContent = t('contact.errorName'); els['contactError'].hidden = false; return; }
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { els['contactError'].textContent = t('contact.errorEmail'); els['contactError'].hidden = false; return; }
    if (!message) { els['contactError'].textContent = t('contact.errorMessage'); els['contactError'].hidden = false; return; }
    const mailto = `mailto:insurancehub@gmail.com?subject=${encodeURIComponent(`[InsuranceHub] ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailto;
    els['contactStatus'].textContent = t('contact.success');
    els['contactStatus'].hidden = false;
    els['contactForm'].reset();
    window.clearTimeout(els['contactStatus']._timer);
    els['contactStatus']._timer = window.setTimeout(() => { els['contactStatus'].hidden = true; }, 5000);
  });
}

function revealAdSlot() {
  const slot = document.getElementById('adSlot');
  if (!slot) return;
  const ins = slot.querySelector('ins.adsbygoogle');
  if (!ins) return;
  const observer = new MutationObserver(() => {
    if (ins.getAttribute('data-ad-status') === 'filled' || ins.offsetHeight > 0) {
      slot.hidden = false;
      observer.disconnect();
    }
  });
  observer.observe(ins, { attributes: true, childList: true, subtree: true });
  window.setTimeout(() => {
    if (!slot.hidden) return;
    if (!ins.getAttribute('data-ad-status')) slot.hidden = true;
  }, 3000);
}

async function init() {
  collectElements();
  wireEvents();
  renderGuides();
  if (els['heroStatGuides']) els['heroStatGuides'].textContent = String(GUIDES.length);
  window.GUIDES_COUNT = GUIDES.length;
  const policies = initPolicies(els);
  policiesModule = policies;
  await policies.init();
  const calculator = initCalculator(els);
  await calculator.init();
  const needs = initNeedsCalc(els);
  await needs.init();
  revealAdSlot();
}

init();
