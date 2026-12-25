const CAJA = 'omnirp-97c3c21597ab';
const ARCHIVOS = ["./","assets/index-Bel635BX.js","assets/local-CKoFwP-G.js","assets/node.browser-CTsIf17R.js","assets/node.browser-D0jvFY1M.js","assets/node.browser-xeDuzJSh.js","assets/sdk-wQYRvC5F.js","assets/chakra-petch-latin-600-normal-DQKfcdKo.woff","assets/chakra-petch-latin-600-normal-DVQm9bgb.woff2","assets/chakra-petch-latin-700-normal-CnDBPjkL.woff2","assets/chakra-petch-latin-700-normal-D1s_c2du.woff","assets/index-BLmYiZ_M.css","assets/inter-latin-400-italic-BmFrN47l.woff","assets/inter-latin-400-italic-D1l0FflY.woff2","assets/inter-latin-400-normal-C38fXH4l.woff2","assets/inter-latin-400-normal-CyCys3Eg.woff","assets/inter-latin-500-normal-BL9OpVg8.woff","assets/inter-latin-500-normal-Cerq10X2.woff2","assets/inter-latin-600-normal-CiBQ2DWP.woff","assets/inter-latin-600-normal-LgqL8muc.woff2","assets/inter-latin-700-normal-BLAVimhd.woff","assets/inter-latin-700-normal-Yt3aPRUw.woff2","assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","assets/jetbrains-mono-latin-700-normal-BYuf6tUa.woff2","assets/jetbrains-mono-latin-700-normal-D3wTyLJW.woff","app.webmanifest","icono.svg","icono-192.png","icono-512.png","icono-mascara.png"];
addEventListener('install', (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(ARCHIVOS.map((a) => new Request(a, { cache: 'reload' }))))));
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((n) => n.startsWith('omnirp-') && n !== CAJA).map((n) => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // la IA, GitHub y Spotify van directos a la red
  const pagina = e.request.mode === 'navigate';
  e.respondWith(caches.open(CAJA).then((c) => c.match(pagina ? './' : e.request, { ignoreSearch: true })).then((r) => r ?? fetch(e.request)));
});
