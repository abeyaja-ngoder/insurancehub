const t = (key, values) => window.miniappI18n?.t(key, values) ?? key;

const STORAGE_KEY = 'insurancehub-calculator';

function fmtUsd(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(n || 0);
}

export function initCalculator(els) {
  async function load() {
    try {
      const raw = await window.miniappsAI?.storage?.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.premium != null) els.calcPremium.value = saved.premium;
      if (saved.deductible != null) els.calcDeductible.value = saved.deductible;
      if (saved.annualUsage != null) els.calcAnnualUsage.value = saved.annualUsage;
      if (saved.coinsurance != null) els.calcCoinsurance.value = saved.coinsurance;
    } catch (error) { /* ignore */ }
  }

  async function save() {
    try {
      await window.miniappsAI?.storage?.setItem(STORAGE_KEY, JSON.stringify({
        premium: els.calcPremium.value,
        deductible: els.calcDeductible.value,
        annualUsage: els.calcAnnualUsage.value,
        coinsurance: els.calcCoinsurance.value
      }));
    } catch (error) { /* ignore */ }
  }

  function compute() {
    const premium = Math.max(0, parseFloat(els.calcPremium.value) || 0);
    const deductible = Math.max(0, parseFloat(els.calcDeductible.value) || 0);
    const annualUsage = Math.max(0, parseFloat(els.calcAnnualUsage.value) || 0);
    const coinsurance = Math.max(0, parseFloat(els.calcCoinsurance.value) || 0) / 100;

    const annualPremium = premium * 12;
    const outOfPocket = Math.min(annualUsage, deductible) + Math.max(0, annualUsage - deductible) * coinsurance;
    const totalCost = annualPremium + outOfPocket;
    const coverageShare = annualUsage > 0 ? Math.max(0, annualUsage - outOfPocket) : 0;

    els.calcAnnualPremium.textContent = fmtUsd(annualPremium);
    els.calcOutOfPocket.textContent = fmtUsd(outOfPocket);
    els.calcTotalCost.textContent = fmtUsd(totalCost);
    els.calcCoverageShare.textContent = fmtUsd(coverageShare);
    renderCompare(annualUsage, coinsurance, deductible);
  }

  function renderCompare(annualUsage, coinsurance, currentDeductible) {
    const grid = els.calcCompareGrid;
    if (!grid) return;
    const scenarios = [
      { key: 'compareLow', label: t('calc.compareLow'), deductible: Math.max(0, currentDeductible * 0.5) },
      { key: 'compareMid', label: t('calc.compareMid'), deductible: currentDeductible },
      { key: 'compareHigh', label: t('calc.compareHigh'), deductible: currentDeductible * 2 }
    ];
    grid.innerHTML = '';
    for (const s of scenarios) {
      const oop = Math.min(annualUsage, s.deductible) + Math.max(0, annualUsage - s.deductible) * coinsurance;
      const card = document.createElement('div');
      card.className = 'calc-compare-card';
      if (s.key === 'compareMid') card.classList.add('is-active');
      const label = document.createElement('p');
      label.className = 'calc-compare-card-label';
      label.textContent = s.label;
      const value = document.createElement('p');
      value.className = 'calc-compare-card-value';
      value.textContent = fmtUsd(oop);
      const sub = document.createElement('p');
      sub.className = 'calc-compare-card-sub';
      sub.textContent = `${t('calc.deductible')}: ${fmtUsd(s.deductible)}`;
      card.append(label, value, sub);
      grid.appendChild(card);
    }
  }

  function wireEvents() {
    ['calcPremium', 'calcDeductible', 'calcAnnualUsage', 'calcCoinsurance'].forEach((id) => {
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
