'use strict';
// Shared page views. No user identifiers, cookies, or credentials are sent.
window.KBViews = (() => {
  const endpoint = 'https://counterapi.com/api/ksue001-ui.github.io-kinderboard-insights/view/';
  let currentKey = null, generation = 0, currentRequest = null;
  const format = new Intl.NumberFormat('ko-KR');
  async function request(key, readOnly = false) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(endpoint + encodeURIComponent(key) + (readOnly ? '?readOnly=true' : ''), {
        mode: 'cors', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', signal: controller.signal
      });
      if (!response.ok) throw new Error('Counter unavailable');
      const result = await response.json();
      if (!Number.isSafeInteger(result.value) || result.value < 0) throw new Error('Invalid counter value');
      return result.value;
    } finally { clearTimeout(timer); }
  }
  function paint(key, value, failed) {
    document.querySelectorAll('[data-view-count]').forEach(el => {
      if (el.dataset.viewCount !== key) return;
      const number = el.querySelector('[data-view-number]');
      if (number) number.textContent = failed ? '집계 확인 중' : format.format(value) + '회';
      el.classList.toggle('view-count-unavailable', failed);
    });
  }
  function track(key) {
    if (location.hostname !== 'ksue001-ui.github.io' || !location.pathname.startsWith('/kinderboard-insights/')) return;
    // Data loading may render the same route twice. Only navigation (or reload) counts.
    if (currentKey !== key) {
      currentKey = key;
      const token = ++generation;
      const displayKey = key === 'home' ? 'any' : key;
      currentRequest = request(key).then(value => key === 'home' ? request('any', true) : value)
        .then(value => {
          if (generation === token) paint(displayKey, value, false);
          return { value, failed: false, displayKey };
        }).catch(() => {
          if (generation === token) paint(displayKey, null, true);
          return { value: null, failed: true, displayKey };
        });
    }
    const token = generation;
    // Repaint after a content refresh without increasing the counter again.
    currentRequest.then(result => {
      if (generation === token) paint(result.displayKey, result.value, result.failed);
    });
  }
  return { track };
})();
