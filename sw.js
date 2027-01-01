/* 前の版が端末に残した控えを片付けて、自分も消える。
   前の版は画面を控えから先に出す作りなので、これが無いと転送の頁にたどり着けない。 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("droneradar-")) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window", includeUncontrolled: true })) {
    if (new URL(c.url).pathname.startsWith("/droneradar/")) c.navigate(c.url).catch(() => {});
  }
})()));
