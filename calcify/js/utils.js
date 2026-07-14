/* ============================================
   CALCIFY - Utility Functions
   Shared helpers for all calculator pages
   ============================================ */

const CalcifyUtils = (function () {
  'use strict';

  // ── Domain config (single source of truth) ──
  const DOMAIN = 'https://calcify.info';

  // ── Number Formatting ──
  function formatNumber(value, decimals = 2) {
    if (value === null || value === undefined || isNaN(value)) return '—';
    return Number(value).toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals
    });
  }

  function formatCurrency(value, currency = 'USD', decimals = 2) {
    if (isNaN(value)) return '—';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  }

  function formatPercent(value, decimals = 2) {
    if (isNaN(value)) return '—';
    return `${formatNumber(value, decimals)}%`;
  }

  // ── Input Validation ──
  function isValidNumber(value) {
    const n = parseFloat(value);
    return !isNaN(n) && isFinite(n);
  }

  function isPositive(value) {
    return isValidNumber(value) && parseFloat(value) > 0;
  }

  function isNonNegative(value) {
    return isValidNumber(value) && parseFloat(value) >= 0;
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(parseFloat(value), min), max);
  }

  // ── Error Display ──
  function showError(inputEl, message) {
    clearError(inputEl);
    inputEl.classList.add('input-error');
    inputEl.setAttribute('aria-invalid', 'true');
    const err = document.createElement('span');
    err.className = 'field-error';
    err.setAttribute('role', 'alert');
    err.textContent = message;
    inputEl.parentNode.appendChild(err);
  }

  function clearError(inputEl) {
    inputEl.classList.remove('input-error');
    inputEl.removeAttribute('aria-invalid');
    const existing = inputEl.parentNode.querySelector('.field-error');
    if (existing) existing.remove();
  }

  function clearAllErrors(form) {
    form.querySelectorAll('.input-error').forEach(el => clearError(el));
  }

  // ── Copy to Clipboard ──
  async function copyToClipboard(text, buttonEl) {
    try {
      await navigator.clipboard.writeText(text);
      if (buttonEl) flashButton(buttonEl, 'Copied!');
      return true;
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (buttonEl && ok) flashButton(buttonEl, 'Copied!');
      return ok;
    }
  }

  function flashButton(btn, text, duration = 2000) {
    const original = btn.innerHTML;
    btn.innerHTML = text;
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = original;
      btn.disabled = false;
    }, duration);
  }

  // ── Share ──
  async function shareCalculator(title, text, url) {
    const shareUrl = url || window.location.href;
    const shareTitle = title || document.title;
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text, url: shareUrl });
        return true;
      } catch { /* user cancelled */ }
    }
    return copyToClipboard(shareUrl);
  }

  // ── Print ──
  function printPage() {
    window.print();
  }

  // ── Date helpers ──
  function today() {
    return new Date().toISOString().split('T')[0];
  }

  function daysBetween(date1, date2) {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    return Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
  }

  // ── Expose ──
  return {
    DOMAIN,
    formatNumber,
    formatCurrency,
    formatPercent,
    isValidNumber,
    isPositive,
    isNonNegative,
    clamp,
    showError,
    clearError,
    clearAllErrors,
    copyToClipboard,
    flashButton,
    shareCalculator,
    printPage,
    today,
    daysBetween
  };
})();
