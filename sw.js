// Generado al compilar. Solo guarda archivos de la app; los datos de proyectos nunca pasan por aquí.
const PREFIJO = 'optimiza:' + registration.scope + ':', CAJA = PREFIJO + 'da3d2c7bcce9', LISTA = ["./","icono.svg","manifest.webmanifest","assets/index-BFVctVlD.js","assets/OrbitControls-ClvoPiWO.js","assets/diseno-ZSZhkEdI.js","assets/lugar-Dxrr9bQU.js","assets/malla-DZgyJfMi.js","assets/maqueta-BUhaM6V0.js","assets/poligonos-BeZjscyw.js","assets/polygon-clipping.umd-DsLR6N4v.js","assets/relieve-D8ctsITL.js","assets/terreno-BaTl5dBh.js","assets/terreno-medidas-BgaM2H44.js","assets/three.module-Dv7u2ize.js","assets/visita-Di4dKSoA.js","assets/index-BXH68Ptc.css","assets/maplibre-gl-worker-nLUNR9hF.js","assets/nunito-sans-cyrillic-ext-wght-normal-DuKkhAmV.woff2","assets/nunito-sans-cyrillic-wght-normal-Ce4o7RGz.woff2","assets/nunito-sans-extra-wght-normal-DTRyznUF.woff2","assets/nunito-sans-latin-ext-wght-normal-CSAaDM0j.woff2","assets/nunito-sans-latin-wght-normal-B0y5ZCGv.woff2","assets/nunito-sans-vietnamese-wght-normal-a_sW_E2P.woff2","assets/terreno-Bp8PX4d-.css"];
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
