// Service worker de Nano Gym Tracker PRO.
// Primero intenta bajar la versión nueva (red); si no hay internet, usa la copia guardada.
// Los datos de entrenamiento NO viven aquí: están en localStorage y no se tocan al actualizar.
const CACHE = "nano-gym-shell-v10";
const SHELL = ["./", "./index.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png",
  "./icons/icon-192-maskable.png", "./icons/icon-512-maskable.png",
  "./img/ejercicios/abductor-cadera.svg", "./img/ejercicios/aductor-cadera.svg", "./img/ejercicios/cruces-polea.svg", "./img/ejercicios/curl-biceps-barra.svg", "./img/ejercicios/curl-femoral.svg", "./img/ejercicios/curl-martillo-sentado.svg", "./img/ejercicios/deltoides-posterior-maquina.svg", "./img/ejercicios/dominadas.svg", "./img/ejercicios/elevacion-rodillas.svg", "./img/ejercicios/elevaciones-laterales.svg", "./img/ejercicios/extension-rodilla.svg", "./img/ejercicios/floor-press.svg", "./img/ejercicios/hip-thrust.svg", "./img/ejercicios/hip-thrust-sentado.svg", "./img/ejercicios/jalon-neutro-cerrado.svg", "./img/ejercicios/jalon-neutro-o-prono.svg", "./img/ejercicios/jalon-prono-abierto.svg", "./img/ejercicios/pajaros-banco-inclinado.svg", "./img/ejercicios/pec-deck.svg", "./img/ejercicios/prensa-45.svg", "./img/ejercicios/press-hombro-maquina.svg", "./img/ejercicios/press-inclinado-mancuernas.svg", "./img/ejercicios/press-inclinado-maquina.svg", "./img/ejercicios/press-pecho-maquina.svg", "./img/ejercicios/remo-banco-inclinado-mancuernas.svg", "./img/ejercicios/remo-chest-supported.svg", "./img/ejercicios/sentadilla-barra.svg", "./img/ejercicios/sentadilla-goblet-pared.svg", "./img/ejercicios/sentadilla-hack.svg", "./img/ejercicios/sentadilla-palanca.svg", "./img/ejercicios/talones-de-pie-palanca.svg", "./img/ejercicios/superserie-extension-curl.svg", "./img/ejercicios/talones-prensa.svg", "./img/ejercicios/talones-sentado.svg", "./img/ejercicios/triceps-barra-recta.svg", "./img/ejercicios/triceps-polea-cuerda.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache: "no-cache" })
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")))
  );
});
