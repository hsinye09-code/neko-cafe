// Keeps a copy of the app on the phone so it opens with no signal. The work is done by sw.js.
const local = ['localhost', '127.0.0.1'].includes(location.hostname);
export const status = { ready: false, update: null };
const listeners = new Set();
export const onOffline = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const tell = () => listeners.forEach((fn) => fn());

export async function keepOffline() {
  navigator.storage?.persist?.().catch(() => {}); // asks the phone not to clear your progress
  if (!('serviceWorker' in navigator) || (local && !new URLSearchParams(location.search).has('offline'))) return;
  try {
    const reg = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
    const watch = (worker) => worker?.addEventListener('statechange', () => {
      if (worker.state === 'installed' && navigator.serviceWorker.controller) { status.update = worker; tell(); }
    });
    if (reg.waiting && navigator.serviceWorker.controller) status.update = reg.waiting;
    reg.addEventListener('updatefound', () => watch(reg.installing));
    await navigator.serviceWorker.ready;
    status.ready = true; tell();
  } catch { /* no offline copy this time: the app still works online */ }
}
/** Switch to the newer version that is waiting. */
export function useUpdate() {
  navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
  status.update?.postMessage('use-now');
}
