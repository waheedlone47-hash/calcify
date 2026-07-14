/* ============================================
   CALCIFY - Search Functionality
   ============================================ */

(function() {
  'use strict';

  const searchData = [
    { 
      title: 'Age Calculator', 
      description: 'Calculate your exact age in years, months, and days',
      href: 'calculators/age-calculator.html',
      category: 'Time',
      keywords: 'age, birthday, date, years, months, days'
    },
    { 
      title: 'BMI Calculator', 
      description: 'Calculate Body Mass Index and check your health status',
      href: 'calculators/bmi-calculator.html',
      category: 'Health',
      keywords: 'bmi, body mass index, weight, height, health, fitness'
    },
    { 
      title: 'Percentage Calculator', 
      description: 'Calculate percentages, percentage change, and more',
      href: 'calculators/percentage-calculator.html',
      category: 'Math',
      keywords: 'percentage, percent, ratio, fraction, math'
    },
    { 
      title: 'Loan Calculator', 
      description: 'Calculate monthly payments, total interest, and amortization',
      href: 'calculators/loan-calculator.html',
      category: 'Finance',
      keywords: 'loan, mortgage, payment, interest, finance, amortization'
    },
    { 
      title: 'Compound Interest Calculator', 
      description: 'Calculate compound interest and investment growth',
      href: 'calculators/compound-interest-calculator.html',
      category: 'Finance',
      keywords: 'compound interest, investment, savings, growth, finance'
    }
  ];

  const searchInput = document.querySelector('.search-input');
  const searchResults = document.querySelector('.search-results');

  if (!searchInput || !searchResults) return;

  let selectedIndex = -1;

  function highlightMatch(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }

  function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function performSearch(query) {
    query = query.trim().toLowerCase();

    if (!query) {
      searchResults.classList.remove('active');
      return;
    }

    const results = searchData.filter(item => {
      const searchText = `${item.title} ${item.description} ${item.category} ${item.keywords}`.toLowerCase();
      return searchText.includes(query);
    });

    renderResults(results, query);
  }

  function renderResults(results, query) {
    selectedIndex = -1;

    if (results.length === 0) {
      searchResults.innerHTML = `
        <div class="search-no-results">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 0.5rem; opacity: 0.5;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <p>No calculators found for "${escapeHtml(query)}"</p>
        </div>
      `;
    } else {
      searchResults.innerHTML = results.map((item, index) => `
        <div class="search-result-item" data-href="${item.href}" data-index="${index}" tabindex="0" role="link">
          <div class="search-result-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="16" y1="14" x2="16" y2="18"></line><path d="M16 10h.01"></path><path d="M12 10h.01"></path><path d="M8 10h.01"></path><path d="M12 14h.01"></path><path d="M8 14h.01"></path><path d="M12 18h.01"></path><path d="M8 18h.01"></path></svg>
          </div>
          <div class="search-result-info">
            <h4>${highlightMatch(item.title, query)}</h4>
            <p>${highlightMatch(item.description, query)}</p>
          </div>
        </div>
      `).join('');

      // Add click handlers
      searchResults.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
          window.location.href = item.getAttribute('data-href');
        });

        item.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            window.location.href = item.getAttribute('data-href');
          }
        });
      });
    }

    searchResults.classList.add('active');
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function updateSelection() {
    const items = searchResults.querySelectorAll('.search-result-item');
    items.forEach((item, index) => {
      if (index === selectedIndex) {
        item.style.background = 'var(--bg-secondary)';
        item.focus();
      } else {
        item.style.background = '';
      }
    });
  }

  // Input event
  searchInput.addEventListener('input', (e) => {
    performSearch(e.target.value);
  });

  // Keyboard navigation
  searchInput.addEventListener('keydown', (e) => {
    const items = searchResults.querySelectorAll('.search-result-item');

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
      updateSelection();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, -1);
      if (selectedIndex === -1) {
        searchInput.focus();
      } else {
        updateSelection();
      }
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault();
      const item = items[selectedIndex];
      if (item) {
        window.location.href = item.getAttribute('data-href');
      }
    } else if (e.key === 'Escape') {
      searchResults.classList.remove('active');
      selectedIndex = -1;
    }
  });

  // Close on click outside
  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.classList.remove('active');
      selectedIndex = -1;
    }
  });

  // Focus handling
  searchInput.addEventListener('focus', () => {
    if (searchInput.value.trim()) {
      performSearch(searchInput.value);
    }
  });

})();
