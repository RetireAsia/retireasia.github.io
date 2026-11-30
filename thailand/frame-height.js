'use strict';
(() => {
  const send = () => {
    const height = Math.ceil(Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0));
    parent.postMessage({ type: 'retireasia:thailand-frame-height', height }, '*');
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', send, { once: true }); else send();
  if ('ResizeObserver' in window) new ResizeObserver(send).observe(document.documentElement);
  window.addEventListener('load', send, { once: true });
  window.addEventListener('resize', send);
})();
