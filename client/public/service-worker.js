const CACHE_NAME = "game-assets-cache-v1";
const urlsToCache = [
  "/game-assets/images/avatar-1.png",
  "/game-assets/images/avatar-2.png",
  "/game-assets/images/avatar-3.png",
  "/game-assets/images/avatar-3.png",
  "/game-assets/images/blue-tile.svg",
  "/game-assets/images/red-tile.svg",
  "/game-assets/images/paper-surface-modal.png",
  "/game-assets/images/green-tile.svg",
  "/game-assets/images/yellow-tile.svg",
  "/game-assets/images/timer-wooden-bg.svg",
  "/game-assets/images/pause-wood.svg",
  "/game-assets/images/sign-post-connect-wallet-wood.png",
  "/game-assets/images/bg.png",
  "/game-assets/images/board.svg",
  "/game-assets/images/ludo-board-1.png",
  "/game-assets/images/ludo-board-woods.png",
  "/game-assets/audio/bg-sound.wav",
  "/game-assets/audio/shaking-dice.mp3",
  "/game-assets/audio/seed_click_sound.wav",
  "/game-assets/images/game-surface.svg",
  "/game-assets/images/dice-bg.png",
  "/game-assets/fonts/Rowdies/Rowdies-Regular.ttf",
];

// Install the service worker and cache resources
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Opened cache");
      return cache.addAll(urlsToCache);
    })
  );
});

// Intercept fetch requests and serve cached resources if available
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

// Cleanup old caches during the activation phase
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log("Deleting old cache:", cacheName);
            return caches.delete(cacheName);
          }
        })
      )
    )
  );
});
