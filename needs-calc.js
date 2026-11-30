const t = (key, values) => window.miniappI18n?.t(key, values) ?? key;

const STORAGE_KEY = 'insurancehub-needs';

function fmtUsd(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n || 0);
}

export function initNeedsCalc(els) {
  async function load() {
    try {
      const raw = await window.miniappsAI?.storage?.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.income != null) els.needsIncome.value = saved.income;
      if (saved.years != null) els.needsYears.value = saved.years;
      if (saved.debts != null) els.needsDebts.value = saved.debts;
      if (saved.dependents != null) els.needsDependents.value = saved.dependents;
      if (saved.existing != null) els.needsExisting.value = saved.existing;
    } catch (error) { /* ignore */ }
  }

  async function save() {
    try {
      await window.miniappsAI?.storage?.setItem(STORAGE_KEY, JSON.stringify({
        income: els.needsIncome.value,
        years: els.needsYears.value,
        debts: els.needsDebts.value,
        dependents: els.needsDependents.value,
        existing: els.needsExisting.value
      }));
    } catch (error) { /* ignore */ }
  }

  function compute() {
    const income = Math.max(0, parseFloat(els.needsIncome.value) || 0);
    const years = Math.max(0, parseFloat(els.needsYears.value) || 0);
    const debts = Math.max(0, parseFloat(els.needsDebts.value) || 0);
    const dependents = Math.max(0, parseInt(els.needsDependents.value, 10) || 0);
    const existing = Math.max(0, parseFloat(els.needsExisting.value) || 0);

    const incomeReplacement = income * years;
    const dependentCost = dependents * 50000;
    const recommended = incomeReplacement + debts + dependentCost;
    const gap = Math.max(0, recommended - existing);

    els.needsIncomeReplacement.textContent = fmtUsd(incomeReplacement);
    els.needsDependentCost.textContent = fmtUsd(dependentCost);
    els.needsRecommended.textContent = fmtUsd(recommended);
    els.needsGap.textContent = fmtUsd(gap);

    const statusEl = els.needsStatus;
    if (statusEl) {
      if (existing >= recommended && recommended > 0) {
        statusEl.textContent = t('tools.covered');
        statusEl.className = 'needs-status ok';
      } else if (existing > 0 && existing < recommended) {
        statusEl.textContent = t('tools.partial', { gap: fmtUsd(gap) });
        statusEl.className = 'needs-status warning';
      } else {
        statusEl.textContent = t('tools.none');
        statusEl.className = 'needs-status danger';
      }
    }
  }

  function wireEvents() {
    ['needsIncome', 'needsYears', 'needsDebts', 'needsDependents', 'needsExisting'].forEach((id) => {
      els[id]?.addEventListener('input', () => { compute(); save(); });
    });
  }

  async function init() {
    await load();
    wireEvents();
    compute();
  }

  return { init };
}
