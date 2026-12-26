/* The clock moved to https://ascentacademia.com.au/exam-clock/. This replaces the old offline copy on
 * computers that used the clock here: it clears that copy and removes itself, so they get the redirect. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("ascent-clock-")).map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
});
