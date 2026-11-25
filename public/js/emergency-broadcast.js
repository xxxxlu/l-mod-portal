/**
 * L-MOD Vault - site-wide emergency broadcast banner.
 *
 * Reads /api/v1/radar/overview; when emergency_broadcast.enabled is true it slides a banner in at the top
 * of the page. A player can dismiss it for the rest of the browser session (keyed by updated_at, so a new
 * broadcast shows again). The broadcast itself is set by the site owner outside this repository.
 * Loaded by index.html and radar.html. On GitHub Pages there are no Functions, so the fetch fails quietly.
 */
(function (window) {
  'use strict';

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function initEmergencyBroadcastCheck() {
    fetch('/api/v1/radar/overview')
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (json && json.data && json.data.emergency_broadcast && json.data.emergency_broadcast.enabled) {
          renderEmergencyBanner(json.data.emergency_broadcast);
        }
      })
      .catch(function () {});
  }

  function renderEmergencyBanner(broadcast) {
    if (document.getElementById('lmod-emergency-banner')) return;
    const dismissKey = 'lmod_emergency_dismissed_' + broadcast.updated_at;
    try {
      if (sessionStorage.getItem(dismissKey)) return;
    } catch (e) {}

    const banner = document.createElement('div');
    banner.id = 'lmod-emergency-banner';
    const isRed = broadcast.level === 'red';

    banner.className = 'fixed top-0 left-0 right-0 z-[100] transform -translate-y-full transition-transform duration-500 ease-out font-sans';
    banner.innerHTML = `
      <div class="${isRed ? 'bg-gradient-to-r from-red-950 via-rose-900 to-red-950 border-rose-500/50 text-rose-100' : 'bg-gradient-to-r from-amber-950 via-yellow-900 to-amber-950 border-amber-500/50 text-amber-100'} backdrop-blur-xl border-b px-4 py-2.5 shadow-2xl">
        <div class="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm">
          <div class="flex items-center space-x-2.5 min-w-0">
            <span class="w-6 h-6 rounded-full ${isRed ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'} flex items-center justify-center shrink-0 animate-pulse text-xs font-bold">
              ${isRed ? '🚨' : '⚠️'}
            </span>
            <div class="truncate">
              <span class="font-extrabold ${isRed ? 'text-white' : 'text-amber-200'}">【${esc(broadcast.title || '站长紧急熔断广播')}】</span>
              <span class="opacity-95 font-medium">${esc(broadcast.message)}</span>
            </div>
          </div>
          <button id="lmod-dismiss-emergency" class="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition" title="关闭广播">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
      </div>
    `;

    document.body.prepend(banner);

    requestAnimationFrame(function () {
      banner.classList.remove('-translate-y-full');
      banner.classList.add('translate-y-0');
    });

    document.getElementById('lmod-dismiss-emergency').addEventListener('click', function () {
      banner.classList.remove('translate-y-0');
      banner.classList.add('-translate-y-full');
      try { sessionStorage.setItem(dismissKey, '1'); } catch (e) {}
      setTimeout(function () { banner.remove(); }, 500);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEmergencyBroadcastCheck);
  } else {
    initEmergencyBroadcastCheck();
  }
})(window);
