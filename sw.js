importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({
  apiKey: "AIzaSyBw2BXQ0bubipE0PnTbHBa128zBV8EJPpc",
  authDomain: "bank-teta.firebaseapp.com",
  projectId: "bank-teta",
  storageBucket: "bank-teta.firebasestorage.app",
  messagingSenderId: "185129169349",
  appId: "1:185129169349:web:192fa3c7ba7fbd09ba5bac"
});
const messaging = firebase.messaging();
function parseGo(raw){
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) { return null; }
}
messaging.onBackgroundMessage(function(payload){
  const n = payload.notification || {};
  const d = payload.data || {};
  const title = n.title || d.title || "Bank Teta Amal";
  const body = n.body || d.body || "";
  self.registration.showNotification(title, {
    body: body,
    icon: "icon-192.png",
    badge: "badge-96.png",
    data: { go: parseGo(d.go) }
  });
});
self.addEventListener("notificationclick", function(e){
  e.notification.close();
  const go = e.notification.data && e.notification.data.go;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(function(list){
    for (const c of list) {
      if ("focus" in c) {
        c.postMessage({ go: go });
        return c.focus();
      }
    }
    if (clients.openWindow) return clients.openWindow("./");
  }));
});
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
