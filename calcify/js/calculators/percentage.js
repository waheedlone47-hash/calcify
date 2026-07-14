/* ============================================
   CALCIFY - Percentage Calculator
   ============================================ */

(function() {
  'use strict';

  // Tab switching
  const tabs = document.querySelectorAll('.calc-tab');
  const panels = document.querySelectorAll('.calc-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');

      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      document.getElementById(target).classList.add('active');

      // Clear results
      document.getElementById('percentage-result').classList.remove('active');
    });
  });

  // Calculator 1: What is X% of Y?
  const form1 = document.getElementById('percentage-form-1');
  if (form1) {
    form1.addEventListener('submit', (e) => {
      e.preventDefault();
      calculatePercentageOf();
    });
  }

  function calculatePercentageOf() {
    const percentage = parseFloat(document.getElementById('percentage-of').value);
    const total = parseFloat(document.getElementById('total-of').value);
    const resultContainer = document.getElementById('percentage-result');

    if (isNaN(percentage) || isNaN(total)) {
      showError(resultContainer, 'Please enter valid numbers');
      return;
    }

    const result = (percentage / 100) * total;
    const resultRounded = Math.round(result * 100) / 100;

    resultContainer.innerHTML = `
      <div class="result-value">${resultRounded.toLocaleString()}</div>
      <div class="result-label">${percentage}% of ${total.toLocaleString()}</div>
      <div class="result-details">
        <div class="result-detail">
          <span class="result-detail-label">Calculation</span>
          <span class="result-detail-value">(${percentage} ÷ 100) × ${total}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Result</span>
          <span class="result-detail-value">${resultRounded.toLocaleString()}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Remaining</span>
          <span class="result-detail-value">${(total - resultRounded).toLocaleString()}</span>
        </div>
      </div>
    `;

    resultContainer.classList.add('active');
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Calculator 2: X is what % of Y?
  const form2 = document.getElementById('percentage-form-2');
  if (form2) {
    form2.addEventListener('submit', (e) => {
      e.preventDefault();
      calculateWhatPercentage();
    });
  }

  function calculateWhatPercentage() {
    const part = parseFloat(document.getElementById('part-value').value);
    const total = parseFloat(document.getElementById('total-value').value);
    const resultContainer = document.getElementById('percentage-result');

    if (isNaN(part) || isNaN(total) || total === 0) {
      showError(resultContainer, 'Please enter valid numbers (total cannot be zero)');
      return;
    }

    const percentage = (part / total) * 100;
    const percentageRounded = Math.round(percentage * 100) / 100;

    resultContainer.innerHTML = `
      <div class="result-value">${percentageRounded}%</div>
      <div class="result-label">${part.toLocaleString()} is what % of ${total.toLocaleString()}</div>
      <div class="result-details">
        <div class="result-detail">
          <span class="result-detail-label">Calculation</span>
          <span class="result-detail-value">(${part} ÷ ${total}) × 100</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Percentage</span>
          <span class="result-detail-value">${percentageRounded}%</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Fraction</span>
          <span class="result-detail-value">${(part / total).toFixed(4)}</span>
        </div>
      </div>
    `;

    resultContainer.classList.add('active');
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Calculator 3: Percentage Change
  const form3 = document.getElementById('percentage-form-3');
  if (form3) {
    form3.addEventListener('submit', (e) => {
      e.preventDefault();
      calculatePercentageChange();
    });
  }

  function calculatePercentageChange() {
    const original = parseFloat(document.getElementById('original-value').value);
    const newValue = parseFloat(document.getElementById('new-value').value);
    const resultContainer = document.getElementById('percentage-result');

    if (isNaN(original) || isNaN(newValue) || original === 0) {
      showError(resultContainer, 'Please enter valid numbers (original cannot be zero)');
      return;
    }

    const change = newValue - original;
    const percentageChange = (change / original) * 100;
    const percentageRounded = Math.round(percentageChange * 100) / 100;
    const isIncrease = change >= 0;

    resultContainer.innerHTML = `
      <div class="result-value" style="color: ${isIncrease ? 'var(--success)' : 'var(--danger)'}">
        ${isIncrease ? '+' : ''}${percentageRounded}%
      </div>
      <div class="result-label">Percentage Change from ${original.toLocaleString()} to ${newValue.toLocaleString()}</div>
      <div class="result-details">
        <div class="result-detail">
          <span class="result-detail-label">Change Type</span>
          <span class="result-detail-value" style="color: ${isIncrease ? 'var(--success)' : 'var(--danger)'}">${isIncrease ? 'Increase' : 'Decrease'}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Absolute Change</span>
          <span class="result-detail-value">${change.toLocaleString()}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Percentage Change</span>
          <span class="result-detail-value">${isIncrease ? '+' : ''}${percentageRounded}%</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Multiplier</span>
          <span class="result-detail-value">${(newValue / original).toFixed(4)}x</span>
        </div>
      </div>
    `;

    resultContainer.classList.add('active');
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function showError(container, message) {
    container.innerHTML = `
      <div class="result-value" style="color: var(--danger);">Error</div>
      <div class="result-label">${message}</div>
    `;
    container.classList.add('active');
  }

})();
