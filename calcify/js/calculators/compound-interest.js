/* ============================================
   CALCIFY - Compound Interest Calculator
   ============================================ */

(function() {
  'use strict';

  const form = document.getElementById('compound-form');
  const resultContainer = document.getElementById('compound-result');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      calculateCompoundInterest();
    });
  }

  function calculateCompoundInterest() {
    const principal = parseFloat(document.getElementById('principal').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const years = parseFloat(document.getElementById('years').value);
    const frequency = parseInt(document.getElementById('frequency').value);
    const monthlyContribution = parseFloat(document.getElementById('monthly-contribution').value) || 0;

    if (!principal || !rate || !years || principal < 0 || rate < 0 || years <= 0) {
      showError('Please enter valid investment details');
      return;
    }

    const n = frequency; // compounding frequency per year
    const r = rate / 100; // annual rate as decimal
    const t = years; // time in years

    // Compound interest formula: A = P(1 + r/n)^(nt)
    const amount = principal * Math.pow(1 + r / n, n * t);

    // Future value with monthly contributions
    // FV = P(1 + r/n)^(nt) + PMT * [((1 + r/n)^(nt) - 1) / (r/n)]
    let totalAmount = amount;
    let totalContributions = 0;

    if (monthlyContribution > 0 && r > 0) {
      const monthlyRate = r / 12;
      const months = t * 12;
      const fvContributions = monthlyContribution * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
      totalAmount += fvContributions;
      totalContributions = monthlyContribution * months;
    } else if (monthlyContribution > 0) {
      totalContributions = monthlyContribution * t * 12;
      totalAmount += totalContributions;
    }

    const totalInterest = totalAmount - principal - totalContributions;
    const totalInvested = principal + totalContributions;

    // Generate yearly breakdown
    const yearlyData = generateYearlyData(principal, r, n, t, monthlyContribution);

    displayResults({
      principal,
      totalAmount,
      totalInterest,
      totalInvested,
      totalContributions,
      rate,
      years,
      frequency,
      monthlyContribution,
      yearlyData
    });
  }

  function generateYearlyData(principal, r, n, t, monthlyContribution) {
    const data = [];

    for (let year = 1; year <= t; year++) {
      const amount = principal * Math.pow(1 + r / n, n * year);
      let fvContributions = 0;

      if (monthlyContribution > 0 && r > 0) {
        const monthlyRate = r / 12;
        const months = year * 12;
        fvContributions = monthlyContribution * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
      } else if (monthlyContribution > 0) {
        fvContributions = monthlyContribution * year * 12;
      }

      const total = amount + fvContributions;
      const invested = principal + (monthlyContribution * year * 12);
      const interest = total - invested;

      data.push({ year, total, invested, interest });
    }

    return data;
  }

  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  }

  function displayResults(data) {
    const yearlyRows = data.yearlyData.map(row => `
      <tr>
        <td style="padding: 0.5rem; border-bottom: 1px solid var(--border-light);">${row.year}</td>
        <td style="padding: 0.5rem; border-bottom: 1px solid var(--border-light);">${formatCurrency(row.total)}</td>
        <td style="padding: 0.5rem; border-bottom: 1px solid var(--border-light);">${formatCurrency(row.invested)}</td>
        <td style="padding: 0.5rem; border-bottom: 1px solid var(--border-light);">${formatCurrency(row.interest)}</td>
      </tr>
    `).join('');

    const frequencyLabels = {
      1: 'Annually',
      2: 'Semi-Annually',
      4: 'Quarterly',
      12: 'Monthly',
      52: 'Weekly',
      365: 'Daily'
    };

    resultContainer.innerHTML = `
      <div class="result-value">${formatCurrency(data.totalAmount)}</div>
      <div class="result-label">Final Amount after ${data.years} years</div>
      <div class="result-details">
        <div class="result-detail">
          <span class="result-detail-label">Initial Investment</span>
          <span class="result-detail-value">${formatCurrency(data.principal)}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Total Contributions</span>
          <span class="result-detail-value">${formatCurrency(data.totalContributions)}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Total Interest Earned</span>
          <span class="result-detail-value" style="color: var(--success);">${formatCurrency(data.totalInterest)}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Total Invested</span>
          <span class="result-detail-value">${formatCurrency(data.totalInvested)}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Interest Rate</span>
          <span class="result-detail-value">${data.rate}%</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Compounding</span>
          <span class="result-detail-value">${frequencyLabels[data.frequency]}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Return on Investment</span>
          <span class="result-detail-value">${((data.totalInterest / data.totalInvested) * 100).toFixed(2)}%</span>
        </div>
      </div>
      <div style="margin-top: 1.5rem;">
        <h4 style="font-size: 1rem; margin-bottom: 0.75rem; color: var(--text-primary);">Yearly Breakdown</h4>
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; font-size: 0.875rem;">
            <thead>
              <tr style="border-bottom: 2px solid var(--border);">
                <th style="text-align: left; padding: 0.5rem; color: var(--text-secondary); font-weight: 500;">Year</th>
                <th style="text-align: left; padding: 0.5rem; color: var(--text-secondary); font-weight: 500;">Total Value</th>
                <th style="text-align: left; padding: 0.5rem; color: var(--text-secondary); font-weight: 500;">Invested</th>
                <th style="text-align: left; padding: 0.5rem; color: var(--text-secondary); font-weight: 500;">Interest</th>
              </tr>
            </thead>
            <tbody>
              ${yearlyRows}
            </tbody>
          </table>
        </div>
      </div>
    `;

    resultContainer.classList.add('active');
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function showError(message) {
    resultContainer.innerHTML = `
      <div class="result-value" style="color: var(--danger);">Error</div>
      <div class="result-label">${message}</div>
    `;
    resultContainer.classList.add('active');
  }

})();
