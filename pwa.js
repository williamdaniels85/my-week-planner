'use strict';
(() => {
  const status = document.getElementById('offlineStatus');
  const info = document.getElementById('updateInfo');
  const check = document.getElementById('checkUpdate');
  const apply = document.getElementById('applyUpdate');
  let registration, reloading = false, ready = false, version = '';
  const show = () => {
    status.classList.toggle('ready', ready);
    status.textContent = ready ? 'Offline ready' + (navigator.onLine ? '' : ' | Offline') : (navigator.onLine ? 'Offline setup incomplete' : 'Offline setup needed');
  };
  async function verify() {
    if (!navigator.serviceWorker.controller) { ready = false; show(); return; }
    try {
      const result = await new Promise((resolve, reject) => {
        const channel = new MessageChannel();
        const timer = setTimeout(() => { channel.port1.close(); reject(new Error('No response')); }, 5000);
        channel.port1.onmessage = e => { clearTimeout(timer); channel.port1.close(); resolve(e.data); };
        navigator.serviceWorker.controller.postMessage({type:'CHECK_OFFLINE'}, [channel.port2]);
      });
      ready = !!result.ready; version = result.version || '';
    } catch (_) { ready = false; }
    show();
    if (!ready && navigator.onLine) info.textContent = 'Offline files are not ready. Reopen the app while connected and check again.';
  }
  function waiting() {
    apply.hidden = !registration?.waiting;
    if (registration?.waiting) info.textContent = 'An update is ready. Save a backup first if desired, then install it.';
  }
  if (!window.isSecureContext || !('serviceWorker' in navigator) || location.protocol === 'file:') {
    status.textContent = 'Offline setup requires hosted HTTPS';
    info.textContent = 'Open the hosted HTTPS address (or localhost during testing). Opening the HTML file directly is not an installed PWA.';
    check.disabled = true; return;
  }
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (reloading) location.reload(); else verify(); });
  window.addEventListener('online', verify);
  window.addEventListener('offline', show);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) verify(); });
  navigator.serviceWorker.register('./sw.js', {scope:'./', updateViaCache:'none'}).then(async reg => {
    registration = reg; waiting();
    reg.addEventListener('updatefound', () => {
      const installing = reg.installing;
      installing?.addEventListener('statechange', () => { if (installing.state === 'installed') waiting(); if (installing.state === 'redundant' && !reg.active) { status.textContent = 'Offline setup failed'; info.textContent = 'Reconnect, reload, and try again.'; } });
    });
    await navigator.serviceWorker.ready; await verify(); waiting();
  }).catch(() => { status.textContent = 'Offline setup failed'; info.textContent = 'Connect to the internet, open the HTTPS address again, and reload. Check that all app files were uploaded.'; });
  check.onclick = async () => {
    if (!navigator.onLine || !registration) { info.textContent = 'Connect to the internet and finish offline setup before checking for updates.'; return; }
    check.disabled = true;
    try { await registration.update(); await verify(); if (!registration.waiting && !registration.installing) info.textContent = ready ? 'Current version: ' + version + '. No update available.' : 'Offline setup is incomplete.'; waiting(); }
    catch (_) { info.textContent = 'Could not check for updates. Try again while connected.'; }
    finally { check.disabled = false; }
  };
  apply.onclick = () => {
    if (!registration?.waiting) return;
    if (!confirm('Install the app update and reload? Your saved planner data will stay on this device.')) return;
    reloading = true; registration.waiting.postMessage({type:'SKIP_WAITING'});
  };
})();
