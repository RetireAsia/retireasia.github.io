'use strict';

/**
 * Install the parent-side Thailand iframe resize bridge.
 * The iframe is sandboxed without allow-same-origin, so its origin is opaque.
 * Trust the exact iframe WindowProxy, not event.origin or a wildcard origin.
 */
(function (root) {
  function installThailandFrameHeightBridge(options) {
    const frame = options && options.frame;
    const target = options && options.target;
    const host = options && options.host;
    if (
      !frame ||
      !frame.contentWindow ||
      !target ||
      !target.style ||
      !host ||
      typeof host.addEventListener !== 'function' ||
      typeof host.removeEventListener !== 'function'
    ) {
      throw new TypeError('frame, styled target and event host are required');
    }

    function onMessage(event) {
      if (!event || event.source !== frame.contentWindow) return;
      const data = event.data;
      if (!data || data.type !== 'retireasia:thailand-frame-height') return;
      if (typeof data.height !== 'number' || !Number.isFinite(data.height)) return;
      const height = Math.max(1400, Math.min(10000, Math.ceil(data.height)));
      target.style.height = height + 'px';
    }

    host.addEventListener('message', onMessage);
    return function uninstall() {
      host.removeEventListener('message', onMessage);
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { installThailandFrameHeightBridge };
  } else {
    root.installThailandFrameHeightBridge = installThailandFrameHeightBridge;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
