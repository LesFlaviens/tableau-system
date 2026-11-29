
OK MAIS J4AI PAS MIS EN ENCOR A JOUR LES MANIFESTE JE FAIS QUOI POUR PAS ABIMER LE SYTH7ME
Ne touche pas au manifeste principal manifest.json. Maintenant que tu m'as montré le véritable manifest-staff.json, je constate qu'il est déjà correctement configuré.

Pour éviter d'endommager iCHEF OS, procède de cette manière.

1. Fais une sauvegarde des fichiers actuels
Avant toute mise à jour, conserve une copie des quatre fichiers.

2. Mets à jour uniquement les fichiers Staff
Fichier	Action
manifest.json	🔴 Ne pas modifier
manifest-staff.json	🟢 Conserver la version actuelle
sw-staff.js	🟡 Mettre à jour V335
portail-staff.html	🟡 Mettre à jour V335
installer-staff.html	🟡 Mettre à jour V335
server.js	🔴 Ne pas modifier
rh-core.js	🔴 Ne pas modifier
sw.js principal	🔴 Ne pas modifier
3. Fonctions à préserver absolument
Identification obligatoire par e-mail.
PIN personnel.
Sécurité et sessions.
Activation des collaborateurs.
Synchronisation RH et Planning.
Time Control et pointages.
Notifications Push.
Connexions entre les modules.
4. Tester l'installation
Après la mise à jour, teste sur Chrome, puis sur un véritable téléphone Android, idéalement sur lequel l'application n'a jamais été installée.

Je recommande de conserver ton véritable manifest-staff.json actuel. Il n'est pas nécessaire de modifier ses numéros de version pour que l'installation fonctionne.

Ne remplace donc que les trois fichiers Staff indiqués. La compatibil

'use strict';
/*
 * iCHEF Staff V232 — Correctif PWA et icones.
 * Périmètre strict : /portail-staff.html + manifest / icones Staff.
 * Aucun accès aux API, sessions, PIN, invitations, Socket.IO ou autres modules.
 */
const VERSION = '335';
const CACHE = `ichef-staff-shell-v${VERSION}`;
const ORIGIN = self.location.origin;
const APP = '/portail-staff.html';
const MANIFEST = '/manifest-staff.json';
const ICONS = [
  '/ichef-staff.png',
  '/ichef-staff-192.png',
  '/ichef-staff-512.png',
  '/ichef-staff-maskable-512.png'
];
const ASSETS = [MANIFEST, ...ICONS];

// Pas de copie HTML persistante : les écrans de connexion / activation
// doivent provenir de la version courante du serveur et jamais d'un vieux cache.
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(ASSETS.map(async path => {
      try {
        const url = new URL(path, ORIGIN);
        const response = await fetch(url.href, {
          cache: 'reload',
          credentials: 'same-origin'
        });
        if (response.ok) await cache.put(url.href, response.clone());
      } catch (error) {
        console.warn('[iCHEF Staff PWA] Précache indisponible :', path);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('ichef-staff-shell-v') && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== ORIGIN) return;
  // Ne JAMAIS intercepter les endpoints d'authentification ou les autres apps.
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/socket.io/')) return;

  if (request.mode === 'navigate' && url.pathname === APP) {
    event.respondWith((async () => {
      try {
        // Conserve les paramètres et fragments coté navigateur ; aucune
        // navigation d'activation ne doit être remplacée par une ancienne page.
        return await fetch(request, { cache: 'no-store' });
      } catch (_) {
        return new Response(
          '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>iCHEF Staff</title><body style="font:16px sans-serif;background:#090d10;color:white;padding:35px"><h1>iCHEF Staff</h1><p>Connexion au serveur nécessaire. Vérifiez votre réseau puis réessayez.</p></body></html>',
          { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
        );
      }
    })());
    return;
  }

  if (!ASSETS.includes(url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = new URL(url.pathname, ORIGIN).href;
    try {
      // Toujours consulter le réseau en premier, même pour ?v=226.
      // Évite de conserver indéfiniment les anciens logos et le manifest.
      const response = await fetch(request, { cache: 'no-store' });
      if (response.ok) await cache.put(key, response.clone());
      return response;
    } catch (_) {
      return (await cache.match(key)) || new Response(
        'Ressource iCHEF Staff indisponible hors ligne.',
        { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } }
      );
    }
  })());
});


// iCHEF Collaborateur V308 — notifications système privées; aucun secret dans le cache.
self.addEventListener('push',event=>{
  let data={};try{data=event.data?event.data.json():{};}catch(_){data={};}
  const title='iCHEF Collaborateur';
  const body=typeof data.body==='string'&&data.body.length<180?data.body:'Vous avez une nouvelle notification.';
  event.waitUntil(self.registration.showNotification(title,{
    body,icon:'/ichef-staff-192.png',badge:'/ichef-staff-192.png',
    tag:typeof data.tag==='string'?data.tag:'ichef-notification',
    data:{url:'/portail-staff.html'},renotify:false
  }));
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const all=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const found=all.find(c=>{try{return new URL(c.url).origin===self.location.origin&&new URL(c.url).pathname==='/portail-staff.html';}catch(_){return false;}});
    if(found){await found.focus();return;}
    await self.clients.openWindow('/portail-staff.html');
  })());
});




