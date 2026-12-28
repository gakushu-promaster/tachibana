/* 通知（OneSignal）の受け取り。この1行は消さないでください */
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');
/* 学習ProMaster 橘用のService Worker。
   ・ページやデータは保存しない（常にネットワークから取得）。
   ・通知（showNotification）と、通知を押したときにアプリを開く処理だけを担当する。 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    try { const keys = await caches.keys(); await Promise.all(keys.map(k => caches.delete(k))); } catch (_) {}
    await self.clients.claim();
  })());
});
self.addEventListener('notificationclick', (e) => {
  const d = e.notification.data || {};
  if (d.__isOneSignalNotification || d.notificationId) return; // OneSignalの通知は、OneSignalが開く
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if ('focus' in c) return c.focus(); }
    if (self.clients.openWindow) return self.clients.openWindow('./');
  })());
});
