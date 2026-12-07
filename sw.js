/* Missão 100% — funciona sem rede. Versão 28822b3de4 */
const VER = "28822b3de4";
const CORE = "core-" + VER, RUN = "run-v1";
const FILES = ["./", "index.html", "app.js?v=" + VER, "banco.js", "config.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-180.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CORE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("core-") && k !== CORE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const timeout = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r("t"), ms))]);
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin && !/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return;
  // página e banco de perguntas: tenta a rede (para receber matéria nova), senão usa a cópia guardada
  if (req.mode === "navigate" || url.pathname.endsWith("/banco.js") || url.pathname.endsWith("/config.js")) {
    e.respondWith(timeout(fetch(req), 3000).then(res => { const copy = res.clone(); caches.open(CORE).then(c => c.put(req.mode === "navigate" ? "index.html" : url.pathname.split("/").pop(), copy)); return res; })
      .catch(() => caches.match(req.mode === "navigate" ? "index.html" : url.pathname.split("/").pop(), {ignoreSearch: true})));
    return;
  }
  // tudo o resto (código, ícones, letras): primeiro a cópia guardada
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(url.origin === location.origin ? CORE : RUN).then(c => c.put(req, copy)); }
    return res; })));
});
