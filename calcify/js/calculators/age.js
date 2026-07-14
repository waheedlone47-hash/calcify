/* ============================================
   CALCIFY - Age Calculator
   ============================================ */

(function() {
  'use strict';

  const form = document.getElementById('age-form');
  const resultContainer = document.getElementById('age-result');
  const birthDateInput = document.getElementById('birth-date');
  const endDateInput = document.getElementById('end-date');

  // Set max date to today
  const today = new Date().toISOString().split('T')[0];
  if (birthDateInput) birthDateInput.setAttribute('max', today);
  if (endDateInput) endDateInput.setAttribute('max', today);

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      calculateAge();
    });
  }

  function calculateAge() {
    const birthDate = new Date(birthDateInput.value);
    const endDate = endDateInput.value ? new Date(endDateInput.value) : new Date();

    if (isNaN(birthDate.getTime())) {
      showError('Please enter a valid birth date');
      return;
    }

    if (endDate < birthDate) {
      showError('End date must be after birth date');
      return;
    }

    const age = getAgeDetails(birthDate, endDate);
    displayResults(age, birthDate, endDate);
  }

  function getAgeDetails(birthDate, endDate) {
    let years = endDate.getFullYear() - birthDate.getFullYear();
    let months = endDate.getMonth() - birthDate.getMonth();
    let days = endDate.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    // Total calculations
    const totalMonths = years * 12 + months;
    const totalWeeks = Math.floor((endDate - birthDate) / (1000 * 60 * 60 * 24 * 7));
    const totalDays = Math.floor((endDate - birthDate) / (1000 * 60 * 60 * 24));
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    const totalSeconds = totalMinutes * 60;

    // Next birthday
    const nextBirthday = new Date(birthDate);
    nextBirthday.setFullYear(endDate.getFullYear());
    if (nextBirthday < endDate) {
      nextBirthday.setFullYear(endDate.getFullYear() + 1);
    }
    const daysUntilBirthday = Math.ceil((nextBirthday - endDate) / (1000 * 60 * 60 * 24));

    return {
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      daysUntilBirthday
    };
  }

  function displayResults(age, birthDate, endDate) {
    const endDateStr = endDateInput.value ? formatDate(endDate) : 'Today';

    resultContainer.innerHTML = `
      <div class="result-value">${age.years} years, ${age.months} months, ${age.days} days</div>
      <div class="result-label">Age from ${formatDate(birthDate)} to ${endDateStr}</div>
      <div class="result-details">
        <div class="result-detail">
          <span class="result-detail-label">Total Months</span>
          <span class="result-detail-value">${age.totalMonths.toLocaleString()}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Total Weeks</span>
          <span class="result-detail-value">${age.totalWeeks.toLocaleString()}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Total Days</span>
          <span class="result-detail-value">${age.totalDays.toLocaleString()}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Total Hours</span>
          <span class="result-detail-value">${age.totalHours.toLocaleString()}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Total Minutes</span>
          <span class="result-detail-value">${age.totalMinutes.toLocaleString()}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Total Seconds</span>
          <span class="result-detail-value">${age.totalSeconds.toLocaleString()}</span>
        </div>
        <div class="result-detail">
          <span class="result-detail-label">Days Until Next Birthday</span>
          <span class="result-detail-value">${age.daysUntilBirthday}</span>
        </div>
      </div>
    `;

    resultContainer.classList.add('active');
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function formatDate(date) {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }

  function showError(message) {
    resultContainer.innerHTML = `
      <div class="result-value" style="color: var(--danger);">Error</div>
      <div class="result-label">${message}</div>
    `;
    resultContainer.classList.add('active');
  }

})();
