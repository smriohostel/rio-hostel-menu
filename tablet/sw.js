const CACHE = "rio-menu-57ccb7d9fa";
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "../menu-OdibeeSans-Regular.ttf", "../menu-rio-wordmark.png", "../menu-acai-d.jpg", "../menu-acai-r.jpg", "../menu-amigo.jpg", "../menu-arabic-bowl.jpg", "../menu-baguette.jpg", "../menu-banana-carrot.jpg", "../menu-banoffee-pie.jpg", "../menu-be-classy.jpg", "../menu-beast.jpg", "../menu-ben-a-nuestras-almas.jpg", "../menu-blt.jpg", "../menu-brownie.jpg", "../menu-bruschetta.jpg", "../menu-burrata.jpg", "../menu-cacao-monster.jpg", "../menu-caprese.jpg", "../menu-chavela.jpg", "../menu-cheese-cake.jpg", "../menu-chocolate-bread.jpg", "../menu-chocolate-mousse.jpg", "../menu-choripan.jpg", "../menu-chow-mein.jpg", "../menu-cinnamon-roll.jpg", "../menu-cleanse.jpg", "../menu-coffee-cupcakes.jpg", "../menu-cookie-pizza.jpg", "../menu-detox.jpg", "../menu-el-cebollero.jpg", "../menu-el-clasico.jpg", "../menu-el-costeno.jpg", "../menu-el-delicioso.jpg", "../menu-el-ingles.jpg", "../menu-el-rio-2.jpg", "../menu-el-rio-all-stars.jpg", "../menu-el-vegano.jpg", "../menu-el-yogui.jpg", "../menu-empanada.jpg", "../menu-energy.jpg", "../menu-espresso-martini.jpg", "../menu-focaccia.jpg", "../menu-full-power.jpg", "../menu-garlic-bread.jpg", "../menu-garlic-mushrooms.jpg", "../menu-guinness-cake.jpg", "../menu-hippie-joy.jpg", "../menu-humus-nachos.jpg", "../menu-ice-matcha.jpg", "../menu-la-delicada.jpg", "../menu-la-nona.jpg", "../menu-la-polla-grande.jpg", "../menu-la-princesa.jpg", "../menu-la-santurrona.jpg", "../menu-la-vegetariana.jpg", "../menu-mar-y-tierra.jpg", "../menu-matcha-coconut.jpg", "../menu-matcha-latte.jpg", "../menu-matcha-mango.jpg", "../menu-mexican-bowl.jpg", "../menu-millionaire-ice-cream.jpg", "../menu-mini-falafel.jpg", "../menu-moises.jpg", "../menu-mon-dieu.jpg", "../menu-nachos.jpg", "../menu-namaste-d.jpg", "../menu-namaste-r.jpg", "../menu-no-jodaaa.jpg", "../menu-papi-que.jpg", "../menu-pit-master.jpg", "../menu-refresh.jpg", "../menu-refuel.jpg", "../menu-sakamoto.jpg", "../menu-salmon.jpg", "../menu-senor-ben.jpg", "../menu-senor-guido.jpg", "../menu-shake-banana.jpg", "../menu-shake-chocolate.jpg", "../menu-shake-coffee.jpg", "../menu-shake-strawberry.jpg", "../menu-shakshuka.jpg", "../menu-shrimp-pasta.jpg", "../menu-siddhartha.jpg", "../menu-smoothie-bowl.jpg", "../menu-suero-pa-ese-bollo.jpg", "../menu-tacos-carnitas.jpg", "../menu-tacos-el-rio.jpg", "../menu-the-nudists.jpg", "../menu-tio-sam.jpg", "../menu-tiramisu.jpg", "../menu-wok.jpg", "../menu-zucchini-lemon.jpg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const isPage = e.request.mode === "navigate";
  if (isPage) {
    // La página: primero internet (para ver cambios), si falla usa la guardada
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put("index.html", copy)); return r;
    }).catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  })));
});
