/* ============================================
   CALCIFY - BMI Calculator
   ============================================ */

(function() {
  'use strict';

  const form = document.getElementById('bmi-form');
  const resultContainer = document.getElementById('bmi-result');
  const unitToggle = document.getElementById('unit-toggle');
  const metricFields = document.getElementById('metric-fields');
  const imperialFields = document.getElementById('imperial-fields');

  if (unitToggle) {
    unitToggle.addEventListener('change', () => {
      if (unitToggle.value === 'imperial') {
        metricFields.style.display = 'none';
        imperialFields.style.display = 'block';
      } else {
        metricFields.style.display = 'block';
        imperialFields.style.display = 'none';
      }
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      calculateBMI();
    });
  }

  function calculateBMI() {
    const unit = unitToggle ? unitToggle.value : 'metric';
    let weight, height, bmi;

    if (unit === 'metric') {
      weight = parseFloat(document.getElementById('weight-kg').value);
      height = parseFloat(document.getElementById('height-cm').value);

      if (!weight || !height || weight <= 0 || height <= 0) {
        showError('Please enter valid weight and height values');
        return;
      }

      bmi = weight / Math.pow(height / 100, 2);
    } else {
      const weightLbs = parseFloat(document.getElementById('weight-lbs').value);
      const feet = parseFloat(document.getElementById('height-ft').value) || 0;
      const inches = parseFloat(document.getElementById('height-in').value) || 0;

      weight = weightLbs;
      height = (feet * 12) + inches;

      if (!weight || !height || weight <= 0 || height <= 0) {
        showError('Please enter valid weight and height values');
        return;
      }

      bmi = (weight / Math.pow(height, 2)) * 703;
    }

    bmi = Math.round(bmi * 10) / 10;
    displayResults(bmi, weight, height, unit);
  }

  function getBMICategory(bmi) {
    if (bmi < 18.5) return { category: 'Underweight', color: '#3b82f6', range: 'Below 18.5' };
    if (bmi < 25) return { category: 'Normal Weight', color: '#22c55e', range: '18.5 - 24.9' };
    if (bmi < 30) return { category: 'Overweight', color: '#f59e0b', range: '25.0 - 29.9' };
    return { category: 'Obese', color: '#ef4444', range: '30.0 and above' };
  }

  function getIdealWeight(height, unit) {
    if (unit === 'metric') {
      const minWeight = (18.5 * Math.pow(height / 100, 2)).toFixed(1);
      const maxWeight = (24.9 * Math.pow(height / 100, 2)).toFixed(1);
      return `${minWeight} - ${maxWeight} kg`;
    } else {
      const minWeight = ((18.5 * Math.pow(height, 2)) / 703).toFixed(1);
      const maxWeight = ((24.9 * Math.pow(height, 2)) / 703).toFixed(1);
      return `${minWeight} - ${maxWeight} lbs`;
    }
  }

  function displayResults(bmi, weight, height, unit) {
    const category = getBMICategory(bmi);
    const idealWeight = getIdealWeight(height, unit);

    resultContainer.innerHTML = `
      <div class="result-value" style="color: ${category.color};">${bmi}</div>
      <div class="result-label">BMI - ${category.category}</div>
      <div class="result-details">
        <div class="result-detail">
          <span class="result-detail-label">Category</span>
          <span class="result-detail-value" style="color: ${category.color};">${category.category}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">BMI Range</span>
          <span class="result-detail-value">${category.range}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Ideal Weight Range</span>
          <span class="result-detail-value">${idealWeight}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Ponderal Index</span>
          <span class="result-detail-value">${(bmi / (height / 100)).toFixed(1)} kg/m³</span>
        </div>
      </div>
      <div style="margin-top: 1.5rem; padding: 1rem; background: var(--bg-secondary); border-radius: var(--radius); font-size: 0.875rem; color: var(--text-secondary);">
        <strong style="color: var(--text-primary);">Health Tip:</strong> ${getHealthTip(bmi)}
      </div>
    `;

    resultContainer.classList.add('active');
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function getHealthTip(bmi) {
    if (bmi < 18.5) {
      return 'Consider consulting a nutritionist to develop a healthy weight gain plan. Focus on nutrient-dense foods and strength training.';
    } else if (bmi < 25) {
      return 'Great job maintaining a healthy weight! Keep up with regular exercise and a balanced diet to stay in this range.';
    } else if (bmi < 30) {
      return 'Small lifestyle changes can help. Try incorporating more physical activity and mindful eating habits into your daily routine.';
    } else {
      return 'Consider speaking with a healthcare provider about a comprehensive weight management plan that includes diet, exercise, and behavioral changes.';
    }
  }

  function showError(message) {
    resultContainer.innerHTML = `
      <div class="result-value" style="color: var(--danger);">Error</div>
      <div class="result-label">${message}</div>
    `;
    resultContainer.classList.add('active');
  }

})();
