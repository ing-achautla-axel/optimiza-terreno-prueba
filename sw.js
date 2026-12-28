// Generado al compilar. Solo guarda archivos de la app; los datos de proyectos nunca pasan por aquí.
const PREFIJO = 'optimiza:' + registration.scope + ':', CAJA = PREFIJO + 'ca4ac0d145a5', LISTA = ["./","icono.svg","manifest.webmanifest","assets/index-DcSQcYT5.js","assets/OrbitControls-ClvoPiWO.js","assets/alternativas-D8upOgXU.js","assets/browser-DOlvf6Am.js","assets/costos-CbtNVB7a.js","assets/diseno-QV1ZtMTz.js","assets/juntar-CtEaJjLr.js","assets/laminas-DXyLnZ3-.js","assets/lugar-BM8rCiAp.js","assets/malla-BPjaGWaA.js","assets/maqueta-BUhaM6V0.js","assets/muro-PuF9HZl3.js","assets/poligonos-2qRUVoPe.js","assets/polygon-clipping.umd-Cw2RfEiL.js","assets/relieve-BGyuVgtB.js","assets/sol-CIEtBEvg.js","assets/terreno-BhrfMVrw.js","assets/terreno-medidas-BgaM2H44.js","assets/three.module-Dv7u2ize.js","assets/tresde-Bem0AHO6.js","assets/visita-cI1-m3Gl.js","assets/index-DA8K_irq.css","assets/maplibre-gl-worker-nLUNR9hF.js","assets/nunito-sans-cyrillic-ext-wght-normal-DuKkhAmV.woff2","assets/nunito-sans-cyrillic-wght-normal-Ce4o7RGz.woff2","assets/nunito-sans-extra-wght-normal-DTRyznUF.woff2","assets/nunito-sans-latin-ext-wght-normal-CSAaDM0j.woff2","assets/nunito-sans-latin-wght-normal-B0y5ZCGv.woff2","assets/nunito-sans-vietnamese-wght-normal-a_sW_E2P.woff2","assets/terreno-Bp8PX4d-.css"];
const INICIO = new URL('./', registration.scope).href, FIJOS = new Set(LISTA.map((x) => new URL(x, registration.scope).href));
addEventListener('install', (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(LISTA.map((x) => new Request(x, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith(PREFIJO) && x !== CAJA).map((x) => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(registration.scope)) return;
  const inicio = () => caches.match(INICIO, { cacheName: CAJA });
  if (r.mode === 'navigate') e.respondWith(fetch(r).then(async (x) => (x.ok || x.type === 'opaqueredirect' ? x : (await inicio()) || x), async () => (await inicio()) || Response.error()));
  else if (FIJOS.has(r.url)) e.respondWith(caches.match(r, { cacheName: CAJA }).then((x) => x || fetch(r)));
});
