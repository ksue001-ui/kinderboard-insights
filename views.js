'use strict';
// Shared server-side counts; reuse loaded badges when content re-renders.
window.KBViews = (() => {
  const base = 'https://hits.sh/ksue001-ui.github.io/kinderboard-insights/';
  let currentKey = null, generation = 0, currentRequest = null;
  function request(key) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const timer = setTimeout(() => { img.onload = img.onerror = null; reject(new Error('Counter timeout')); }, 15000);
      img.alt = '서버에 저장된 누적 조회수';
      img.className = 'view-count-badge';
      img.referrerPolicy = 'no-referrer';
      img.onload = () => { clearTimeout(timer); resolve(img); };
      img.onerror = () => { clearTimeout(timer); reject(new Error('Counter unavailable')); };
      img.src = base + encodeURIComponent(key) + '.svg?label=' + encodeURIComponent('조회') +
        '&color=245a4a&labelColor=edf0e7&style=flat&request=' + Date.now() + '-' + generation;
    });
  }
  function paint(key, image, failed) {
    document.querySelectorAll('[data-view-count]').forEach(el => {
      if (el.dataset.viewCount !== key) return;
      const number = el.querySelector('[data-view-number]');
      if (number) {
        if (failed) number.textContent = '집계 확인 중';
        else number.replaceChildren(image);
      }
      el.classList.toggle('view-count-unavailable', failed);
    });
  }
  function track(key) {
    if (location.hostname !== 'ksue001-ui.github.io' || !location.pathname.startsWith('/kinderboard-insights/')) return;
    if (currentKey !== key) {
      currentKey = key;
      const token = ++generation;
      const displayKey = key === 'home' ? 'any' : key;
      // One total hit per navigation. Never reconstruct total counts locally.
      const total = request('site-total');
      const result = key === 'home' ? total : request(key);
      if (key !== 'home') total.catch(() => {});
      currentRequest = result.then(image => {
        if (generation === token) paint(displayKey, image, false);
        return { image, failed: false, displayKey };
      }).catch(() => {
        if (generation === token) paint(displayKey, null, true);
        return { image: null, failed: true, displayKey };
      });
    }
    const token = generation;
    currentRequest.then(result => {
      if (generation === token) paint(result.displayKey, result.image, result.failed);
    });
  }
  return { track };
})();
