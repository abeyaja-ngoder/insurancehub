const t = (key, values) => window.miniappI18n?.t(key, values) ?? key;

const STORAGE_KEY = 'insurancehub-policies';

function uid() {
  return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function fmtUsd(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(n || 0);
}

function fmtDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function daysUntil(iso) {
  if (!iso) return null;
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d.getTime())) return null;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.round((d - now) / (1000 * 60 * 60 * 24));
}

const TYPE_LABELS = {
  health: 'Health',
  auto: 'Auto',
  home: 'Home',
  renters: 'Renters',
  life: 'Life',
  disability: 'Disability',
  'long-term-care': 'Long-term care',
  other: 'Other'
};

const TYPE_ICONS = {
  health: '✚',
  auto: '▰',
  home: '⌂',
  renters: '◎',
  life: '♦',
  disability: '◐',
  'long-term-care': '◷',
  other: '▤'
};

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function seedPolicies() {
  const today = new Date();
  const in30 = new Date(today); in30.setDate(in30.getDate() + 30);
  const in90 = new Date(today); in90.setDate(in90.getDate() + 90);
  const in180 = new Date(today); in180.setDate(in180.getDate() + 180);
  return [
    { id: uid(), name: 'Health — Blue Cross', type: 'health', provider: 'Blue Cross', premium: 420, deductible: 1500, coverage: 500000, renewalDate: in30.toISOString().slice(0, 10), notes: '' },
    { id: uid(), name: 'Auto — State Farm', type: 'auto', provider: 'State Farm', premium: 145, deductible: 500, coverage: 100000, renewalDate: in90.toISOString().slice(0, 10), notes: '' },
    { id: uid(), name: 'Home — Allstate', type: 'home', provider: 'Allstate', premium: 95, deductible: 1000, coverage: 300000, renewalDate: in180.toISOString().slice(0, 10), notes: '' }
  ];
}

export function initPolicies(els) {
  const state = { policies: [], editingId: null };

  async function load() {
    try {
      const raw = await window.miniappsAI?.storage?.getItem(STORAGE_KEY);
      if (raw === null || raw === undefined) {
        state.policies = seedPolicies();
        await save();
        return;
      }
      const parsed = JSON.parse(raw);
      state.policies = Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      state.policies = [];
    }
  }

  async function save() {
    try {
      await window.miniappsAI?.storage?.setItem(STORAGE_KEY, JSON.stringify(state.policies));
    } catch (error) {
      showStatus(t('policies.saveFailed'), true);
    }
  }

  function showStatus(message, isError = false) {
    const line = els.policiesStatus;
    if (!line) return;
    line.textContent = message;
    line.classList.toggle('error', isError);
    line.hidden = false;
    window.clearTimeout(showStatus.timer);
    showStatus.timer = window.setTimeout(() => { line.hidden = true; }, 4200);
  }

  function computeSummary() {
    let totalPremium = 0, totalCoverage = 0, upcoming = 0;
    for (const p of state.policies) {
      totalPremium += p.premium || 0;
      totalCoverage += p.coverage || 0;
      const d = daysUntil(p.renewalDate);
      if (d !== null && d <= 30 && d >= 0) upcoming++;
    }
    return { totalPremium, totalCoverage, upcoming, count: state.policies.length };
  }

  function renderSummary() {
    const { totalPremium, totalCoverage, upcoming, count } = computeSummary();
    if (els.policiesTotalPremium) els.policiesTotalPremium.textContent = fmtUsd(totalPremium);
    if (els.policiesTotalCoverage) els.policiesTotalCoverage.textContent = fmtUsd(totalCoverage);
    if (els.policiesCount) els.policiesCount.textContent = String(count);
    if (els.policiesUpcoming) els.policiesUpcoming.textContent = String(upcoming);
  }

  function renderHeroStats() {
    if (els.heroStatPolicies) els.heroStatPolicies.textContent = String(state.policies.length);
    if (els.heroStatPremium) els.heroStatPremium.textContent = fmtUsd(computeSummary().totalPremium);
    if (els.heroStatGuides) els.heroStatGuides.textContent = String(window.GUIDES_COUNT || 0);
  }

  function renderList() {
    const list = els.policiesList;
    const empty = els.policiesEmpty;
    if (!list) return;
    list.innerHTML = '';
    if (!state.policies.length) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    for (const p of state.policies) {
      const d = daysUntil(p.renewalDate);
      const li = document.createElement('li');
      li.className = 'holding-card policy-card';

      const main = document.createElement('div');
      main.className = 'holding-main';

      const badge = document.createElement('span');
      badge.className = 'holding-badge';
      badge.textContent = TYPE_ICONS[p.type] || '▤';

      const text = document.createElement('div');
      const name = document.createElement('p');
      name.className = 'holding-name';
      name.textContent = p.name || '—';
      const meta = document.createElement('p');
      meta.className = 'holding-meta';
      const typeLabel = t(`policies.type.${p.type}`) || TYPE_LABELS[p.type] || p.type;
      meta.textContent = `${typeLabel} · ${p.provider || '—'} · ${fmtUsd(p.premium)}/mo`;
      text.append(name, meta);
      main.append(badge, text);

      const right = document.createElement('div');
      right.className = 'holding-right';
      const val = document.createElement('p');
      val.className = 'holding-value';
      val.textContent = fmtUsd(p.coverage);
      const meta2 = document.createElement('p');
      meta2.className = 'holding-meta';
      meta2.textContent = `${t('policies.renewal')}: ${fmtDate(p.renewalDate)}`;
      const badgeEl = document.createElement('span');
      badgeEl.className = 'policy-badge';
      if (d === null) {
        badgeEl.textContent = t('policies.noDate');
        badgeEl.classList.add('neutral');
      } else if (d < 0) {
        badgeEl.textContent = t('policies.overdue', { days: Math.abs(d) });
        badgeEl.classList.add('danger');
      } else if (d <= 30) {
        badgeEl.textContent = t('policies.dueSoon', { days: d });
        badgeEl.classList.add('warning');
      } else {
        badgeEl.textContent = t('policies.dueIn', { days: d });
        badgeEl.classList.add('ok');
      }
      const actions = document.createElement('div');
      actions.className = 'holding-actions';
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'icon-button';
      editBtn.textContent = t('actions.edit');
      editBtn.setAttribute('aria-label', t('actions.editAria', { name: p.name }));
      editBtn.addEventListener('click', () => startEdit(p.id));
      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'icon-button danger';
      deleteBtn.textContent = t('actions.delete');
      deleteBtn.setAttribute('aria-label', t('actions.deleteAria', { name: p.name }));
      deleteBtn.addEventListener('click', () => deletePolicy(p.id));
      actions.append(editBtn, deleteBtn);
      right.append(val, meta2, badgeEl, actions);

      li.append(main, right);
      list.appendChild(li);
    }
  }

  function render() {
    renderSummary();
    renderList();
    renderHeroStats();
  }

  function openForm(mode) {
    els.policiesForm.hidden = false;
    els.policiesError.hidden = true;
    if (mode === 'add') {
      state.editingId = null;
      els.policiesFormTitle.textContent = t('policies.titleAdd');
      els.policiesSaveButton.textContent = t('policies.save');
      els.policiesName.value = '';
      els.policiesType.value = 'health';
      els.policiesProvider.value = '';
      els.policiesPremium.value = '';
      els.policiesDeductible.value = '';
      els.policiesCoverage.value = '';
      els.policiesRenewal.value = '';
      els.policiesNotes.value = '';
      els.policiesName.focus();
    }
  }

  function startEdit(id) {
    const p = state.policies.find((x) => x.id === id);
    if (!p) return;
    state.editingId = id;
    openForm('edit');
    els.policiesFormTitle.textContent = t('policies.titleEdit');
    els.policiesSaveButton.textContent = t('policies.update');
    els.policiesName.value = p.name;
    els.policiesType.value = p.type;
    els.policiesProvider.value = p.provider;
    els.policiesPremium.value = p.premium;
    els.policiesDeductible.value = p.deductible;
    els.policiesCoverage.value = p.coverage;
    els.policiesRenewal.value = p.renewalDate;
    els.policiesNotes.value = p.notes || '';
    els.policiesName.focus();
  }

  function closeForm() {
    els.policiesForm.hidden = true;
    state.editingId = null;
  }

  function showFormError(message) {
    els.policiesError.textContent = message;
    els.policiesError.hidden = false;
  }

  async function deletePolicy(id) {
    state.policies = state.policies.filter((p) => p.id !== id);
    await save();
    render();
    showStatus(t('policies.deleted'));
  }

  function validate(name, type, premium, deductible, coverage, renewalDate) {
    if (!name) return t('policies.errorName');
    if (!type) return t('policies.errorType');
    if (!Number.isFinite(premium) || premium < 0) return t('policies.errorPremium');
    if (!Number.isFinite(deductible) || deductible < 0) return t('policies.errorDeductible');
    if (!Number.isFinite(coverage) || coverage <= 0) return t('policies.errorCoverage');
    if (renewalDate && isNaN(new Date(renewalDate + 'T00:00:00').getTime())) return t('policies.errorDate');
    return null;
  }

  function exportJson() {
    const data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      policies: state.policies
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    downloadBlob(blob, 'insurancehub-policies.json');
  }

  function exportCsv() {
    const header = ['Name', 'Type', 'Provider', 'Premium', 'Deductible', 'Coverage', 'Renewal', 'Notes'];
    const rows = state.policies.map((p) => [
      p.name || '', p.type || '', p.provider || '',
      p.premium ?? '', p.deductible ?? '', p.coverage ?? '',
      p.renewalDate || '', (p.notes || '').replace(/\n/g, ' ')
    ]);
    const csv = [header, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    downloadBlob(blob, 'insurancehub-policies.csv');
  }

  async function importJson(file) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.policies) ? parsed.policies : null);
      if (!arr) {
        showStatus(t('policies.importError'), true);
        return;
      }
      const valid = arr.filter((p) => p && typeof p === 'object' && p.name && p.type);
      if (!valid.length) {
        showStatus(t('policies.importError'), true);
        return;
      }
      const merged = [...state.policies];
      for (const p of valid) {
        merged.push({
          id: uid(),
          name: String(p.name || '').slice(0, 200),
          type: String(p.type || 'other'),
          provider: String(p.provider || '').slice(0, 200),
          premium: Math.max(0, parseFloat(p.premium) || 0),
          deductible: Math.max(0, parseFloat(p.deductible) || 0),
          coverage: Math.max(0, parseFloat(p.coverage) || 0),
          renewalDate: typeof p.renewalDate === 'string' ? p.renewalDate : '',
          notes: String(p.notes || '').slice(0, 1000)
        });
      }
      state.policies = merged;
      await save();
      render();
      showStatus(t('policies.imported', { count: valid.length }));
    } catch (error) {
      showStatus(t('policies.importError'), true);
    }
  }

  function wireEvents() {
    els.policiesAddButton?.addEventListener('click', () => openForm('add'));
    els.policiesCancelButton?.addEventListener('click', closeForm);

    els.policiesExportJson?.addEventListener('click', exportJson);
    els.policiesExportCsv?.addEventListener('click', exportCsv);
    els.policiesImportButton?.addEventListener('click', () => els.policiesImportInput?.click());
    els.policiesImportInput?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (file) await importJson(file);
      e.target.value = '';
    });

    els.policiesForm?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const name = els.policiesName.value.trim();
      const type = els.policiesType.value;
      const provider = els.policiesProvider.value.trim();
      const premium = parseFloat(els.policiesPremium.value);
      const deductible = parseFloat(els.policiesDeductible.value);
      const coverage = parseFloat(els.policiesCoverage.value);
      const renewalDate = els.policiesRenewal.value;
      const notes = els.policiesNotes.value.trim();
      const error = validate(name, type, premium, deductible, coverage, renewalDate);
      if (error) { showFormError(error); return; }
      els.policiesError.hidden = true;

      if (state.editingId) {
        const p = state.policies.find((x) => x.id === state.editingId);
        if (p) Object.assign(p, { name, type, provider, premium, deductible, coverage, renewalDate, notes });
      } else {
        state.policies.push({ id: uid(), name, type, provider, premium, deductible, coverage, renewalDate, notes });
      }
      await save();
      closeForm();
      render();
      showStatus(t('policies.saved'));
    });
  }

  async function init() {
    await load();
    wireEvents();
    render();
  }

  return { init, render, getPolicies: () => [...state.policies] };
}
