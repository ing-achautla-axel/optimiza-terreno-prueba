// Generado al compilar. Solo guarda archivos de la app; los datos de proyectos nunca pasan por aquí.
const PREFIJO = 'optimiza:' + registration.scope + ':', CAJA = PREFIJO + '8ad0781fab05', LISTA = ["./","icono.svg","manifest.webmanifest","assets/index-Dv4QRfPl.js","assets/lugar-B9eMpxtN.js","assets/malla-BvA5Nfkx.js","assets/maqueta-C_jN4euT.js","assets/poligonos-BvAymWat.js","assets/relieve-DHQ0KZHQ.js","assets/terreno-CDO4x00L.js","assets/terreno-medidas-BgaM2H44.js","assets/three.module-Uo4P-Vx4.js","assets/visita-CwMP1TZ8.js","assets/index-097iff5r.css","assets/maplibre-gl-worker-nLUNR9hF.js","assets/nunito-sans-cyrillic-ext-wght-normal-DuKkhAmV.woff2","assets/nunito-sans-cyrillic-wght-normal-Ce4o7RGz.woff2","assets/nunito-sans-extra-wght-normal-DTRyznUF.woff2","assets/nunito-sans-latin-ext-wght-normal-CSAaDM0j.woff2","assets/nunito-sans-latin-wght-normal-B0y5ZCGv.woff2","assets/nunito-sans-vietnamese-wght-normal-a_sW_E2P.woff2","assets/terreno-Bp8PX4d-.css"];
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
