/* ============================================
   CALCIFY - Loan Calculator
   ============================================ */

(function() {
  'use strict';

  const form = document.getElementById('loan-form');
  const resultContainer = document.getElementById('loan-result');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      calculateLoan();
    });
  }

  function calculateLoan() {
    const loanAmount = parseFloat(document.getElementById('loan-amount').value);
    const interestRate = parseFloat(document.getElementById('interest-rate').value);
    const loanTerm = parseInt(document.getElementById('loan-term').value);
    const termUnit = document.getElementById('term-unit').value;

    if (!loanAmount || !interestRate || !loanTerm || loanAmount <= 0 || interestRate < 0 || loanTerm <= 0) {
      showError('Please enter valid loan details');
      return;
    }

    // Convert to monthly
    const months = termUnit === 'years' ? loanTerm * 12 : loanTerm;
    const monthlyRate = interestRate / 100 / 12;

    let monthlyPayment, totalPayment, totalInterest;

    if (monthlyRate === 0) {
      monthlyPayment = loanAmount / months;
      totalPayment = loanAmount;
      totalInterest = 0;
    } else {
      monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
      totalPayment = monthlyPayment * months;
      totalInterest = totalPayment - loanAmount;
    }

    // Generate amortization schedule (first 12 months and last month)
    const schedule = generateSchedule(loanAmount, monthlyRate, months, monthlyPayment);

    displayResults({
      loanAmount,
      monthlyPayment,
      totalPayment,
      totalInterest,
      months,
      schedule
    });
  }

  function generateSchedule(principal, monthlyRate, months, monthlyPayment) {
    let balance = principal;
    const schedule = [];

    for (let i = 1; i <= months; i++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = monthlyPayment - interestPayment;
      balance -= principalPayment;

      if (balance < 0) balance = 0;

      // Show first 6, last, and every 12th month
      if (i <= 6 || i === months || i % 12 === 0) {
        schedule.push({
          month: i,
          payment: monthlyPayment,
          principal: principalPayment,
          interest: interestPayment,
          balance: balance
        });
      }
    }

    return schedule;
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
    const scheduleRows = data.schedule.map(row => `
      <tr>
        <td>${row.month}</td>
        <td>${formatCurrency(row.payment)}</td>
        <td>${formatCurrency(row.principal)}</td>
        <td>${formatCurrency(row.interest)}</td>
        <td>${formatCurrency(row.balance)}</td>
      </tr>
    `).join('');

    resultContainer.innerHTML = `
      <div class="result-value">${formatCurrency(data.monthlyPayment)}</div>
      <div class="result-label">Monthly Payment</div>
      <div class="result-details">
        <div class="result-detail">
          <span class="result-detail-label">Loan Amount</span>
          <span class="result-detail-value">${formatCurrency(data.loanAmount)}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Total Payment</span>
          <span class="result-detail-value">${formatCurrency(data.totalPayment)}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Total Interest</span>
          <span class="result-detail-value">${formatCurrency(data.totalInterest)}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Number of Payments</span>
          <span class="result-detail-value">${data.months}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Interest to Principal Ratio</span>
          <span class="result-detail-value">${((data.totalInterest / data.loanAmount) * 100).toFixed(2)}%</span>
        </div>
      </div>
      <div style="margin-top: 1.5rem;">
        <h4 style="font-size: 1rem; margin-bottom: 0.75rem; color: var(--text-primary);">Amortization Schedule</h4>
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; font-size: 0.875rem;">
            <thead>
              <tr style="border-bottom: 2px solid var(--border);">
                <th style="text-align: left; padding: 0.5rem; color: var(--text-secondary); font-weight: 500;">Month</th>
                <th style="text-align: left; padding: 0.5rem; color: var(--text-secondary); font-weight: 500;">Payment</th>
                <th style="text-align: left; padding: 0.5rem; color: var(--text-secondary); font-weight: 500;">Principal</th>
                <th style="text-align: left; padding: 0.5rem; color: var(--text-secondary); font-weight: 500;">Interest</th>
                <th style="text-align: left; padding: 0.5rem; color: var(--text-secondary); font-weight: 500;">Balance</th>
              </tr>
            </thead>
            <tbody>
              ${scheduleRows}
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
