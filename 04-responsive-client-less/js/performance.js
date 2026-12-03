(function () {
  const startedAt = performance.timeOrigin;
  function show(label, value) {
    let panel = document.getElementById('performance-result');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'performance-result';
      panel.style.cssText = 'position:fixed;right:10px;bottom:10px;z-index:99999;background:rgba(15,23,42,.94);color:#fff;padding:10px 14px;border-radius:8px;font:14px/1.5 Arial,sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.25)';
      document.body.appendChild(panel);
    }
    const row = document.createElement('div');
    row.textContent = label + ': ' + value.toFixed(2) + ' мс';
    panel.appendChild(row);
  }
  document.addEventListener('DOMContentLoaded', function () {
    show('DOMContentLoaded', performance.now());
  }, { once: true });
  window.addEventListener('load', function () {
    show('load', performance.now());
  }, { once: true });
})();