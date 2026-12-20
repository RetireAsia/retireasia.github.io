'use strict';
(() => {
  if (parent === window) return;
  const content = document.querySelector('main.wrap');
  if (!content) return;
  // Measure actual content, never the iframe viewport (which feeds back when resized).
  document.documentElement.style.overflowY = 'hidden';
  let pending = false, last = 0;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const height = Math.ceil(Math.max(content.getBoundingClientRect().height, content.scrollHeight)) + 4;
      if (height <= 4 || Math.abs(height - last) <= 2) return;
      last = height;
      parent.postMessage({ type: 'retireasia:thailand-frame-height', height }, '*');
    });
  }
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(content);
  window.addEventListener('load', schedule, { once: true });
  window.addEventListener('resize', schedule);
  schedule();
})();
