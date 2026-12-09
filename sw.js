// ติดตั้งเป็นแอปได้ — ไม่เก็บแคช เพื่อให้เห็นข้อมูลล่าสุดทุกครั้ง
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
