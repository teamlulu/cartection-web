/* Service worker de Cartection : hors ligne en lecture seule. */
const VERSION = "v1";
const PAGES = `cartection-pages-${VERSION}`;
const STATIC = `cartection-static-${VERSION}`;
const IMAGES = `cartection-images-${VERSION}`;
const OFFLINE_URL = "/hors-ligne";
const NE_PAS_MEMORISER = ["/connexion", "/compte"];
const MAX_IMAGES = 400;
const DELAI_RESEAU_MS = 6000;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(STATIC);
      const reponse = await fetch(OFFLINE_URL, { cache: "reload" });
      await cache.put(OFFLINE_URL, reponse.clone());
      // On garde aussi les fichiers CSS/JS dont la page hors ligne a besoin.
      const html = await reponse.text();
      const fichiers = [...new Set(html.match(/\/_next\/static\/[^"'\\\s)]+\.(?:css|js)/g) ?? [])];
      await Promise.allSettled(fichiers.map((f) => cache.add(f)));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const noms = await caches.keys();
      await Promise.all(
        noms
          .filter((n) => n.startsWith("cartection-") && ![PAGES, STATIC, IMAGES].includes(n))
          .map((n) => caches.delete(n))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin && url.pathname.startsWith("/_next/static/")) {
    event.respondWith(memoireDabord(req, STATIC));
  } else if (url.hostname === "assets.tcgdex.net" && req.destination === "image") {
    event.respondWith(image(req));
  } else if (url.origin === self.location.origin && url.pathname === "/_next/image") {
    event.respondWith(imageOptimisee(req));
  } else if (req.mode === "navigate" && url.origin === self.location.origin) {
    event.respondWith(page(req, url));
  }
});

async function memoireDabord(req, nomCache) {
  const cache = await caches.open(nomCache);
  const trouve = await cache.match(req);
  if (trouve) return trouve;
  const reponse = await fetch(req);
  if (reponse.ok) cache.put(req, reponse.clone());
  return reponse;
}

async function image(req) {
  const cache = await caches.open(IMAGES);
  const trouve = await cache.match(req.url);
  if (trouve) return trouve;

  let reponse;
  try {
    // En mode « cors », la réponse est lisible et pèse son vrai poids dans le stockage.
    reponse = await fetch(req.url, { mode: "cors" });
  } catch {
    reponse = await fetch(req);
  }
  if (reponse.ok || reponse.type === "opaque") {
    await cache.put(req.url, reponse.clone());
    limiter(cache);
  }
  return reponse;
}

async function imageOptimisee(req) {
  const cache = await caches.open(IMAGES);
  const trouve = await cache.match(req.url);
  if (trouve) return trouve;
  const reponse = await fetch(req);
  if (reponse.ok) {
    await cache.put(req.url, reponse.clone());
    limiter(cache);
  }
  return reponse;
}

async function limiter(cache) {
  const cles = await cache.keys();
  const trop = cles.length - MAX_IMAGES;
  for (let i = 0; i < trop; i++) await cache.delete(cles[i]);
}

function avecDelai(promesse, ms) {
  return Promise.race([promesse, new Promise((_, rejeter) => setTimeout(() => rejeter(new Error("délai")), ms))]);
}

function horodater(reponse) {
  const entetes = new Headers(reponse.headers);
  entetes.set("sw-cached-at", new Date().toISOString());
  return new Response(reponse.body, { status: reponse.status, statusText: reponse.statusText, headers: entetes });
}

async function page(req, url) {
  const memorisable = !NE_PAS_MEMORISER.some((p) => url.pathname.startsWith(p));
  const cache = await caches.open(PAGES);
  const copie = memorisable ? await cache.match(req.url) : undefined;

  try {
    const reseau = fetch(req);
    const reponse = await (copie ? avecDelai(reseau, DELAI_RESEAU_MS) : reseau);
    if (copie && reponse.status >= 500) return copie;
    if (memorisable && reponse.ok && !reponse.redirected) {
      await cache.put(req.url, horodater(reponse.clone()));
    }
    return reponse;
  } catch {
    if (copie) return copie;
    // Lancement de l'appli sans réseau : on ouvre la collection si elle est en mémoire.
    if (url.pathname === "/") {
      const collection = await cache.match(new URL("/collection", self.location.origin).href);
      if (collection) return Response.redirect("/collection", 302);
    }
    return (await caches.match(OFFLINE_URL)) ?? Response.error();
  }
}
