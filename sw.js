// Generado al compilar. Solo guarda archivos de la app. De los proyectos solo tiene los avisos que la persona encendió.
const PREFIJO = 'optimiza:' + registration.scope + ':', CAJA = PREFIJO + 'a405311dcd77', LISTA = ["./","icono.svg","manifest.webmanifest","assets/index-BgXvbg5v.js","assets/OrbitControls-Bz2CpjSF.js","assets/acomodo-BryMm56W.js","assets/alternativas-BXM6AkSE.js","assets/alternativas-Dc0GUDmG.js","assets/amueblar-BWkqgjEk.js","assets/anos-7p0SzA_a.js","assets/archivos-DWeVlW_i.js","assets/armado-D_O5T8SO.js","assets/browser-DOlvf6Am.js","assets/buscador-B-qv-K8B.js","assets/calidad-CfIlXXf7.js","assets/caminar-B7MOE6Z2.js","assets/casa-CRxNZTyS.js","assets/colocar-CXB1NRid.js","assets/comparar3d-BYcbS2AU.js","assets/compartir-Coqurtft.js","assets/compras-C0YGeZ2F.js","assets/corte-CSRvdWGZ.js","assets/costos-CNENe4O-.js","assets/cotizar-CnutDHBl.js","assets/cuenta-CADQB2MF.js","assets/cuentas-Canz2I9-.js","assets/diseno-BCVyHNge.js","assets/edificio-DzT45kxw.js","assets/editar3d-K-LRLe7D.js","assets/ejemplo-CCM6hI6t.js","assets/empezar-C-iGWVod.js","assets/energia-CfLuxwrl.js","assets/energia-Dcm713WL.js","assets/equipo-DClB6bLk.js","assets/estructura-BEQrEnvC.js","assets/estructura-Vxe5SCD4.js","assets/evidencia-MXssHHkT.js","assets/exterior-1sl3bj4o.js","assets/exterior-CdDpE0LL.js","assets/fotos-DwJIACaN.js","assets/habitar-Ch03KQv6.js","assets/instalaciones-BvcGBIdc.js","assets/instalado-CJs5qKAl.js","assets/juntar-AnYcvhkz.js","assets/laminas-DcCgvBSA.js","assets/lugar-BG7PNFEb.js","assets/malla-FBWiZaE6.js","assets/mapa-vvrambhA.js","assets/maqueta-II0i0MlJ.js","assets/memoria-BSJJ403j.js","assets/memoria-C_cDo4Ak.js","assets/modelo-D4GutEk_.js","assets/muro-smk-KJbb.js","assets/necesidades-C3d27oN0.js","assets/normas-DMipda0W.js","assets/normas-RcMo2t9N.js","assets/notarapida-CfbULJ4o.js","assets/obra-CXAiu_8G.js","assets/operacion-CNyIj9NP.js","assets/planta-CVxY5IX-.js","assets/plantas-BUKtTyCW.js","assets/plantas-DBld5nJG.js","assets/poligonos-PcntcxUR.js","assets/polygon-clipping.umd-DMGoTzeA.js","assets/preparacion-V7Adgv6Z.js","assets/presupuesto-BZ9js5QI.js","assets/programa-BX0qMqyv.js","assets/redes-BkSO2vXo.js","assets/relieve-DKMZlB4B.js","assets/respaldo-Cd9hjOlV.js","assets/segundo-D8MMJSN5.js","assets/situacion-CJUHA_1C.js","assets/situar-C95Za2IE.js","assets/sol-ZR-EGc4D.js","assets/suelo-dA_o0kCe.js","assets/tablero-QsdXfE-H.js","assets/taller-BiKOY7fl.js","assets/terreno-CqeOqAvE.js","assets/terreno-medidas-BgaM2H44.js","assets/three.module-Kb9tIKdK.js","assets/traer-Ujn_E7oA.js","assets/tresde-B3vGoDI0.js","assets/tz-BmUROq1s.js","assets/visita-DEDOlfhx.js","assets/visor-QIMpiqGB.js","assets/volumen-BHITEi2-.js","assets/zonas-D1xInKI2.js","assets/index-BAXk6huI.css","assets/mapa-Bp8PX4d-.css","assets/maplibre-gl-worker-nLUNR9hF.js","assets/nunito-sans-cyrillic-ext-wght-normal-DuKkhAmV.woff2","assets/nunito-sans-cyrillic-wght-normal-Ce4o7RGz.woff2","assets/nunito-sans-extra-wght-normal-DTRyznUF.woff2","assets/nunito-sans-latin-ext-wght-normal-CSAaDM0j.woff2","assets/nunito-sans-latin-wght-normal-B0y5ZCGv.woff2","assets/nunito-sans-vietnamese-wght-normal-a_sW_E2P.woff2","assets/obrero-DuB4ggU-.js"];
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
// F-183: avisos de pedidos. La agenda vive solo en este aparato: aquí no hay llaves ni se llama a ningún servidor.
const abrirAvisos = () =>
  new Promise((si, no) => {
    const r = indexedDB.open('avisos:' + registration.scope, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('x');
    r.onsuccess = () => si(r.result);
    r.onerror = () => no(r.error);
  });
const enAvisos = async (modo, f) => {
  const b = await abrirAvisos();
  try {
    return await new Promise((si, no) => {
      const t = b.transaction('x', modo),
        q = f(t.objectStore('x'));
      t.oncomplete = () => si(q.result);
      t.onerror = t.onabort = () => no(t.error);
    });
  } finally {
    b.close();
  }
};
const leerAvisos = async () => (await enAvisos('readonly', (x) => x.get('agenda'))) || {},
  ponerAvisos = (d) => enAvisos('readwrite', (x) => x.put(d, 'agenda'));
const hoyAvisos = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Mexico_City' }),
  fechaAvisos = (f) => new Date(f + 'T12:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'long' });
/** Lo que toca hoy y todavía no se avisa, en un solo aviso por proyecto y por tipo. */
async function avisar() {
  if (Notification.permission !== 'granted') return 0;
  const d = await leerAvisos(),
    hoy = hoyAvisos();
  let n = 0;
  for (const [p, x] of Object.entries(d))
    for (const que of ['pedir', 'entrega']) {
      const l = x.l.filter((y) => y.que === que && y.desde <= hoy && !x.dichos.includes(y.id));
      if (!l.length) continue;
      const a = l[0],
        varios = l.length > 1,
        tarde = a.vence < hoy;
      await registration.showNotification(
        que === 'pedir'
          ? varios
            ? l.length + ' materiales por pedir'
            : 'Pide ' + a.nombre
          : varios
            ? l.length + ' pedidos por llegar'
            : 'Llega el pedido de ' + a.nombre,
        {
          body: x.nombre + '. ' + (tarde ? 'Era para el ' : varios ? 'El primero, para el ' : 'Para el ') + fechaAvisos(a.vence) + '.',
          tag: que + ':' + p + ':' + a.id,
          icon: new URL('icono.svg', registration.scope).href,
          lang: 'es-MX',
          data: { ruta: 'proyecto/' + p + '/compras' + (que === 'entrega' ? '?ver=pedidos' : '') },
        },
      );
      x.dichos.push(...l.map((y) => y.id));
      await ponerAvisos(d);
      n += l.length;
    }
  return n;
}
const ORDENES = {
  estado: async () => Object.keys(await leerAvisos()),
  // Guarda la agenda de un proyecto. Solo si ya está encendido, o si la persona lo acaba de encender.
  poner: async ({ proyecto, nombre, l, encender }) => {
    const d = await leerAvisos(),
      x = d[proyecto];
    if (!x && !encender) return false;
    // Si aquí no hay permiso, no se dice que quedó encendido.
    if (encender && Notification.permission !== 'granted') return false;
    const ids = new Set(l.map((y) => y.id));
    d[proyecto] = { nombre, l, dichos: ((x && x.dichos) || []).filter((y) => ids.has(y)) };
    await ponerAvisos(d);
    await avisar();
    return true;
  },
  apagar: async ({ proyecto }) => {
    const d = await leerAvisos();
    delete d[proyecto];
    await ponerAvisos(d);
    for (const x of await registration.getNotifications()) if (x.tag.includes(':' + proyecto + ':')) x.close();
    return true;
  },
  olvidar: async () => {
    await ponerAvisos({});
    for (const x of await registration.getNotifications()) x.close();
    return true;
  },
  revisar: avisar,
};
// De una en una: dos pantallas abiertas no avisan dos veces.
let turnoAvisos = Promise.resolve();
const porTurno = (f) => (turnoAvisos = turnoAvisos.then(f, f));
addEventListener('message', (e) => {
  const { avisos, ...d } = e.data || {},
    f = Object.hasOwn(ORDENES, avisos) && ORDENES[avisos];
  if (!f) return;
  e.waitUntil(
    porTurno(() => f(d)).then(
      (r) => e.ports[0] && e.ports[0].postMessage({ r }),
      () => e.ports[0] && e.ports[0].postMessage({ falla: true }),
    ),
  );
});
addEventListener('periodicsync', (e) => {
  if (e.tag === 'avisos') e.waitUntil(porTurno(avisar));
});
addEventListener('notificationclick', (e) => {
  e.notification.close();
  const u = new URL(e.notification.data.ruta, registration.scope).href;
  e.waitUntil(
    clients.matchAll({ type: 'window' }).then(async (l) => {
      const v = l.find((x) => x.url.startsWith(registration.scope));
      // Si la página ya no deja que la lleven, se abre otra.
      if (v && (await v.navigate(u).catch(() => null))) return v.focus();
      return clients.openWindow(u);
    }),
  );
});
