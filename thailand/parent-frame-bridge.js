'use strict';

/**
 * Parent-side bridge for the opaque-origin Thailand iframe.
 * Trust the exact iframe WindowProxy; never trust event.origin for this
 * sandboxed frame. Analytics messages are allowlisted and carry event names
 * only. The parent RetireAnalytics API enforces consent, DNT/GPC and online
 * checks before any network request.
 */
(function (root) {
  const ANALYTICS_EVENTS = new Set([
    'calculator_started',
    'calculation_completed',
    'csv_download',
    'xlsx_download'
  ]);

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
      if (!data || typeof data !== 'object') return;

      if (data.type === 'retireasia:thailand-frame-height') {
        if (typeof data.height !== 'number' || !Number.isFinite(data.height)) return;
        const height = Math.max(1400, Math.min(30000, Math.ceil(data.height)));
        if (target.style.height !== height + 'px') target.style.height = height + 'px';
        return;
      }

      if (data.type === 'retireasia:thailand-analytics') {
        if (typeof data.event !== 'string' || !ANALYTICS_EVENTS.has(data.event)) return;
        try {
          const analytics = host.RetireAnalytics;
          if (analytics && typeof analytics.track === 'function') {
            // Deliberately forward only a fixed event name and fixed country.
            // No iframe-supplied values, inputs or metadata are forwarded.
            analytics.track(data.event, 'th');
          }
        } catch (_) {
          // Analytics must never interfere with calculator functionality.
        }
      }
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
