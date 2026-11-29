







<!DOCTYPE html>
<html lang="fr">
<head>
<!-- iCHEF RH V296 : fichiers uniques, rechargement des ressources versionnées ; authentification et scripts RH conservés. -->
<!-- iCHEF RH V265 · Contrôle des dépendances statiques uniquement ; aucun changement des PIN, API ou permissions. -->
<script id="ichef-rh-dependency-diagnostic-v266">
(()=>{
 'use strict';
 const failures=new Set();
 const required=['rh.css','rh-core.js','rh-modules.js'];
 window.addEventListener('error',e=>{
   const el=e.target;
   if(!(el instanceof HTMLScriptElement||el instanceof HTMLLinkElement)) return;
   const raw=el.src||el.href||'';
   if(required.some(p=>{try{return new URL(raw,location.href).pathname.endsWith('/'+p);}catch(_){return false;}}))failures.add(raw);
 },true);
 window.addEventListener('load',()=>{
   const essentials=[['API',typeof API!=='undefined'],['verifyPinWithServer',typeof verifyPinWithServer==='function'],['getRhSettings',typeof getRhSettings==='function'],['hydrateRhSettingsForm',typeof hydrateRhSettingsForm==='function']];
   const missing=essentials.filter(([n,ok])=>!ok).map(([n])=>n);
   const styleCheck=!!document.querySelector('.gateway-panel')&&getComputedStyle(document.documentElement).getPropertyValue('--ichef-rh-v266-css-loaded').trim()==='1';
   if(!failures.size&&!missing.length&&styleCheck)return;
   const panel=document.createElement('div');panel.setAttribute('role','alert');panel.id='ichef-rh-v266-assets-error';
   panel.style.cssText='position:fixed;z-index:2147483646;bottom:12px;left:12px;right:12px;max-width:800px;margin:auto;padding:16px;border:2px solid #e2b04a;border-radius:14px;background:#14202b;color:#fff;font:600 14px/1.5 system-ui,sans-serif;box-shadow:0 14px 50px #0009;';
   const h=document.createElement('strong');h.textContent='iCHEF RH : fichiers manquants ou non chargés';h.style.cssText='display:block;color:#fbd28d;font-size:17px;margin-bottom:8px;';panel.appendChild(h);
   const p=document.createElement('p');p.style.margin='0';p.textContent='Déployer ensemble rh.html, rh.css, rh-core.js et rh-modules.js à la racine de GitHub. Aucune connexion par PIN ne sera contournée.';panel.appendChild(p);
   if(failures.size){const e=document.createElement('p');e.textContent='Ressources en échec : '+[...failures].join(', ');panel.appendChild(e);}
   if(missing.length){const e=document.createElement('p');e.textContent='Fonctions indisponibles : '+missing.join(', ');panel.appendChild(e);}
   if(!styleCheck){const e=document.createElement('p');e.textContent='Feuille de style RH absente : vérifier rh.css (HTTP 200, text/css).';panel.appendChild(e);}
   document.body.appendChild(panel);
 },{once:true});
})();
</script>

<script id="ichef-rh-cache-scope-preserve">
;
/* RH V264 - preserved script #0 */

// V257 : aucun nettoyage global des caches iCHEF.
// Chaque service worker gère ses propres versions, sans toucher aux autres modules.


</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<meta http-equiv="Cache-Control" content="no-store, no-cache, must-revalidate, max-age=0">
<meta http-equiv="Pragma" content="no-cache">
<meta http-equiv="Expires" content="0">
<title>iCHEF RH · Legal Command Center · France / Suisse</title>
<meta name="ichef-build" content="RH-V330-NAV-BLEU-PLANNING">
<script>
;
/* RH V264 - preserved script #1 */
window.ICHEF_PLANNING_PREMIUM_ONLY=true;

</script>
<!-- RH V260 : les polices non critiques ne bloquent plus le premier affichage. -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;800;900&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<noscript><link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;800;900&display=swap" rel="stylesheet"></noscript>
<!-- Socket.IO est chargé juste avant rh-core, après le HTML : aucun blocage du premier écran. -->
<script>
;
/* RH V264 - preserved script #2 */
        // 🛡️ SÉCURITÉ ET IDENTIFICATION
        const ICHEF_LOCAL_PREVIEW = window.location.protocol === "file:";
        if (!ICHEF_LOCAL_PREVIEW && window.location.hostname !== "os.ichef.ch" && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
            document.documentElement.innerHTML = "<h1 style='color:red; text-align:center; margin-top:20%; font-family:sans-serif;'>VIOLATION DE LICENCE iCHEF OS</h1>";
            throw new Error("Exécution non autorisée.");
        }
        document.addEventListener('contextmenu', event => event.preventDefault());
        document.onkeydown = function(e) {
            if(e.keyCode == 123) return false;
            if(e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false;
            if(e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false;
            if(e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false;
        }
        const urlParams = new URLSearchParams(window.location.search);
        let tenantID = urlParams.get('tenantID') || localStorage.getItem('ichef_tenant_id');
        if(!tenantID) window.location.href = 'connexionpartenaire.html';
        const SERVER_URL = (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") ? "http://localhost:10000" : "https://tableau-system.onrender.com";

</script>
<!-- RH V263: styles RH complets embarqués, aucun fichier CSS RH externe nécessaire. -->
<!-- iCHEF RH V255 | CSS de secours embarque : evite ecran sans mise en forme si rh.css est absent/erreur cache. -->
<style id="ichef-rh-v266-minimum-gateway">
html{background:#080a0d}body{margin:0;background:#080a0d;color:#f2f3f4;font:500 15px/1.5 Inter,system-ui,Arial,sans-serif}button{font:inherit;cursor:pointer}
#landing-portal.official-gateway{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(140deg,#050608,#101923);text-align:center}
.official-gateway .gateway-panel{position:relative;width:min(600px,94%);margin:auto;padding:24px 24px 38px;display:flex;flex-direction:column;align-items:center;gap:14px}
.gateway-brand{font-size:52px;letter-spacing:.16em;font-weight:900}.gateway-os{font-size:12px;letter-spacing:.4em}.gateway-title{font-weight:850;font-size:17px;letter-spacing:.08em}.gateway-subtitle{font-size:12px;letter-spacing:.1em}
.gateway-keypad{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;width:min(440px,100%)}.gateway-key{min-height:55px;background:#17202a;border:1px solid #53606a;border-radius:13px;color:#fff;font-size:22px;font-weight:800}.gateway-key:focus-visible{outline:3px solid #e1b14a}
.gateway-pin-dots{display:flex;gap:12px;justify-content:center;margin:10px auto}.gateway-pin-dot{width:14px;height:14px;border-radius:50%;border:2px solid #c5c8cf}.gateway-submit,.gateway-validate{min-height:52px;border-radius:12px;background:#d6a739;border:0;color:#111;font-weight:900}
</style>
<link rel="stylesheet" href="./rh.css?v=331" id="ichef-rh-css-v266">

<meta id="ichef-rh-v252-thirteenth-style" data-rh-v264-style-externalized="true">
<!-- =========================================================
         iCHEF RH — RESPONSIVE UNIVERSEL
         Fiche employé + modales + interfaces
         ========================================================= -->

<meta id="ichef-rh-v226-dashboard-target-style" data-rh-v264-style-externalized="true">


<meta id="ichef-rh-v227-dashboard-bugfix-style" data-rh-v264-style-externalized="true">


<meta id="ichef-rh-v240-critical-shell-css" data-rh-v264-style-externalized="true">


<meta id="ichef-rh-v241-contact-style" data-rh-v264-style-externalized="true">


<meta id="ichef-rh-v242-active-menu-fix" data-rh-v264-style-externalized="true">


<meta id="ichef-rh-v243-online-badge-fix" data-rh-v264-style-externalized="true">

<!-- iCHEF RH — CORRECTIF VISUEL CIBLÉ DU MENU LATÉRAL (aucune modification JS/API) -->
<meta id="ichef-rh-sidebar-contrast-fix-v253" data-rh-v264-style-externalized="true">
<!-- RH V286 : code provisoire individuel généré en sécurité. -->
<style id="ichef-rh-v286-pin-style">
  .rh-v203-pin-row { flex-wrap:wrap; gap:7px; }
  #rh-v286-generate-pin { min-height:42px;white-space:nowrap; }
  #rh-v286-generate-pin[hidden] { display:none!important; }
  #staff-pin[readonly] { background:#f5f7f8;cursor:default; }
  @media (max-width:620px) {
    .rh-v203-pin-row { display:flex;flex-wrap:wrap; }
    .rh-v203-pin-row #staff-pin { flex:1 1 100%; }
    .rh-v203-pin-row .btn-outline { flex:1 1 140px;min-width:0; }
  }
</style>

<!-- iCHEF RH V288 : suppression visuelle du panneau redondant « PLANNING OFFICIEL · SOURCE UNIQUE ».
     Le planning RH Premium, l'annuaire par secteur et toutes les fonctions RH restent intacts. -->
<style id="ichef-rh-v288-hide-duplicate-planning-note">
#hr-interface > .rh-v259-entry,
#rh-v226-primary > .rh-v259-entry,
#rh-v236-individual-shell #rh-v236-content > .rh-v259-entry {
  display: none !important;
}
</style>
<!-- V290 : uniquement la lisibilite de l'annuaire. Aucun changement donnees, PIN, droits ni API. -->
<style id="ichef-rh-v290-annuaire-visible-style">
/* Un seul defilement : la page RH. Evite que la seconde liste soit cachee
   en bas par une barre flottante, ou piegee dans une zone a 56vh. */
#rh-v287-directory .v287-groups {
  display:grid!important;
  height:auto!important;
  max-height:none!important;
  overflow:visible!important;
  overscroll-behavior:auto!important;
  scrollbar-width:auto!important;
  padding:4px 2px 12px!important;
  gap:14px!important;
}
#hr-interface > #rh-v287-directory {
  height:auto!important;
  min-height:0!important;
  overflow:visible!important;
  padding-bottom:24px!important;
  margin-bottom:clamp(110px,16vh,170px)!important;
  scroll-margin-top:15px;
}
#rh-v287-directory .v287-row{min-height:69px!important;row-gap:7px!important;}
#rh-v287-directory .v287-identity-text strong{font-size:14px!important;line-height:1.3!important;}
#rh-v287-directory .v287-identity-text small{font-size:11px!important;color:#536b7b!important;}
#rh-v287-directory .v287-role{font-size:13px!important;color:#294252!important;}
#rh-v287-directory .v287-row-actions button{min-height:40px!important;}
#rh-v287-directory .v287-group-title{font-size:14px!important;padding:11px 15px!important;}
@media(max-width:950px){
  #rh-v287-directory .v287-row{grid-template-columns:minmax(0,1fr) minmax(105px,.7fr) auto;}
}
@media(max-width:650px){
  #hr-interface > #rh-v287-directory{padding:12px!important;margin-bottom:115px!important;}
  #rh-v287-directory .v287-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px!important;}
  #rh-v287-directory .v287-row-actions{grid-column:1/-1;justify-content:stretch;}
  #rh-v287-directory .v287-row-actions button{flex:1 1 125px;}
  #rh-v287-directory .v287-tools{gap:9px!important;}
  #rh-v287-directory .v287-group-title{padding:10px 12px!important;}
}
@media print{
  #hr-interface > #rh-v287-directory{margin-bottom:0!important;}
}
</style>
<style id="ichef-rh-v323-unique-sidebar-critical">
#director-hub > aside.rh-cockpit-sidebar{display:none!important;visibility:hidden!important;width:0!important;min-width:0!important;max-width:0!important;overflow:hidden!important}
#director-hub.rh-cockpit-shell{grid-template-columns:minmax(0,1fr)!important}
#director-hub > main.rh-cockpit-main{grid-column:1/-1!important;min-width:0!important;width:100%!important;max-width:none!important}
</style>

<!-- iCHEF RH V327 : garder le menu blanc à gauche, supprimer UNIQUEMENT le menu du centre.
     Le dock V313 reprend les commandes existantes ; aucune modification de sécurité ou API. -->
<style id="ichef-rh-v327-unique-left-navigation">
/* La navigation du milieu était l'aside interne au cockpit. Elle reste dans le DOM
   pour ses gestionnaires existants, mais ne peut plus être affichée. */
#director-hub > aside.rh-cockpit-sidebar {
  display:none!important;visibility:hidden!important;pointer-events:none!important;
  width:0!important;min-width:0!important;max-width:0!important;
  flex:0 0 0!important;overflow:hidden!important;
}
#director-hub.rh-cockpit-shell {grid-template-columns:minmax(0,1fr)!important;min-width:0!important;}
#director-hub > main.rh-cockpit-main {
  grid-column:1 / -1!important;min-width:0!important;width:100%!important;max-width:none!important;
}
/* Le menu de gauche V313 est présent dans toutes les vues RH autorisées,
   y compris le cockpit. Ne pas afficher de dock sur la page de connexion. */
@media (min-width:851px) {
  body.rh-v313-section-open > #director-hub.full-interface {
    margin-left:260px!important;width:calc(100% - 260px)!important;
    max-width:none!important;box-sizing:border-box!important;
  }
}
@media (max-width:850px) {
  body.rh-v313-section-open > #director-hub.full-interface {
    margin-left:0!important;width:100%!important;max-width:100%!important;
  }
}
@media print {body.rh-v313-section-open > #director-hub.full-interface{margin-left:0!important;width:100%!important}}
</style>
</head>
<body>
<div id="landing-portal" class="official-gateway">
<button class="gateway-fullscreen" id="btn-kiosk" type="button">PLEIN ÉCRAN</button>
<div class="gateway-panel" aria-label="Porte d'entrée officielle iCHEF OS">
<div class="gateway-brand"><span class="gateway-i">i</span>CHEF<sup>®</sup></div>
<div class="gateway-os">OPERATING SYSTEM</div>
<div class="gateway-separator"></div>
<div class="gateway-title">DIRECTION & PILOTAGE RH</div>
<div class="gateway-subtitle">CHEFS · RESPONSABLES · DIRECTION · RH</div>
<div id="official-pin-display" class="gateway-pin-dots" aria-label="Code PIN saisi">
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-overflow" id="official-pin-overflow"></span>
</div>
<div class="gateway-keypad" aria-label="Clavier numérique">
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(1)">1</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(2)">2</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(3)">3</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(4)">4</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(5)">5</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(6)">6</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(7)">7</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(8)">8</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(9)">9</button>
<button class="gateway-key action" type="button" onclick="clearOfficialGatewayPin()">EFFACER</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(0)">0</button>
<button class="gateway-key back" type="button" onclick="deleteOfficialGatewayPin()" aria-label="Effacer le dernier chiffre">⌫</button>
</div>
<button id="official-gateway-submit" class="gateway-submit" type="button" onclick="submitOfficialGatewayPin()">
<span>VALIDER LE PIN</span>
<span class="arrow">→</span>
</button>
<div id="official-gateway-status" class="gateway-status">
<span class="gateway-status-dot"></span>
<span id="official-gateway-status-text">ACCÈS RH AUTORISÉ · PIN SERVEUR REQUIS</span>
</div>
<button class="gateway-control" type="button" onclick="openOfficialAccessCenter()">CENTRE DE CONTRÔLE</button>
</div>
<div class="gateway-corner left">
        CUISINER<br>GÉRER<br>PERFORMER
</div>
<div class="gateway-corner right">
<strong>V1.1</strong><br>QU'UN LOGICIEL<br>UN SYSTÈME
</div>
<div id="official-access-center" class="gateway-access-center" aria-hidden="true">
<div class="gateway-access-card">
<div class="gateway-access-head">
<div>
<div class="kicker">iCHEF OS · CONTRÔLE D'ACCÈS · V77</div>
<h2>Modules RH synchronisés</h2>
</div>
<button class="gateway-access-close" type="button" onclick="closeOfficialAccessCenter()">FERMER</button>
</div>
<div class="gateway-access-grid">
<button class="gateway-access-option" type="button" onclick="openRhLinkedModule('portail-staff.html')">
<small>Espace collaborateur</small>
<strong>Portail Staff</strong>
<p>Planning personnel, heures, demandes, vacances et historique.</p>
</button>
<button class="gateway-access-option" type="button" onclick="openRhLinkedModule('pointeuse.html')">
<small>Temps de travail</small>
<strong>Pointeuse</strong>
<p>Entrées, sorties, pauses et pointages synchronisés avec le RH.</p>
</button>
</div>
<div class="gateway-access-admin">
<button type="button" onclick="openRhLinkedModule('admin.html')">Administration système</button>
</div>
</div>
</div>
</div>
<div class="modal" id="dept-modal">
<div class="modal-content">
<div class="modal-header">
<h3 style="color:var(--gold);">Département</h3>
<button class="btn-outline" style="border:none;" onclick="closeDeptSelection()">FERMER</button>
</div>
<div style="display:flex; flex-direction:column; gap:10px;">
<button class="pay-btn" onclick="showPinPad('admin')">DIRECTION / RESPONSABLE RH</button>
<div style="color:var(--text-muted);font-size:.72rem;line-height:1.5;text-align:center;padding:8px 6px;">
                    Les collaborateurs utilisent exclusivement portail-staff.html et pointeuse.html.
</div>
</div>
</div>
</div>
<div class="modal" id="pin-modal">
<div class="modal-content" style="background:var(--bg); border:1px solid var(--border); box-shadow:0 20px 50px rgba(0,0,0,0.8);">
<h3 id="pin-dept-title" style="color:var(--text-main); font-weight:300; letter-spacing:2px; text-transform:uppercase; margin-top:0;">CODE REQUIS</h3>
<div id="staff-select-container" style="display:none; margin-bottom: 20px;">
<label for="staff-login-select" style="display:block;color:var(--text-muted);font-size:.68rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px;">Nom / Prénom</label>
<select id="staff-login-select" class="input-full" style="text-align:center; font-size:1.1rem; color:var(--accent); border-color:var(--accent);"></select>
<div style="color:var(--text-muted);font-size:.66rem;margin-top:10px;text-align:center;">Sélectionnez votre profil puis saisissez votre PIN personnel.</div>
</div>
<div id="pin-display" class="pin-display"></div>
<div class="pin-pad">
<button class="pin-btn" onclick="appendPin(1)">1</button><button class="pin-btn" onclick="appendPin(2)">2</button><button class="pin-btn" onclick="appendPin(3)">3</button>
<button class="pin-btn" onclick="appendPin(4)">4</button><button class="pin-btn" onclick="appendPin(5)">5</button><button class="pin-btn" onclick="appendPin(6)">6</button>
<button class="pin-btn" onclick="appendPin(7)">7</button><button class="pin-btn" onclick="appendPin(8)">8</button><button class="pin-btn" onclick="appendPin(9)">9</button>
<button class="pin-btn" onclick="cancelPin()" style="color:var(--alert); border-color:var(--border);">X</button>
<button class="pin-btn" onclick="appendPin(0)">0</button>
<button class="pin-btn" onclick="submitPin()" style="color:var(--gold); border-color:var(--gold);">OK</button>
<button onclick="return iChefRhHardHome(event)"
                    style="width: 100%; margin-top: 25px; padding: 14px; background: rgba(212, 175, 55, 0.05); border: 1px solid var(--gold); color: var(--gold); border-radius: 12px; font-weight: 800; font-size: 0.9rem; cursor: pointer; text-transform: uppercase; letter-spacing: 1px; transition: 0.2s;"
                    onmouseover="this.style.background='rgba(212, 175, 55, 0.15)'"
                    onmouseout="this.style.background='rgba(212, 175, 55, 0.05)'">
                 RETOUR MENU RH
</button>
</div>
</div>
</div>
<div class="modal" id="punch-modal">
<div class="modal-content punch-terminal">
<div class="punch-terminal-head">
<div>
<div class="punch-terminal-brand">iCHEF RH</div>
<h3 class="punch-terminal-title">Pointeuse</h3>
</div>
<div style="display:flex;gap:8px;align-items:center;">
<button class="punch-exit-kiosk" id="punch-exit-kiosk" onclick="return iChefRhHardHome(event)">QUITTER LE MODE</button>
<button class="btn-outline punch-close-standard" onclick="cancelPunchClock()">FERMER</button>
</div>
</div>
<div class="punch-clock-now">
<div class="punch-clock-time" id="punch-clock-time">--:--</div>
<div class="punch-clock-date" id="punch-clock-date">--</div>
</div>
<div class="punch-terminal-grid">
<div class="punch-camera-panel">
<video id="punch-video" autoplay playsinline></video>
<canvas id="punch-canvas" style="display:none;"></canvas>
</div>
<div class="punch-code-panel">
<div class="punch-code-label">Souriez et entrez votre code PIN</div>
<div id="punch-display" class="pin-display"></div>
<div class="pin-pad">
<button class="pin-btn" onclick="appendPunchPin(1)">1</button>
<button class="pin-btn" onclick="appendPunchPin(2)">2</button>
<button class="pin-btn" onclick="appendPunchPin(3)">3</button>
<button class="pin-btn" onclick="appendPunchPin(4)">4</button>
<button class="pin-btn" onclick="appendPunchPin(5)">5</button>
<button class="pin-btn" onclick="appendPunchPin(6)">6</button>
<button class="pin-btn" onclick="appendPunchPin(7)">7</button>
<button class="pin-btn" onclick="appendPunchPin(8)">8</button>
<button class="pin-btn" onclick="appendPunchPin(9)">9</button>
<button class="pin-btn" style="color:var(--warning);border-color:var(--border-strong);" onclick="deleteLastPunchPin()">EFF</button>
<button class="pin-btn" onclick="appendPunchPin(0)">0</button>
<button class="pin-btn" style="color:var(--gold);border-color:var(--gold);" onclick="submitPunch()">OK</button>
</div>
</div>
</div>
<div id="punch-success-overlay" class="punch-success-overlay">
<h2 id="punch-success-title">POINTAGE ENREGISTRÉ</h2>
<div class="punch-success-name" id="punch-success-name"></div>
<div class="punch-success-time" id="punch-success-time"></div>
</div>
</div>
</div>
<div class="full-interface rh-cockpit-shell" id="director-hub">
<aside class="rh-cockpit-sidebar" style="display:none!important;visibility:hidden!important;max-width:0!important;min-width:0!important;width:0!important;overflow:hidden!important;" aria-hidden="true">
<div class="rh-cockpit-brand" onclick="return iChefRhHardHome(event)" title="Accueil RH">
<div class="rh-cockpit-brand-main"><span>i</span>CHEF</div>
<div class="rh-cockpit-brand-sub">OPERATING SYSTEM</div>
</div>
<nav class="rh-cockpit-nav" aria-label="Navigation RH">
<span class="rh-v224-nav-label">PILOTER</span>
<button class="active" type="button" onclick="renderRhCockpit();"><span class="rh-nav-ico">◈</span><span>Tableau de bord</span></button>
<button type="button" onclick="return iChefOpenPlanningRH()"><span class="rh-nav-ico">▦</span><span>Planning</span></button>
<button type="button" onclick="return ichefOpenTeamDirectoryV317(event)"><span class="rh-nav-ico">◎</span><span>Équipe</span></button>
<button type="button" id="rh-staff-invites-nav-v280" onclick="openRhStaffInvitesV280()"><span class="rh-nav-ico">✉</span><span>Invitations Staff</span></button>
<span class="rh-v224-nav-label">TEMPS</span>
<button type="button" onclick="openInterface('timesheets')"><span class="rh-nav-ico">◷</span><span>Heures & pointages</span></button>
<button type="button" onclick="openInterface('requests')"><span class="rh-nav-ico">▤</span><span>Demandes</span><b id="rh-side-request-badge">0</b></button>
<button type="button" onclick="openInterface('requests')"><span class="rh-nav-ico">◇</span><span>Congés & absences</span></button>
<span class="rh-v224-nav-label">ADMINISTRER</span>
<button type="button" onclick="openInterface('hr'); setTimeout(()=>openStaffModal(),180);"><span class="rh-nav-ico">▣</span><span>Contrats</span></button>
<button type="button" onclick="openInterface('logs')"><span class="rh-nav-ico">▥</span><span>Rapport pointeuse</span></button>
<span class="rh-v224-nav-label">INTELLIGENCE</span>
<button type="button" onclick="openPlanningAssistant()"><span class="rh-nav-ico">✦</span><span>Assistance planning</span></button>
<button type="button" onclick="openRhPlanningSettingsV103()"><span class="rh-nav-ico">⚙</span><span>Réglages IA RH</span></button>
<button type="button" onclick="openRhDocumentsCenterV103()"><span class="rh-nav-ico">▧</span><span>Documents salariés</span></button>
</nav>
<div class="rh-cockpit-side-spacer"></div>
<div class="rh-cockpit-side-footer">
<strong>CUISINER<br>GÉRER<br>PERFORMER</strong>
<span>iCHEF OS · RH</span>
</div>
</aside>
<main class="rh-cockpit-main">
<header class="rh-cockpit-topbar">
<div class="rh-cockpit-top-title">Ressources Humaines</div>
<label class="rh-cockpit-search">
<span>⌕</span>
<input id="rh-cockpit-search" type="search" placeholder="Rechercher un collaborateur..." oninput="renderRhCockpit(this.value)">
</label>
<div class="rh-cockpit-online"><i></i> EN LIGNE · SYNCHRONISÉ</div>
<button class="rh-cockpit-venue" type="button" onclick="backToHub()">
<span class="rh-venue-icon">▣</span>
<span><strong id="rh-venue-name">Établissement</strong><small>RH Direction · <b id="hub-dept-display">DIRECTION</b></small></span>
</button>
<button class="rh-cockpit-logout" type="button" onclick="fullLogout()" title="Déconnexion">↪</button>
</header>
<div class="rh-cockpit-content">
<section class="rh-cockpit-heading-row">
<div>
<h1>Ressources Humaines</h1>
<p>Présences, équilibre des heures et planning en temps réel</p>
</div>
<div class="rh-week-controls" title="Planning modifiable jusqu’à 6 mois dans le futur">
<button id="rh-cockpit-prev-week" type="button" onclick="rhCockpitMoveWeek(-1)" aria-label="Semaine précédente">‹</button>
<strong id="rh-cockpit-week-label">—</strong>
<button id="rh-cockpit-next-week" type="button" onclick="rhCockpitMoveWeek(1)" aria-label="Semaine suivante">›</button>
<button id="rh-cockpit-horizon-btn" type="button" onclick="rhCockpitGoToHorizon()" title="Aller à la dernière semaine planifiable">+6 MOIS</button>
</div>
</section>
<section class="rh-cockpit-kpis" aria-label="Indicateurs RH">
<article class="rh-kpi-card blue">
<div class="rh-kpi-icon">◎</div>
<div><small>COLLABORATEURS</small><strong><span id="stat-total-staff">0</span></strong><p><span id="stat-active-staff">0</span> en service aujourd’hui</p></div>
</article>
<article class="rh-kpi-card green">
<div class="rh-kpi-icon">◷</div>
<div><small>HEURES PLANIFIÉES</small><strong id="rh-cockpit-planned">0 h</strong><p>Cette semaine</p></div>
</article>
<article class="rh-kpi-card gold">
<div class="rh-kpi-icon">◎</div>
<div><small>OBJECTIF</small><strong id="rh-cockpit-target">0 h</strong><p id="rh-cockpit-percent">0% des contrats</p></div>
</article>
<article class="rh-kpi-card red rh-v225-alert-kpi">
<div class="rh-kpi-icon">△</div>
<div>
<small>ALERTES</small>
<strong id="rh-v225-alert-count">0</strong>
<p id="rh-v225-alert-summary">Aucune alerte prioritaire</p>
<span id="rh-cockpit-missing" hidden>0 h</span>
<span id="rh-cockpit-under" hidden>Équipe équilibrée</span>
</div>
</article>
<article class="rh-kpi-card amber clickable" onclick="openInterface('requests')">
<div class="rh-kpi-icon">▤</div>
<div><small>DEMANDES EN ATTENTE</small><strong id="req-badge">0</strong><p id="rh-cockpit-request-sub">À traiter</p></div><span class="rh-kpi-arrow">→</span>
</article>
</section>
<section class="rh-ops-overview" aria-label="Vue opérationnelle de l’équipe">
<article class="rh-cockpit-panel rh-live-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>●</span><strong>En service maintenant</strong><b id="rh-cockpit-live-count">0</b></div>
<button class="rh-text-link" type="button" onclick="openInterface('timesheets')">Pointages</button>
</div>
<div id="rh-cockpit-live-service" class="rh-live-list"></div>
</article>
<article class="rh-cockpit-panel rh-balance-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>±</span><strong>Équilibre heures</strong></div>
<span class="rh-panel-note">Planifié vs contrat · semaine</span>
</div>
<div id="rh-cockpit-balance" class="rh-balance-grid"></div>
</article>
<article class="rh-cockpit-panel rh-today-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>◷</span><strong>Planning aujourd’hui</strong></div>
<button class="rh-text-link" type="button" onclick="rhCockpitToday()">Voir la journée</button>
</div>
<div id="rh-cockpit-today-summary" class="rh-today-summary"></div>
</article>
</section>
<section class="rh-cockpit-panel rh-planning-panel">
<div class="rh-panel-head">
<div class="rh-panel-title"><span>▣</span><strong>Planning de la semaine</strong></div>
<div class="rh-panel-tabs" aria-label="Vue du planning">
<button type="button" data-rh-plan-view="day" onclick="rhCockpitSetPlanView('day')">Aujourd’hui</button>
<button class="active" type="button" data-rh-plan-view="week" onclick="rhCockpitSetPlanView('week')">Semaine</button>
<button type="button" data-rh-plan-view="month" onclick="rhCockpitSetPlanView('month')">Mois</button>
</div>
<div class="rh-panel-actions">
<button type="button" onclick="openInterface('hr')">Filtres</button>
<button class="publish" type="button" onclick="publishRhPlanningToStaff()">↗ Publier au staff</button>
</div>
</div>
<div class="rh-planning-table-wrap">
<table class="rh-planning-table">
<thead id="rh-cockpit-plan-head"></thead>
<tbody id="rh-cockpit-plan-body"></tbody>
</table>
</div>
<button class="rh-view-full-plan" type="button" onclick="return iChefOpenPlanningRH()">OUVRIR LE PLANNING COMPLET →</button>
</section>
<section class="rh-cockpit-bottom-grid">
<article class="rh-cockpit-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>▤</span><strong>À faire maintenant</strong><b id="rh-cockpit-todo-count">0</b></div>
<button class="rh-text-link" type="button" onclick="openInterface('requests')">Voir tout</button>
</div>
<div id="rh-cockpit-todo" class="rh-cockpit-list"></div>
</article>
<article class="rh-cockpit-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>▥</span><strong>Heures & productivité</strong></div>
<button class="rh-text-link" type="button" onclick="openInterface('timesheets')">Voir détails</button>
</div>
<div id="rh-cockpit-hours" class="rh-hours-summary"></div>
</article>
<article class="rh-cockpit-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>♢</span><strong>Alertes légales & opérationnelles</strong></div>
<button class="rh-text-link" type="button" onclick="openPlanningAssistant()">Analyser</button>
</div>
<div id="rh-cockpit-alerts" class="rh-cockpit-list"></div>
</article>
</section>
</div>
<footer class="rh-cockpit-footer">
<div><strong>iCHEF OS · RH</strong><span>V94 · Planning traçable 5 ans</span></div>
<div><i></i> Serveur en ligne <span id="rh-cockpit-sync-time">Dernière synchronisation : —</span></div>
<button type="button" onclick="return iChefRhHardHome(event)">⚙ Centre de contrôle</button>
</footer>
</main>
</div>
<div id="hr-interface" class="full-interface">
<!-- V320 : compatibilité des anciens contrôles de vue, sans bouton visible. -->
<button type="button" id="btn-toggle-view" hidden tabindex="-1" aria-hidden="true" style="display:none!important">VUE GLOBALE</button>

<header class="header rh-v216-header" style="padding: 20px 30px; margin:0;">
<div style="display:flex; align-items:center; gap:20px;">
<div class="rh-v194-titleblock"><div class="rh-v194-eyebrow">DIRECTION RH · HÔTELLERIE & RESTAURATION</div><h2>RH COMMAND CENTER</h2><div class="rh-v194-subtitle">Planning · Temps · Contrats · Droits · Paie · Audit France / Suisse</div></div>
<div id="rh-v216-main-month-nav" class="rh-v216-month-nav" style="display:flex; align-items:center; background:var(--panel); border:1px solid var(--border); border-radius:8px; padding:5px;">
<button class="month-nav-btn" onclick="changeMonth(-1)">◀</button>
<input type="month" id="month-selector" title="Planning disponible jusqu’à 6 mois dans le futur" style="background:transparent; border:none; color:var(--gold); font-size:1.1rem; font-weight:bold; outline:none; text-transform:uppercase; text-align:center;" onchange="handleMonthChange()">
<button class="month-nav-btn" onclick="changeMonth(1)">▶</button>
</div>
</div>
<!-- V314 : barre de gros boutons retirée de la page Équipe. Fonctions JS intactes. -->
</header>

<section id="rh-v194-command-strip" class="rh-v194-command-strip" aria-label="Pilotage RH légal">
  <div class="rh-v194-command-head">
    <div>
      <span class="rh-v194-command-kicker">LEGAL-FIRST WORKFORCE OS</span>
      <strong>Décider vite, sans mélanger opérationnel et conformité</strong>
    </div>
    <div class="rh-v194-command-actions">
      <button type="button" onclick="openRhLegalCommandCenterV194()">VOIR LE DOSSIER LÉGAL</button>
      <button type="button" class="muted" onclick="refreshRhLegalCommandCenterV194()">ACTUALISER</button>
    </div>
  </div>
  <div class="rh-v194-command-grid">
    <article><small>Référentiel actif</small><strong id="rh-v194-country">—</strong><span id="rh-v194-framework">Détection…</span></article>
    <article><small>Couverture dossiers</small><strong id="rh-v194-coverage">—</strong><span id="rh-v194-coverage-detail">contrats / classifications</span></article>
    <article><small>Blocages planning</small><strong id="rh-v194-blockers">—</strong><span>avant publication</span></article>
    <article><small>Avertissements</small><strong id="rh-v194-warnings">—</strong><span>à examiner</span></article>
    <article><small>Temps / preuves</small><strong id="rh-v194-timeproof">—</strong><span id="rh-v194-timeproof-detail">mois sélectionné</span></article>
    <article><small>Publication</small><strong id="rh-v194-publish">—</strong><span id="rh-v194-publish-detail">fail-closed</span></article>
  </div>
  <div class="rh-v194-command-foot">
    <span id="rh-v194-command-status" class="rh-v194-command-status checking">ANALYSE DU DOSSIER…</span>
    <span>Référentiel officiel vérifié le <b>29/09/2026</b> · les accords d’entreprise, dérogations et situations individuelles restent des données à renseigner.</span>
  </div>
</section>
<section id="planning-pro-summary" class="planning-pro-summary" aria-label="Pilotage planning">
<div class="planning-pro-top">
<div class="planning-pro-kpi"><small>Équipe active</small><strong id="pro-kpi-staff">0</strong><span>collaborateurs</span></div>
<div class="planning-pro-kpi"><small>Heures planifiées</small><strong id="pro-kpi-hours">0 h</strong><span id="pro-kpi-target">objectif 0 h</span></div>
<div class="planning-pro-kpi"><small>À compléter</small><strong id="pro-kpi-missing">0 h</strong><span id="pro-kpi-under">0 collaborateur</span></div>
<div class="planning-pro-kpi"><small>Demandes</small><strong id="pro-kpi-requests">0</strong><span>en attente de décision</span></div>
</div>
<div class="planning-pro-bottom">
<div class="planning-pro-alerts" id="planning-pro-alerts">
<span class="planning-pro-label">À traiter</span>
<span class="planning-pro-chip good">Planning à jour</span>
</div>
<button class="planning-pro-action" type="button" onclick="openPlanningAssistant()">Analyser le planning</button>
</div>
</section>
<div class="dashboard-stats" id="dashboard-stats-panel" style="display:none;">
<div class="stat-box box-req"><label>Contrat</label><span id="stat-expected">0h</span></div>
<div class="stat-box box-acc"><label>Accompli</label><span id="stat-actual">0h</span></div>
<div class="stat-box box-sup" id="sup-alert"><label>H. Sup.</label><span id="stat-sup">0h</span></div>
<div class="stat-box box-h-due"><label>H. Dues</label><span id="stat-h-due">0h</span></div>
<div class="stat-box box-rcr"><label>RCR (Banque)</label><span id="stat-recup">0h</span></div>
<div class="stat-box box-off-due"><label>Off Dus</label><span id="stat-off-due">0j</span></div>
<div class="stat-box box-cp-rest"><label>CP Restants</label><span id="stat-cp-rest">0j</span></div>
<div class="stat-box box-fer"><label>Fériés</label><span id="stat-ferie">0j</span></div>
<div class="stat-box box-vac"><label>Vacances</label><span id="stat-cp">0j</span></div>
<div class="stat-box box-mal"><label>Maladie</label><span id="stat-maladie">0j</span></div>
</div>
<div class="main-container">
<div class="staff-sidebar">
<div style="padding:20px; border-bottom:1px solid var(--border);">
<button class="pay-btn" style="margin:0; padding:12px; font-size:0.8rem; border-color:var(--hr); color:var(--hr);" onclick="openStaffModal()">+ NOUVEAU CONTRAT</button>
</div>
<div id="staff-list-render" style="flex:1; overflow-y:auto; padding:15px; display:flex; flex-direction:column; gap:10px;"></div>
</div>
<div class="month-view" id="month-view-container">
<div id="empty-state" class="empty-msg">
<span style="font-size:3rem; margin-bottom:15px; opacity:0.5;">👤</span>
<h3 style="font-weight:300; letter-spacing:1px; margin:0 0 10px 0;">SÉLECTIONNEZ UN COLLABORATEUR</h3>
<p style="font-size:0.85rem;">Ou basculez en vue Matrice Globale en haut à droite.</p>
</div>
<div id="individual-header-controls" style="display:none; background:transparent; border-bottom:1px solid var(--border); padding:15px 20px; justify-content:space-between; align-items:center;">
<div style="color:var(--text-main); font-weight:300; font-size:1.1rem; text-transform:uppercase; letter-spacing:1px;" id="individual-title"></div>
<button class="btn-nav" id="btn-annual-toggle" style="border-color:var(--cyan); color:var(--cyan);" onclick="toggleAnnualView()">📅 VUE ANNUELLE (CP)</button>
</div>
<div id="table-container-individual" class="table-container" style="display:none;">
<table class="table-detail">
<thead>
<tr>
<th>JOUR / DATE</th>
<th>STATUT RH</th>
<th style="color:var(--gold);">📍 POSTE ASSIGNÉ</th>
<th>MATIN (S1)</th>
<th>SOIR (S2)</th>
<th style="color:var(--warning);">PAUSE (M)</th>
<th style="color:var(--hr);">TOTAL NET</th>
<th>OBSERVATIONS</th>
</tr>
</thead>
<tbody id="timesheet-body"></tbody>
</table>
</div>
<div id="annual-view-container" class="table-container" style="display:none; padding:15px;">
<table class="global-table annual-table">
<thead id="annual-thead"></thead>
<tbody id="annual-tbody"></tbody>
</table>
</div>
<div id="global-view-container" class="table-container" style="display:none;">
<table class="global-table">
<thead id="global-thead"></thead>
<tbody id="global-tbody"></tbody>
</table>
</div>
</div>
</div>
</div>
<div id="logs-interface" class="full-interface rh-punch-report-page">
<header class="header rh-punch-report-header">
<div>
<div class="rh-punch-report-kicker">TEMPS DE TRAVAIL · PREUVES HORODATÉES</div>
<h2>RAPPORT POINTEUSE</h2>
<div class="rh-punch-report-sub">Lecture et contrôle uniquement — les pointages originaux ne sont jamais supprimés depuis cet écran.</div>
</div>
<div class="rh-punch-report-actions">
<button class="btn-nav" onclick="refreshRhStaffFromServer().then(renderLogs)">ACTUALISER</button>
<button class="btn-nav" onclick="printPunchReportV95()">IMPRIMER</button>
<button class="btn-nav" onclick="exportPunchReportCsvV95()">EXPORT CSV</button>
<button class="btn-nav" onclick="backToHub()">RETOUR HUB</button>
</div>
</header>
<div class="rh-punch-report-body">
<section class="rh-punch-report-filters" aria-label="Filtres du rapport pointeuse">
<div class="rh-punch-filter-field">
<label for="punch-report-from">DU</label>
<input type="date" id="punch-report-from" class="input-full" onchange="renderLogs()">
</div>
<div class="rh-punch-filter-field">
<label for="punch-report-to">AU</label>
<input type="date" id="punch-report-to" class="input-full" onchange="renderLogs()">
</div>
<div class="rh-punch-filter-field rh-punch-filter-staff">
<label for="punch-report-staff">COLLABORATEUR</label>
<select id="punch-report-staff" class="input-full" onchange="renderLogs()">
<option value="">Toute l'équipe</option>
</select>
</div>
<div class="rh-punch-filter-field">
<label for="punch-report-type">ACTION</label>
<select id="punch-report-type" class="input-full" onchange="renderLogs()">
<option value="">Toutes</option>
<option value="IN">Entrées</option>
<option value="OUT">Sorties</option>
</select>
</div>
<div class="rh-punch-quick-filters">
<button type="button" class="btn-outline" onclick="setPunchReportPeriodV95('today')">AUJOURD'HUI</button>
<button type="button" class="btn-outline" onclick="setPunchReportPeriodV95('week')">7 JOURS</button>
<button type="button" class="btn-outline" onclick="setPunchReportPeriodV95('month')">CE MOIS</button>
</div>
</section>
<section id="punch-report-summary" class="rh-punch-report-summary" aria-label="Résumé pointeuse"></section>
<section class="rh-punch-live-section">
<div class="rh-punch-section-head">
<div>
<div class="rh-punch-section-title">EN SERVICE MAINTENANT</div>
<div class="rh-punch-section-sub">Déterminé à partir du dernier pointage de chaque collaborateur.</div>
</div>
<span id="punch-live-count" class="rh-punch-live-count">0</span>
</div>
<div id="punch-live-list" class="rh-punch-live-list"></div>
</section>
<section class="rh-punch-report-table-card">
<div class="rh-punch-section-head">
<div>
<div class="rh-punch-section-title">PREUVES DE POINTAGE</div>
<div id="punch-report-period-label" class="rh-punch-section-sub">—</div>
</div>
<div id="punch-report-result-count" class="rh-punch-result-count">0 résultat</div>
</div>
<div class="rh-punch-report-table-wrap">
<table class="data-table rh-punch-report-table">
<thead>
<tr>
<th>PHOTO</th>
<th>COLLABORATEUR</th>
<th>ACTION</th>
<th>DATE</th>
<th>HEURE EXACTE</th>
<th>PREUVE</th>
</tr>
</thead>
<tbody id="logs-body"></tbody>
</table>
</div>
</section>
</div>
</div>
<div id="timesheets-interface" class="full-interface">
<header class="header" style="padding:20px 30px;margin:0;">
<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
<h2 style="color:var(--gold);margin:0;font-weight:300;letter-spacing:1px;text-transform:uppercase;">
                    FEUILLES D'HEURES
</h2>
<input type="month"
                       id="real-timesheet-month"
                       class="input-full"
                       style="width:180px;"
                       onchange="renderRealTimesheets()">
</div>
<div style="display:flex;gap:10px;flex-wrap:wrap;">
<button class="btn-nav" onclick="refreshRhStaffFromServer().then(renderRealTimesheets)">ACTUALISER</button>
<button class="btn-nav" onclick="exportPayrollCsv()">EXPORT PAIE CSV</button>
<button class="btn-nav" style="border-color:#ef4444;color:#fca5a5;" onclick="resetAllRhHoursCountersV99()">REMETTRE LES COMPTEURS À 0</button>
<button class="btn-nav" style="border-color:var(--warning);color:var(--warning);" onclick="lockRealTimesheetMonth()">CLÔTURER LE MOIS</button>
<button class="btn-nav" onclick="backToHub()">RETOUR HUB</button>
</div>
</header>
<div style="padding:20px;display:flex;flex-direction:column;gap:16px;overflow:auto;flex:1;">
<div id="real-timesheet-summary" class="rh-detail-grid"></div>
<div id="rh-hours-reset-banner-v99" style="display:none;border:1px solid rgba(239,68,68,.28);background:rgba(239,68,68,.05);border-radius:10px;padding:10px 12px;color:#fca5a5;font-size:.72rem;line-height:1.45;"></div>
<div class="rh-section">
<div class="rh-section-title">POINTAGE RÉEL → FEUILLE D'HEURES</div>
<div style="color:var(--text-muted);font-size:.72rem;line-height:1.5;margin-bottom:12px;">
                    Chaque ENTRÉE / SORTIE est retranscrite automatiquement. Une entrée sans sortie, une sortie sans entrée ou une durée anormale reste À VÉRIFIER et n'est jamais inventée par iCHEF.
</div>
<div style="overflow:auto;max-height:62vh;">
<table class="data-table">
<thead>
<tr>
<th>COLLABORATEUR</th>
<th>CONTRAT</th>
<th>OBJECTIF AJUSTÉ</th>
<th>PLANIFIÉ</th>
<th>EFFECTUÉ</th>
<th>SOLDE RÉEL</th>
<th>ANOMALIES</th>
<th>STATUT</th>
<th>ACTIONS</th>
</tr>
</thead>
<tbody id="real-timesheet-body"></tbody>
</table>
</div>
</div>
</div>
</div>
<div id="requests-interface" class="full-interface">
<header class="header" style="padding: 20px 30px; margin:0;">
<h2 style="color:var(--purple); margin:0; font-weight:300; letter-spacing:1px; text-transform:uppercase;">DEMANDES D'ABSENCES & CONGÉS</h2>
<button class="btn-nav" onclick="backToHub()">RETOUR HUB</button>
</header>
<div style="background:var(--panel); border:1px solid var(--border); border-radius:12px; padding:0; flex:1; overflow-y:auto; margin: 20px;">
<table class="data-table">
<thead>
<tr>
<th>DATE DE DEMANDE</th>
<th>EMPLOYÉ</th>
<th>TYPE</th>
<th>PÉRIODE</th>
<th>MOTIF / COMMENTAIRE</th>
<th>STATUT</th>
<th style="text-align:center;">ACTIONS</th>
</tr>
</thead>
<tbody id="requests-dir-body"></tbody>
</table>
</div>
</div>
<div id="employee-portal" class="full-interface" style="overflow-y: auto;">
<header class="header" style="position: sticky; top: 0; z-index: 100; padding: 20px 30px; margin:0; background: rgba(5,5,5,0.9); backdrop-filter: var(--blur);">
<div style="display:flex; align-items:center; gap:20px;">
<h2 style="color:var(--purple); font-weight:300; letter-spacing:1px; margin:0; text-transform:uppercase;">ESPACE PERSONNEL : <span id="emp-name-display" style="color:var(--text-main); font-weight:bold;"></span></h2>
<span class="rh-sync-v68">RH ↔ STAFF</span>
</div>
<div style="display:flex; gap:10px;">
<button class="btn-nav" style="border-color:var(--bar); color:var(--bar);" onclick="fullLogout()">ACCUEIL RH</button>
<button class="btn-nav" onclick="fullLogout()">DÉCONNEXION</button>
</div>
</header>
<div style="padding:25px; max-width:1400px; margin:0 auto; width:100%; box-sizing:border-box; display:flex; flex-direction:column; gap:25px;">
<div style="background:var(--panel); border:1px solid var(--border); border-radius:12px; padding:20px; box-shadow:0 10px 30px rgba(0,0,0,0.3);">
<h3 style="color:var(--text-main); font-weight:300; letter-spacing:1px; margin:0; border-bottom:1px solid var(--border); padding-bottom:10px; margin-bottom:15px;">MES COMPTEURS (CE MOIS)</h3>
<div class="dashboard-stats" style="border:none; padding:0; background:transparent; margin:0;">
<div class="stat-box box-req"><label>Contrat / cible</label><span id="emp-stat-expected">0h</span></div>
<div class="stat-box box-acc"><label>Retenu RH</label><span id="emp-stat-actual">0h</span></div>
<div class="stat-box box-acc"><label>Pointé</label><span id="emp-stat-pointed">0h</span></div>
<div class="stat-box box-sup"><label>Heures Sup.</label><span id="emp-stat-sup">0h</span></div>
<div class="stat-box box-h-due"><label>À récupérer / dues</label><span id="emp-stat-h-due">0h</span></div>
<div class="stat-box box-req"><label>Statut RH</label><span id="emp-stat-rh-status">À vérifier</span></div>
<div class="stat-box box-fer"><label>Fériés Posés</label><span id="emp-stat-ferie">0j</span></div>
<div class="stat-box box-vac"><label>CP Posés</label><span id="emp-stat-cp">0j</span></div>
<div class="stat-box box-cp-rest"><label>CP Restants</label><span id="emp-stat-cp-rest">0j</span></div>
</div>
</div>
<div class="rh-six-card">
<div class="rh-six-head">
<h3>MES HEURES · 6 DERNIERS MOIS</h3>
<span class="rh-sync-v68">Synchronisé RH</span>
</div>
<div class="rh-six-table-wrap">
<table class="rh-six-table">
<thead>
<tr>
<th>Mois</th>
<th>Cible</th>
<th>Planning</th>
<th>Pointé</th>
<th>Retenu RH</th>
<th>Heures sup.</th>
<th>Dues / récup.</th>
<th>Statut</th>
</tr>
</thead>
<tbody id="emp-six-month-body">
<tr><td colspan="8">Synchronisation RH…</td></tr>
</tbody>
</table>
</div>
</div>
<div style="display:flex; gap:25px; align-items:flex-start; flex-wrap:wrap;">
<div style="flex:1.5; min-width:400px; background:var(--panel); border:1px solid var(--border); border-radius:12px; display:flex; flex-direction:column; box-shadow:0 10px 30px rgba(0,0,0,0.3); overflow:hidden;">
<div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:16px 20px; border-bottom:1px solid var(--border); background:rgba(0,0,0,0.5); flex-wrap:wrap;">
<h3 style="color:var(--text-main); font-weight:300; letter-spacing:1px; margin:0;">📅 MON PLANNING</h3>
<input type="month" id="emp-month-selector"
                               style="background:#090909; border:1px solid var(--border-strong); color:var(--gold); padding:8px 10px; border-radius:7px; font-weight:800;"
                               onchange="renderEmployeePortal()">
</div>
<div style="max-height:500px; overflow-y:auto;">
<table class="table-detail">
<thead>
<tr>
<th>DATE</th>
<th>STATUT</th>
<th>HORAIRES</th>
<th>TOTAL</th>
</tr>
</thead>
<tbody id="emp-planning-body"></tbody>
</table>
</div>
</div>
<div style="flex:1; min-width:350px; display:flex; flex-direction:column; gap:25px;">
<div style="background:var(--panel); border:1px solid var(--border); border-radius:12px; padding:25px; box-shadow:0 10px 30px rgba(0,0,0,0.3);">
<h3 style="color:var(--text-main); font-weight:300; letter-spacing:1px; margin:0; border-bottom:1px solid var(--border); padding-bottom:15px; margin-bottom:20px;">NOUVELLE DEMANDE</h3>
<div class="input-group">
<label>Type de demande</label>
<select id="emp-req-type" class="input-full" style="color:var(--purple);">
<option value="conge">Congés payés / Vacances</option>
<option value="recup">Récupération / Repos compensateur</option>
<option value="maladie">Maladie</option>
<option value="accident_travail">Accident du travail</option>
<option value="maternite">Congé maternité</option>
<option value="paternite">Congé paternité / accueil enfant</option>
<option value="parental">Congé parental</option>
<option value="enfant_malade">Enfant malade / proche aidé</option>
<option value="evenement_familial">Événement familial</option>
<option value="deces">Décès / deuil</option>
<option value="formation">Formation</option>
<option value="sans_solde">Congé sans solde</option>
<option value="absence_autorisee">Absence autorisée</option>
</select>
</div>
<div style="display:flex; gap:15px;">
<div class="input-group" style="flex:1;">
<label>Date début</label>
<input type="date" id="emp-req-start" class="input-full">
</div>
<div class="input-group" style="flex:1;">
<label>Date fin (incluse)</label>
<input type="date" id="emp-req-end" class="input-full">
</div>
</div>
<div class="input-group">
<label>Commentaire / Motif <span style="color:var(--alert);">*Obligatoire</span></label>
<textarea id="emp-req-comment" class="input-full" style="height:80px; resize:none;" placeholder="Précisez obligatoirement le motif..."></textarea>
</div>
<button class="pay-btn" style="border-color:var(--purple); color:var(--purple); background:rgba(168, 85, 247, 0.05); margin:0;" onclick="submitEmployeeRequest()">ENVOYER À LA DIRECTION</button>
</div>
<div style="background:var(--panel); border:1px solid var(--border); border-radius:12px; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.3);">
<h3 style="color:var(--text-main); font-weight:300; letter-spacing:1px; margin:0; padding:20px; border-bottom:1px solid var(--border); background:rgba(0,0,0,0.5);">MES DEMANDES</h3>
<div style="max-height:250px; overflow-y:auto;">
<table class="data-table" style="border:none;">
<thead style="background:transparent;">
<tr>
<th>SOUMIS LE</th>
<th>TYPE / DATES</th>
<th>STATUT</th>
<th>PREUVE</th>
</tr>
</thead>
<tbody id="emp-requests-body"></tbody>
</table>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="modal" id="rh-request-proof-modal">
<div class="modal-content" style="width:min(720px,95vw);">
<div class="modal-header">
<h3>PREUVE DE DEMANDE RH</h3>
<button class="btn-outline" style="border:none;" onclick="closeRhRequestProof()">FERMER</button>
</div>
<div id="rh-request-proof-body">
<div style="color:var(--text-muted);">Aucune demande sélectionnée.</div>
</div>
</div>
</div>
<div class="modal" id="staff-modal">
<div class="modal-content">
<div class="header" style="padding-bottom:15px; margin-bottom:20px;">
<h3 style="margin:0; font-size:1.4rem;">Fiche Employé</h3>
<button class="btn-outline" style="border:none;" onclick="closeModals()">FERMER</button>
</div>
<div class="staff-pro-form">
<input type="hidden" id="staff-edit-original-id">
<input type="hidden" id="staff-edit-original-pin">
<input type="hidden" id="staff-leave-days" value="25">

<div class="staff-pro-legalbar">
  <div>
    <span id="staff-legal-country-badge" class="staff-pro-country">PAYS…</span>
    <strong id="staff-legal-framework">Référentiel RH en cours de détection</strong>
    <small id="staff-legal-reference">Référentiel vérifié · 29/09/2026</small>
  </div>
  <span id="staff-legal-status-pill" class="staff-pro-status checking">CONTRÔLE…</span>
</div>

<section class="staff-pro-section">
  <div class="staff-pro-section-head">
    <div><span>01</span><strong>IDENTITÉ & CONTRAT</strong></div>
    <small>Informations nécessaires au planning, à la paie et aux contrôles légaux.</small>
  </div>

  <div class="grid-2">
    <div class="input-group">
      <label>Prénom / Nom</label>
      <input type="text" id="staff-name" class="input-full" placeholder="Ex: Jean Dupont">
    </div>
    <div class="input-group">
      <label>Poste / Fonction</label>
      <input type="text" id="staff-title" class="input-full" placeholder="Ex: Chef de partie">
    </div>
  </div>

  <div class="grid-2 staff-contact-v241">
    <div class="input-group">
      <label>Email · récupération PIN</label>
      <input
        type="email"
        id="staff-email"
        class="input-full"
        maxlength="180"
        autocomplete="email"
        placeholder="prenom.nom@exemple.com">
      <small class="staff-pro-help">
        Utilisé uniquement pour les communications Staff prévues, notamment le lien « PIN oublié ».
      </small>
    </div>

    <div class="input-group">
      <label>WhatsApp · sécurité appareil</label>
      <input
        type="tel"
        id="staff-whatsapp-phone"
        class="input-full"
        maxlength="24"
        autocomplete="tel"
        placeholder="+33612345678 / +41791234567">
      <small class="staff-pro-help">
        Format international obligatoire. Utilisé pour vérifier un nouvel appareil ou un appareil révoqué.
      </small>
    </div>
  </div>

  <div class="rh-v280-from-staff">
  <button type="button" class="btn-outline" onclick="openRhStaffInvitesV280()">✉ INVITER SUR ICHEF STAFF</button>
  <small>Enregistrez la fiche RH avant d’envoyer une nouvelle invitation. L’e-mail est envoyé uniquement à l’adresse enregistrée sur le serveur.</small>
</div>

<div class="staff-contact-status-v241">
    <strong>Connexion iCHEF Staff</strong>
    <span>Email = récupération du PIN · WhatsApp = vérification d’identité de l’appareil.</span>
  </div>

  <div class="grid-2">
    <div class="input-group">
      <label>Département / Droits</label>
      <select id="staff-role" class="input-full">
        <option value="cuisine">Cuisine / Production</option>
        <option value="salle">Salle / Caisse</option>
        <option value="bar">Bar / Comptoir</option>
        <option value="admin">Direction / Manager</option>
      </select>
    </div>
    <div class="input-group">
      <label>Type de contrat</label>
      <select id="staff-contract-type" class="input-full">
        <option value="">À renseigner</option>
        <option value="CDI">CDI</option>
        <option value="CDD">CDD</option>
        <option value="SAISONNIER">Saisonnier</option>
        <option value="APPRENTISSAGE">Apprentissage</option>
        <option value="EXTRA">Extra / auxiliaire</option>
        <option value="AUTRE">Autre</option>
      </select>
    </div>
  </div>

  <div class="grid-2">
    <div class="input-group">
      <label>Date d’entrée</label>
      <input type="date" id="staff-start-date" class="input-full">
    </div>
    <div class="input-group">
      <label>Date de fin <span class="staff-pro-optional">si applicable</span></label>
      <input type="date" id="staff-end-date" class="input-full">
    </div>
  </div>

  <div class="grid-2">
    <div class="input-group">
      <label>Date de naissance <span class="staff-pro-optional">utile pour protections légales / apprentis</span></label>
      <input type="date" id="staff-birth-date" class="input-full">
    </div>
    <div class="input-group">
      <label>Heures contractuelles / semaine</label>
      <div class="staff-pro-inline-input">
        <input type="number" id="staff-contract" class="input-full" min="1" max="80" step="0.5" value="39" placeholder="Ex: 35 ou 39">
        <span>h/sem.</span>
      </div>
    </div>
  </div>

  <div class="input-group">
    <label>Code PIN · accès collaborateur</label>
    <div class="rh-v203-pin-row">
      <input type="password" id="staff-pin" class="input-full" placeholder="Code provisoire automatique" autocomplete="new-password" inputmode="numeric" pattern="[0-9]*" minlength="4" maxlength="12" readonly aria-label="Code d'accès individuel, généré de manière sécurisée">
      <button type="button" id="rh-v286-generate-pin" class="btn-outline" onclick="generateStaffPinV286()">NOUVEAU CODE</button>
      <button type="button" id="rh-v203-test-pin" class="btn-outline" onclick="testStaffPinV203()">TESTER LE PIN</button>
      <button type="button" id="rh-v222-activate-pin" class="btn-outline" onclick="activateStaffPinV222()">ACTIVER LE PIN</button>
    </div>
    <div id="rh-v203-pin-status" class="rh-v203-pin-status neutral">PIN non testé</div>
    <small class="staff-pro-help">Un code provisoire unique est créé automatiquement pour chaque nouvel employé. Il peut être régénéré avant activation. Le collaborateur définit ensuite son code personnel dans iCHEF Staff. Un code déjà activé n'est jamais modifié lors d'une édition RH.</small>
  </div>
</section>

<section class="staff-pro-section">
  <div class="staff-pro-section-head">
    <div><span>02</span><strong>DROITS & SOLDES</strong></div>
    <small>Vacances, jours fériés, repos et récupération sont volontairement séparés.</small>
  </div>

  <div class="staff-rights-grid">
    <article class="staff-right-card vacation">
      <div class="staff-right-kicker">VACANCES / CONGÉS PAYÉS</div>
      <strong id="staff-right-leave-title">5 semaines / an</strong>
      <p id="staff-right-leave-detail">Calcul selon le pays et la convention.</p>
      <div class="staff-right-metrics">
        <span><small>Utilisés année</small><b id="staff-right-leave-used">—</b></span>
        <span><small>Solde indicatif</small><b id="staff-right-leave-remaining">—</b></span>
      </div>
      <div class="input-group staff-right-input">
        <label>Report antérieur</label>
        <div class="staff-pro-inline-input compact">
          <input type="number" id="staff-leave-carryover" class="input-full" min="0" max="90" step="0.5" value="0">
          <span>j</span>
        </div>
      </div>
    </article>

    <article class="staff-right-card holiday">
      <div class="staff-right-kicker">JOURS FÉRIÉS</div>
      <strong id="staff-right-holiday-title">Selon référentiel</strong>
      <p id="staff-right-holiday-detail">Séparés des vacances et des jours OFF.</p>
      <div class="staff-right-metrics">
        <span><small>Enregistrés année</small><b id="staff-right-holiday-used">—</b></span>
        <span><small>Règle</small><b id="staff-right-holiday-rule">—</b></span>
      </div>
    </article>

    <article class="staff-right-card rest">
      <div class="staff-right-kicker">REPOS / OFF</div>
      <strong id="staff-right-off-title">Repos hebdomadaire</strong>
      <p id="staff-right-off-detail">Un OFF n’est ni une vacance ni un jour férié.</p>
      <div class="staff-right-metrics">
        <span><small>Repos quotidien mini</small><b id="staff-right-rest-min">11 h</b></span>
        <span><small>Jours consécutifs</small><b id="staff-right-max-days">6 max.</b></span>
      </div>
    </article>

    <article class="staff-right-card recovery">
      <div class="staff-right-kicker">RÉCUPÉRATION</div>
      <strong>Banque d’heures</strong>
      <p>Compteur distinct, alimenté et utilisé selon les règles de l’établissement.</p>
      <div class="input-group staff-right-input">
        <label>Disponible</label>
        <div class="staff-pro-inline-input compact">
          <input type="number" id="staff-recovery-balance" class="input-full" min="0" max="1000" step="0.25" value="0">
          <span>h</span>
        </div>
      </div>
    </article>
  </div>

  <div class="staff-pro-rights-note">
    <span>ⓘ</span>
    <div id="staff-rights-legal-note">Les droits affichés sont adaptés automatiquement au référentiel du client.</div>
  </div>
</section>

<section class="staff-pro-section">
  <div class="staff-pro-section-head">
    <div><span>03</span><strong>RÉMUNÉRATION</strong></div>
    <small>Saisie simple, calculs automatiques et 13e salaire clairement identifié.</small>
  </div>

  <div class="staff-pay-card">
    <div class="staff-pay-head">
      <div>
        <div class="staff-pay-kicker">Rémunération contractuelle</div>
        <div class="staff-pay-title">Salaire brut & taux horaire</div>
        <div class="staff-pay-sub">Vous saisissez le salaire brut mensuel. iCHEF calcule le taux horaire de référence.</div>
      </div>
      <button type="button" class="staff-salary-info-btn" id="staff-salary-info-btn" aria-label="Comprendre les calculs de rémunération" aria-expanded="false" onclick="toggleStaffSalaryInfo(event)">i</button>
    </div>

    <div class="grid-2 staff-pay-grid">
      <div class="input-group staff-pay-field">
        <label><span>Salaire brut mensuel · hors 13e</span><span class="staff-pay-badge manual">À saisir</span></label>
        <div class="staff-pay-input-wrap">
          <input type="number" id="staff-gross-salary" class="input-full" min="0" max="1000000" step="0.01" value="0" placeholder="Ex: 5000">
          <span class="staff-pay-unit" id="staff-gross-currency-label">CHF</span>
        </div>
        <small class="staff-pay-help">Salaire brut de base exclusivement : le 13e est calculé séparément.</small>
      </div>
      <div class="input-group staff-pay-field">
        <label><span>Taux horaire brut</span><span class="staff-pay-badge auto">Calculé</span></label>
        <div class="staff-pay-input-wrap">
          <input type="number" id="staff-hourly-cost" class="input-full" min="0" max="5000" step="0.01" value="0" readonly aria-readonly="true" style="cursor:default;opacity:.9;" title="Calcul automatique à partir du salaire brut et des heures contractuelles">
          <span class="staff-pay-unit"><span id="staff-hourly-currency-label">CHF</span>/h</span>
        </div>
        <small class="staff-pay-help">Salaire mensuel ÷ moyenne mensuelle des heures contractuelles. Hors charges employeur.</small>
      </div>
    </div>

    <fieldset id="staff-13th-mode-block" class="staff-13th-mode-block">
      <legend>13e salaire · mode de versement</legend>
      <p class="staff-13th-lead">Choisissez comment verser le 13e salaire, indépendamment du salaire brut de base.</p>
      <div class="staff-13th-choices" role="radiogroup" aria-label="Mode de versement du 13e salaire">
        <label class="staff-13th-option">
          <input type="radio" name="staff-13th-mode" value="annual" checked>
          <span><b>ANNUEL</b><small>Un versement annuel, hors salaire brut mensuel.</small></span>
        </label>
        <label class="staff-13th-option">
          <input type="radio" name="staff-13th-mode" value="monthly">
          <span><b>MENSUEL</b><small>1/12 du 13e salaire ajouté séparément chaque mois.</small></span>
        </label>
      </div>
      <output id="staff-13th-estimate" class="staff-13th-estimate" aria-live="polite">Saisissez un salaire pour afficher le calcul.</output>
      <p class="staff-13th-legal">Le droit au 13e salaire dépend du contrat et des règles applicables. En France, il faut aussi définir sa source dans le profil de paie. Les absences, les entrées/sorties et les sommes déjà payées nécessitent un calcul de paie validé.</p>
    </fieldset>
    <div class="staff-pro-thirteenth">
      <div>
        <small>13e SALAIRE / 13e MOIS</small>
        <strong id="staff-right-13th-title">Détection…</strong>
        <span id="staff-right-13th-detail">La règle dépend du pays et du référentiel applicable.</span>
      </div>
      <span id="staff-right-13th-badge" class="staff-pay-badge auto">AUTO</span>
    </div>

    <div class="staff-pay-month">
      <div class="staff-pay-month-head">
        <div><span>Activité du mois affiché</span><strong id="staff-pay-month-label">Mois en cours</strong></div>
        <span class="staff-pay-badge auto">Pointage</span>
      </div>
      <div class="grid-2 staff-pay-grid">
        <div class="input-group staff-pay-field">
          <label><span>Heures pointées</span><span class="staff-pay-badge auto">Automatique</span></label>
          <div class="staff-pay-input-wrap">
            <input type="number" id="staff-actual-hours-month" class="input-full" min="0" step="0.01" value="0" readonly aria-readonly="true" style="cursor:default;opacity:.9;">
            <span class="staff-pay-unit">h</span>
          </div>
          <small class="staff-pay-help">Heures réellement enregistrées ou corrigées pour ce mois.</small>
        </div>
        <div class="input-group staff-pay-field">
          <label><span>Valorisation brute des heures</span><span class="staff-pay-badge auto">Indicateur RH</span></label>
          <div class="staff-pay-input-wrap">
            <input type="number" id="staff-actual-cost-month" class="input-full" min="0" max="10000000" step="0.01" value="0" readonly aria-readonly="true" style="cursor:default;opacity:.9;">
            <span class="staff-pay-unit" id="staff-actual-cost-currency-label">CHF</span>
          </div>
          <small class="staff-pay-help">Indicateur de pilotage. Ce n’est pas le bulletin de paie final.</small>
        </div>
      </div>
      <div id="staff-hourly-auto-help" class="staff-pay-summary">Renseignez le salaire brut et les heures du contrat : iCHEF calcule le taux automatiquement.</div>
    </div>

    <div id="staff-salary-info" class="staff-salary-info-panel" role="note" aria-live="polite" style="display:none;">
      <strong>Comment lire cette partie ?</strong>
      <ul class="staff-salary-info-list">
        <li><b>Salaire brut mensuel</b> : valeur contractuelle de référence.</li>
        <li><b>Taux horaire brut</b> : salaire brut ÷ moyenne mensuelle des heures contractuelles.</li>
        <li><b>Heures pointées</b> : heures réellement enregistrées pour le mois affiché.</li>
        <li><b>Valorisation brute</b> : indicateur RH, pas un bulletin de paie.</li>
        <li>Les <b>OFF, vacances et jours fériés</b> sont des notions différentes et ne servent pas à diviser arbitrairement le salaire mensuel.</li>
      </ul>
      <div id="staff-salary-info-dynamic" class="staff-salary-info-current">iCHEF affichera ici le calcul correspondant à cette fiche.</div>
    </div>
  </div>
</section>

<section class="staff-pro-section">
  <div class="staff-pro-section-head">
    <div><span>04</span><strong>COMPÉTENCES & DISPONIBILITÉS</strong></div>
    <small>Données utilisées par l’assistant de planning pour proposer les bonnes personnes au bon moment.</small>
  </div>

  <div class="input-group">
    <label>Niveau / autonomie</label>
    <select id="staff-skill-level" class="input-full">
      <option value="debutant">Débutant</option>
      <option value="autonome" selected>Autonome</option>
      <option value="referent">Référent</option>
      <option value="manager">Manager</option>
    </select>
  </div>
  <div class="input-group">
    <label>Compétences <span class="staff-pro-optional">séparées par des virgules</span></label>
    <input type="text" id="staff-skills" class="input-full" placeholder="Ex: caisse, bar, chef de rang, ouverture, fermeture">
  </div>
  <div class="input-group">
    <label>Disponibilités / contraintes permanentes</label>
    <textarea id="staff-availability" class="input-full" style="height:68px;resize:vertical;" placeholder="Ex: indisponible mardi soir, disponible uniquement le midi le mercredi…"></textarea>
  </div>
</section>

<section class="staff-pro-section legal-guard">
  <div class="staff-pro-section-head">
    <div><span>05</span><strong>GARDE-FOUS RH</strong></div>
    <small>Une règle interne peut être plus protectrice, jamais moins protectrice que le minimum légal configuré.</small>
  </div>

  <div class="grid-2">
    <div class="input-group">
      <label>Repos minimum interne</label>
      <div class="staff-pro-inline-input">
        <input type="number" id="staff-min-rest" class="input-full" min="0" max="48" step="0.5" value="11">
        <span>h</span>
      </div>
      <small class="staff-pro-help">Le moteur légal peut imposer davantage selon l’âge ou la situation du collaborateur.</small>
    </div>
    <div class="input-group">
      <label>Jours consécutifs max · règle interne</label>
      <div class="staff-pro-inline-input">
        <input type="number" id="staff-max-consecutive" class="input-full" min="1" max="31" step="1" value="6">
        <span>j</span>
      </div>
      <small class="staff-pro-help">iCHEF applique aussi les limites légales/conventionnelles avant publication.</small>
    </div>
  </div>

  <div id="staff-legal-checklist" class="staff-pro-checklist">
    <div class="staff-pro-check"><i></i><span>Référentiel pays / convention</span><b>À vérifier</b></div>
    <div class="staff-pro-check"><i></i><span>Données contrat indispensables</span><b>À vérifier</b></div>
    <div class="staff-pro-check"><i></i><span>Droits vacances / fériés séparés</span><b>À vérifier</b></div>
    <div class="staff-pro-check"><i></i><span>Repos interne ≥ minimum légal</span><b>À vérifier</b></div>
  </div>

  <div class="staff-pro-legal-disclaimer">
    <strong>Important</strong>
    <span>Le contrôle iCHEF est une assistance opérationnelle fondée sur le référentiel configuré. Il ne remplace pas la qualification juridique d’un accord d’entreprise, d’une clause contractuelle, d’une dérogation ou d’une situation individuelle non renseignée.</span>
  </div>
</section>

<div class="toggle-row staff-pro-active">
  <div>
    <strong style="color:#fff;font-size:.9rem;">Collaborateur actif</strong>
    <div style="font-size:.75rem;color:var(--text-muted);">Décochez lorsque le collaborateur ne doit plus être planifié. L’historique RH reste conservé.</div>
  </div>
  <label class="switch"><input type="checkbox" id="staff-active" checked><span class="slider"></span></label>
</div>
</div>
<div style="display:flex; justify-content:space-between; margin-top:20px; padding-top:15px; border-top:1px solid var(--border);">
<button class="btn-outline" style="border-color: var(--danger); color: var(--danger);" onclick="deleteStaff()">Supprimer</button>
<div style="display:flex; gap:10px;">
<button class="btn-outline" onclick="closeModals()">Annuler</button>
<button class="btn-save-green" onclick="saveStaff()">ENREGISTRER</button>
</div>
</div>
</div>
</div>
<div class="modal" id="ia-predictions-modal">
<div class="modal-content" style="max-width: 1380px; width: 97%; max-height:94vh; overflow-y:auto;">
<div class="header" style="padding-bottom:15px; margin-bottom:20px;">
<div>
<h3 style="color:var(--gold);margin:0;text-transform:uppercase;letter-spacing:1px;">
                        ASSISTANCE PLANNING INTELLIGENTE
</h3>
<div id="assistant-month-title" style="color:var(--text-muted);font-size:0.8rem;margin-top:6px;"></div>
</div>
<button class="btn-outline" style="border:none;" onclick="closeModals()">FERMER</button>
</div>
<div style="background:rgba(212,175,55,.04);border:1px solid var(--gold);border-radius:12px;padding:16px;margin-bottom:18px;">
<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
<div>
<div style="color:var(--gold);font-weight:900;letter-spacing:1px;">PLANIFICATION AUTOMATIQUE iCHEF</div>
<div style="color:var(--text-muted);font-size:.73rem;margin-top:5px;line-height:1.5;">
                            Contrats + compétences + disponibilités + congés + récupération + repos + affluence + réservations + Anti-Rush + coûts + équité des services.
</div>
</div>
<div style="display:flex;gap:8px;flex-wrap:wrap;">
<button id="assistant-analyse-btn" class="btn-outline" onclick="generateIAPrediction()">1. ANALYSER</button>
<button id="assistant-off-btn" class="btn-outline" style="border-color:#c49a52;color:#e6c47a;" onclick="generateAssistantDayOffSuggestions()">IA · PROPOSER JOURS OFF</button>
<button id="assistant-generate-btn" class="btn-save-green" onclick="generateAutomaticPlanning()">2. GÉNÉRER LE PLANNING</button>
<button id="assistant-apply-btn" class="btn-outline" style="border-color:var(--success);color:var(--success);" onclick="applyAutomaticPlanning()" disabled>3. APPLIQUER LE PLANNING</button>
</div>
</div>
<div style="color:var(--text-muted);font-size:.68rem;line-height:1.45;margin-top:10px;">
                    Le planning officiel n'est jamais modifié pendant l'analyse. Seul le bouton APPLIQUER valide la proposition dans la matrice.
</div>
</div>
<div style="display:grid;grid-template-columns:1.08fr 1fr;gap:18px;">
<div style="display:flex;flex-direction:column;gap:18px;">
<div style="background:rgba(0,0,0,0.45);border:1px solid var(--border);border-radius:12px;padding:18px;">
<div style="color:var(--text-main);font-weight:900;letter-spacing:1px;">ÉQUILIBRE DES CONTRATS</div>
<div style="color:var(--text-muted);font-size:0.75rem;margin-top:5px;">
                            Objectif calculé à partir du contrat et ajusté selon les indisponibilités / absences enregistrées.
</div>
<div id="assistant-global-summary" style="display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:10px;margin-top:16px;"></div>
</div>
<div class="rh-section v160-params-section">
<div class="rh-section-title">PARAMÈTRES DE PLANIFICATION</div>
<div class="v160-hero">
<div class="v160-hero-icon">⚙</div>
<div class="v160-hero-copy">
<strong>ÉQUILIBRE &amp; PARAMÈTRES DE PLANIFICATION</strong>
<span>Configurez ici tous les critères utilisés par iCHEF pour générer un planning équilibré et réaliste.</span>
</div>
<button class="v160-recommended" type="button"
            onclick="if(typeof refreshRhServiceStrategyAdvice==='function'){refreshRhServiceStrategyAdvice();} if(typeof showToast==='function'){showToast('Recommandations iCHEF actualisées');}">
      VALEURS RECOMMANDÉES
</button>
</div>
<div class="v160-grid">
<!-- 1. ACTIVITÉ, QUALITÉ & BUDGET -->
<section class="v160-card v160-card-activity v170-activity-card">
<div class="v160-card-head">
<span class="v160-number">1</span>
<div>
<strong>ACTIVITÉ, QUALITÉ &amp; BUDGET</strong>
<small>La caisse alimente iCHEF avec l’activité réelle avant toute optimisation RH.</small>
</div>
</div>
<div class="v170-cash-head">
<div>
<strong>ACTIVITÉ CAISSE iCHEF</strong>
<small id="rh-cash-period-v170">Mois sélectionné</small>
</div>
<span id="rh-cash-status-v170" class="v170-cash-status" data-state="waiting">
          CAISSE EN ATTENTE
</span>
</div>
<div class="v170-cash-metrics">
<div class="v170-metric">
<span>CA encaissé</span>
<strong id="rh-cash-ca-v170">—</strong>
</div>
<div class="v170-metric">
<span>Prévision iCHEF</span>
<strong id="rh-cash-forecast-v170">—</strong>
</div>
<div class="v170-metric">
<span>Tickets</span>
<strong id="rh-cash-tickets-v170">—</strong>
</div>
<div class="v170-metric">
<span>Couverts</span>
<strong id="rh-cash-covers-v170">—</strong>
</div>
<div class="v170-metric">
<span>Ticket moyen</span>
<strong id="rh-cash-average-v170">—</strong>
</div>
<div class="v170-metric">
<span>Pic horaire</span>
<strong id="rh-cash-peak-v170">—</strong>
</div>
</div>
<div class="v160-fields v170-economic-fields">
<div class="input-group">
<label>Budget main-d'œuvre cible (% CA)</label>
<input id="rh-setting-labor-budget" class="input-full" type="number" min="0" max="100" step="0.5" value="25">
</div>
<div class="input-group">
<label>Niveau de service souhaité</label>
<select id="rh-setting-service-level" class="input-full">
<option value="standard">Standard</option>
<option value="reinforced">Renforcé</option>
<option value="premium">Premium</option>
<option value="excellence">Excellence</option>
</select>
</div>
<div class="input-group">
<label>Priorité de planification</label>
<select id="rh-setting-planning-priority" class="input-full">
<option value="balanced">Équilibre qualité / coût</option>
<option value="quality">Qualité prioritaire</option>
<option value="coverage">Couverture maximale</option>
<option value="cost">Coût RH maîtrisé</option>
</select>
</div>
<div class="input-group">
<label>Devise</label>
<select id="rh-setting-currency" class="input-full">
<option value="CHF">CHF</option>
<option value="EUR">€</option>
</select>
</div>
</div>
<div class="v170-budget-line">
<div>
<span>Budget RH cible calculé</span>
<small>Prévision CA × pourcentage main-d’œuvre</small>
</div>
<strong id="rh-cash-budget-v170">—</strong>
</div>
<label class="v171-forecast-switch">
<span>
<strong>Utiliser les prévisions iCHEF</strong>
<small>Historique caisse, saisonnalité et activité réelle pour anticiper les besoins.</small>
</span>
<input id="rh-setting-use-cash-forecast" type="checkbox" checked>
</label>
<div class="v160-note">
        iCHEF ne choisit jamais simplement la personne la moins chère : compétences, niveau de responsabilité, qualité de service, charge individuelle, contrats et règles légales restent prioritaires.
</div>
</section>
<!-- 2. COUVERTURE -->
<section class="v160-card v160-card-team v169-team-card">
<div class="v160-card-head">
<span class="v160-number">2</span>
<div>
<strong>PROFIL &amp; BRIGADE DE L’ÉTABLISSEMENT</strong>
<small>Du kiosque au palace : iCHEF charge la brigade adaptée à votre activité.</small>
</div>
</div>
<div class="v160-fields">
<div class="v171-profile-picker">
<div class="v171-profile-picker-head">
<div>
<strong>TYPE D’ÉTABLISSEMENT</strong>
<small>Sélectionnez le profil le plus proche. La brigade reste entièrement personnalisable.</small>
</div>
<button id="v169-apply-profile" type="button" class="v169-apply-profile">
              APPLIQUER LA BRIGADE
</button>
</div>
<div id="v171-profile-strip" class="v171-profile-strip"></div>
<select id="rh-setting-establishment-profile"
                  class="v171-hidden-select"
                  aria-label="Catégorie d’établissement"
                  aria-hidden="true"
                  tabindex="-1"
                  hidden>
<option value="kiosk">Kiosque / petite vente</option>
<option value="snack">Snack / petite restauration</option>
<option value="cafe_bar">Café / bar</option>
<option value="small_restaurant">Petit restaurant</option>
<option value="restaurant">Restaurant classique</option>
<option value="high_capacity_restaurant">Restaurant haute capacité</option>
<option value="large_brasserie">Grande brasserie</option>
<option value="gastronomic">Restaurant gastronomique</option>
<option value="hotel_no_restaurant">Hôtel sans restaurant</option>
<option value="hotel_restaurant">Hôtel avec restaurant</option>
<option value="hotel_4_5">Hôtel 4★ / 5★</option>
<option value="palace">Palace / très grande brigade</option>
<option value="custom">Personnalisé</option>
</select>
</div>
<div class="v169-profile-actions v171-profile-summary-row">
<div id="v169-profile-summary" class="v169-profile-summary">
            Sélectionnez la catégorie correspondant à l’établissement.
</div>
</div>
<div class="v171-brigade-title-row">
<strong id="v171-brigade-title">BRIGADE SUGGÉRÉE</strong>
<span>Activez les métiers présents et indiquez l’effectif de référence.</span>
</div>
<div id="v169-brigade-container" class="v169-brigade-container"></div>
<details class="v169-ratios">
<summary>RATIOS PAR DÉFAUT · SECOURS</summary>
<div class="v179-ratio-default-note">
            Chaque métier actif possède maintenant son propre ratio directement dans sa brigade.
            Ces valeurs restent uniquement comme secours. Apprenti et Extra n’ont volontairement aucun ratio.
</div>
<div class="v169-ratio-grid">
<div class="input-group">
<label>1 serveur / X couverts</label>
<input id="rh-setting-server-ratio" class="input-full" type="number" min="1" max="200" step="1" value="25">
</div>
<div class="input-group">
<label>1 cuisine / X couverts</label>
<input id="rh-setting-kitchen-ratio" class="input-full" type="number" min="1" max="300" step="1" value="35">
</div>
<div class="input-group">
<label>1 bar / X couverts</label>
<input id="rh-setting-bar-ratio" class="input-full" type="number" min="1" max="300" step="1" value="50">
</div>
<div class="input-group">
<label>Minimum cuisine qualifiée</label>
<input id="rh-setting-kitchen-min" class="input-full" type="number" min="1" max="20" step="1" value="1">
</div>
</div>
</details>
</div>
<div class="v160-note">
        La catégorie charge une brigade recommandée. Chaque métier reste activable ou désactivable par la Direction. iCHEF utilise ensuite les métiers actifs, les compétences et les contrats pour contrôler la couverture.
</div>
</section>
<!-- 3. HORAIRES -->
<section class="v160-card v160-card-service">
<div class="v160-card-head">
<span class="v160-number">3</span>
<div>
<strong>HORAIRES &amp; SERVICES</strong>
<small>Plages horaires et organisation des services.</small>
</div>
</div>
<div class="v160-fields">
<div class="v166-work-row">
<label>Travail · midi</label>
<input id="rh-setting-lunch-work-start" class="input-full" type="time" value="10:00" aria-label="Début du travail midi">
<span>→</span>
<input id="rh-setting-lunch-work-end" class="input-full" type="time" value="14:45" aria-label="Fin du travail midi">
</div>
<div class="v160-time-row">
<label>Service · midi</label>
<input id="rh-setting-lunch-start" class="input-full" type="time" value="10:00" aria-label="Début du service midi">
<span>→</span>
<input id="rh-setting-lunch-end" class="input-full" type="time" value="14:45" aria-label="Fin du service midi">
</div>
<div class="v166-work-row">
<label>Travail · soir</label>
<input id="rh-setting-dinner-work-start" class="input-full" type="time" value="18:00" aria-label="Début du travail soir">
<span>→</span>
<input id="rh-setting-dinner-work-end" class="input-full" type="time" value="22:45" aria-label="Fin du travail soir">
</div>
<div class="v160-time-row">
<label>Service · soir</label>
<input id="rh-setting-dinner-start" class="input-full" type="time" value="18:00" aria-label="Début du service soir">
<span>→</span>
<input id="rh-setting-dinner-end" class="input-full" type="time" value="22:45" aria-label="Fin du service soir">
</div>
<div class="v168-service-days">
<div class="v168-service-days-title">SERVICES OUVERTS PAR JOUR</div>
<div class="v168-service-week-grid">
<div class="v168-week-label"></div>
<div class="v168-day-head">LUN</div>
<div class="v168-day-head">MAR</div>
<div class="v168-day-head">MER</div>
<div class="v168-day-head">JEU</div>
<div class="v168-day-head">VEN</div>
<div class="v168-day-head">SAM</div>
<div class="v168-day-head">DIM</div>
<div class="v168-week-label">MIDI</div>
<label><input type="checkbox" data-v168-service-day="1" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="2" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="3" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="4" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="5" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="6" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="0" data-v168-service="lunch" checked></label>
<div class="v168-week-label">SOIR</div>
<label><input type="checkbox" data-v168-service-day="1" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="2" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="3" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="4" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="5" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="6" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="0" data-v168-service="dinner" checked></label>
</div>
<div class="v168-service-days-help">
            Choisissez MIDI et/ou SOIR pour chaque jour. Si les deux sont décochés, aucun service n’est planifié ce jour-là.
</div>
</div>
<div class="input-group">
<label>Pause journée complète (min)</label>
<input id="rh-setting-full-pause" class="input-full" type="number" min="0" max="240" step="5" value="30">
</div>
<label class="v160-toggle-row">
<span>Service continu</span>
<input id="rh-setting-service-continuous" type="checkbox" checked>
</label>
<label class="v160-toggle-row">
<span>Service coupé</span>
<input id="rh-setting-service-split" type="checkbox" checked>
</label>
</div>
<div class="v171-load-panel">
<div class="v171-load-head">
<div>
<strong>CHARGE PRÉVUE</strong>
<small>Profil moyen par jour calculé à partir de l’activité caisse.</small>
</div>
<span id="v171-load-source">CAISSE iCHEF</span>
</div>
<div id="v171-week-load-bars" class="v171-week-load-bars">
<div data-day="1"><span class="v171-bar-value">—</span><i></i><b>LUN</b></div>
<div data-day="2"><span class="v171-bar-value">—</span><i></i><b>MAR</b></div>
<div data-day="3"><span class="v171-bar-value">—</span><i></i><b>MER</b></div>
<div data-day="4"><span class="v171-bar-value">—</span><i></i><b>JEU</b></div>
<div data-day="5"><span class="v171-bar-value">—</span><i></i><b>VEN</b></div>
<div data-day="6"><span class="v171-bar-value">—</span><i></i><b>SAM</b></div>
<div data-day="0"><span class="v171-bar-value">—</span><i></i><b>DIM</b></div>
</div>
</div>
<div class="v160-note">
        Les heures de travail correspondent à la prise et à la fin de poste réelles du collaborateur. Les heures de service correspondent uniquement à la période de service aux clients. iCHEF calcule les heures planifiées et les repos avec le début et la fin du travail.
</div>
</section>
<!-- 4. AUTOMATISATION -->
<section class="v160-card v160-card-auto">
<div class="v160-card-head">
<span class="v160-number">4</span>
<div>
<strong>PUBLICATION &amp; AUTOMATISATION</strong>
<small>Validation et publication du planning.</small>
</div>
</div>
<div class="v160-fields">
<div class="input-group">
<label>État du planning</label>
<select id="rh-setting-planning-status" class="input-full">
<option value="draft">Brouillon</option>
<option value="published">Publié</option>
<option value="locked">Clôturé / verrouillé</option>
</select>
</div>
<div class="input-group">
<label>Relève iCHEF automatique</label>
<select id="rh-setting-ai-takeover" class="input-full">
<option value="true">Activée · publication automatique</option>
<option value="false">Désactivée</option>
</select>
</div>
<div class="input-group">
<label>Délai avant relève (heures)</label>
<input id="rh-setting-ai-takeover-hours" class="input-full" type="number" min="6" max="168" step="1" value="48">
</div>
<label class="v160-toggle-row">
<span>Respecter les horaires déjà saisis</span>
<input id="rh-setting-preserve-existing" type="checkbox" checked>
</label>
<label class="v160-toggle-row">
<span>Ne jamais modifier les jours passés</span>
<input id="rh-setting-preserve-past" type="checkbox" checked>
</label>
</div>
<div class="v160-note">
        Le planning reste une proposition jusqu’à sa validation ou sa publication selon vos réglages.
</div>
</section>
<!-- 5. FERMETURES & IMPRÉVUS -->
<section class="v160-card v160-card-operations">
<div class="v160-card-head">
<span class="v160-number">5</span>
<div>
<strong>FERMETURES &amp; IMPRÉVUS</strong>
<small>Jours fermés et gestion des situations de dernière minute.</small>
</div>
</div>
<div class="v135-closure-box">
<div class="v135-closure-head">
<div>
<strong>JOURS FERMÉS RÉGULIERS</strong>
<small>Jour fermé = aucun service et aucun staff planifié.</small>
</div>
</div>
<div class="v135-weekdays">
<label><input type="checkbox" data-v135-closed-weekday="1"><span>LUN</span></label>
<label><input type="checkbox" data-v135-closed-weekday="2"><span>MAR</span></label>
<label><input type="checkbox" data-v135-closed-weekday="3"><span>MER</span></label>
<label><input type="checkbox" data-v135-closed-weekday="4"><span>JEU</span></label>
<label><input type="checkbox" data-v135-closed-weekday="5"><span>VEN</span></label>
<label><input type="checkbox" data-v135-closed-weekday="6"><span>SAM</span></label>
<label><input type="checkbox" data-v135-closed-weekday="0"><span>DIM</span></label>
</div>
<div class="v135-exception-row">
<div>
<strong>Fermetures exceptionnelles</strong>
<small>Dates séparées par une virgule.</small>
</div>
<input id="rh-setting-exceptional-closures" class="input-full" type="text" placeholder="2026-12-24, 2026-12-25">
</div>
</div>
<div class="input-group v160-events">
<label>Événements / contexte du mois</label>
<textarea id="rh-setting-events" class="input-full" placeholder="Ex: mariage, festival local, terrasse ouverte..."></textarea>
</div>
<label class="v160-toggle-row">
<span>Cuisine obligatoire si service ouvert</span>
<input id="rh-setting-kitchen-critical" type="checkbox" checked>
</label>
<label class="v160-toggle-row">
<span>Optimiser le choix du staff</span>
<input id="rh-setting-optimize-staff" type="checkbox" checked>
</label>
<label class="v160-toggle-row">
<span>Conseil manager automatique</span>
<input id="rh-setting-manager-advisor" type="checkbox" checked>
</label>
<!-- Ancre conservée pour les fonctions V132/V134 -->
<div class="v132-service-mode-box v160-system-anchor">
<div id="v132-manager-advice" class="v132-manager-advice">
<div class="v132-manager-advice-head">
<div>
<strong>CONSEIL iCHEF AU MANAGER</strong>
<small id="v132-advice-basis">Analyse des données disponibles…</small>
</div>
<button id="v132-refresh-advice" type="button">ACTUALISER</button>
</div>
<div id="v132-advice-summary" class="v132-advice-summary"></div>
<div id="v132-advice-weekdays" class="v132-advice-weekdays"></div>
</div>
</div>
</section>
<!-- 6. DROIT DU TRAVAIL -->
<section class="v160-card v160-card-legal">
<div class="v160-card-head">
<span class="v160-number">6</span>
<div>
<strong>DROIT DU TRAVAIL &amp; CONFORMITÉ</strong>
<small>Règles légales et conventions collectives applicables.</small>
</div>
</div>
<div class="v160-fields">
<div class="input-group v185-auto-country-row">
<label>Pays / droit applicable · automatique</label>
<div class="v185-country-control">
<select id="rh-setting-legal-country" class="input-full" disabled aria-disabled="true">
<option value="CH">Suisse · CCNT + Loi sur le travail</option>
<option value="FR">France · HCR + Code du travail</option>
</select>
<span id="v185-country-auto-badge" class="v185-country-auto-badge">DÉTECTION CLIENT…</span>
</div>
</div>
<div class="input-group">
<label>Type d'établissement</label>
<select id="rh-setting-legal-establishment" class="input-full"></select>
</div>
<div id="v185-legal-sources" class="v185-legal-sources">
<div class="v185-legal-sources-head">
<div>
<b>RÉFÉRENCES JURIDIQUES UTILISÉES PAR iCHEF</b>
<span id="v185-legal-source-country">Détection du pays client…</span>
</div>
<span id="v185-legal-source-date">Référentiel · 28/09/2026</span>
</div>
<div id="v185-legal-source-list" class="v185-legal-source-list"></div>
<div id="v185-legal-detection-source" class="v185-legal-detection-source"></div>
</div>
<div class="v160-legal-status-row">
<span id="v142-legal-status" class="v142-legal-badge">SUISSE · CCNT + LTr + OLT 1/2</span>
<span class="v160-strict">CONTRÔLES LÉGAUX BLOQUANTS AVANT PUBLICATION</span>
<input id="rh-setting-legal-enforcement" type="checkbox" checked disabled hidden>
</div>
<div id="v142-legal-rules" class="v142-legal-rules v144-rule-grid"></div>
<div class="v193-legal-assurance-note">
  <div class="v193-legal-assurance-icon">✓</div>
  <div>
    <strong>ASSISTANCE DE CONFORMITÉ iCHEF</strong>
    <span>iCHEF applique les règles légales et conventionnelles configurées avant l’optimisation et la publication. Les accords d’entreprise, clauses individuelles, dérogations et situations particulières doivent être renseignés pour que le contrôle soit pertinent.</span>
  </div>
  <span class="v193-legal-refdate">Référentiel vérifié · 29/09/2026</span>
</div>
<div id="v180-swiss-legal-options" class="v180-swiss-legal-options">
<label class="v180-legal-option">
<span>
<b>RÉGIME EXCEPTIONNEL 7 JOURS</b>
<small>Autoriser uniquement si 9 h/jour max., repos de 83 h immédiatement après le 7e jour et moyenne de 50 h max. sur 2 semaines.</small>
</span>
<input id="rh-setting-ch-seven-day-exception" type="checkbox">
</label>
<div class="v180-legal-reference">
            Référence moteur : <strong>CH · CCNT 2026 + LTr + OLT 1/2</strong>
<span>Contrôles automatiques appliqués avant publication.</span>
</div>
</div>
<div id="v181-france-legal-options" class="v181-france-legal-options" hidden>
<div class="input-group">
<label>Organisation du temps de travail</label>
<select id="rh-setting-fr-worktime-mode" class="input-full">
<option value="weekly">Hebdomadaire HCR · 39 h</option>
<option value="annualized">Aménagement &gt; 4 semaines · référence 1 607 h</option>
</select>
</div>
<label class="v181-legal-option">
<span>
<b>ACCORD / PÉRIODE DE RÉFÉRENCE VALIDÉS</b>
<small>À confirmer si l’établissement aménage le temps de travail sur une période supérieure à 4 semaines.</small>
</span>
<input id="rh-setting-fr-annualization-validated" type="checkbox">
</label>
<label class="v181-legal-option">
<span>
<b>PRÉVENANCE DU PLANNING VALIDÉE</b>
<small>En aménagement HCR : horaire prévisionnel communiqué 15 jours à l’avance ; modification normalement au moins 8 jours à l’avance, sauf circonstance exceptionnelle documentée.</small>
</span>
<input id="rh-setting-fr-notice-validated" type="checkbox">
</label>
<div class="v181-legal-reference">
            Référence moteur : <strong>FR · HCR IDCC 1979 + Code du travail · 2026</strong>
<span>Contrôles automatiques avant optimisation et publication.</span>
</div>
</div>
<div id="v180-swiss-status-rules" class="v146-status-rules v180-status-rules">
<div class="v146-rule-card">
<b>2 JOURS DE REPOS / SEMAINE</b>
<span>Au moins 1 jour entier. Les 7 jours consécutifs ne sont admis que sous les conditions légales contrôlées.</span>
</div>
<div class="v146-rule-card">
<b>REPOS QUOTIDIEN</b>
<span>11 h consécutives par défaut. Les jeunes travailleurs bénéficient d’au moins 12 h.</span>
</div>
<div class="v146-rule-card">
<b>PAUSES LTr</b>
<span>15 min après plus de 5,5 h · 30 min après plus de 7 h · 60 min après plus de 9 h.</span>
</div>
<div class="v146-rule-card">
<b>OFF ≠ VACANCES ≠ FÉRIÉ</b>
<span>Les différents avoirs restent séparés et ne sont jamais débités deux fois.</span>
</div>
<div class="v146-rule-card">
<b>VACANCES CCNT</b>
<span>5 semaines / an, soit 35 jours civils · 2,92 jours par mois.</span>
</div>
<div class="v146-rule-card">
<b>JOURS FÉRIÉS CCNT</b>
<span>6 jours payés par an · 0,5 jour par mois.</span>
</div>
<div class="v146-rule-card">
<b>POINTAGE & CONTRÔLE</b>
<span>Temps de travail et jours de repos enregistrés ; validation au moins mensuelle.</span>
</div>
<div class="v146-rule-card">
<b>PROTECTIONS SPÉCIALES</b>
<span>Jeunes, apprentis, grossesse, maternité/allaitement et travail de nuit contrôlés séparément.</span>
</div>
</div>
<div id="v181-france-status-rules" class="v146-status-rules v180-status-rules" hidden>
<div class="v146-rule-card"><b>35 H LÉGALES · 39 H HCR</b><span>Les heures au-delà de 35 h sont supplémentaires. Référence HCR habituelle : 39 h.</span></div>
<div class="v146-rule-card"><b>HEURES SUPPLÉMENTAIRES HCR</b><span>36e–39e : +10 % · 40e–43e : +20 % · 44e et suivantes : +50 %.</span></div>
<div class="v146-rule-card"><b>MAXIMUM HEBDOMADAIRE</b><span>48 h sur une semaine · 46 h de moyenne sur 12 semaines dans le régime HCR applicable.</span></div>
<div class="v146-rule-card"><b>MAXIMUM JOURNALIER HCR</b><span>Admin hors site 10 h · cuisine 11 h · autre personnel 11 h 30 · réception / veilleur 12 h.</span></div>
<div class="v146-rule-card"><b>REPOS QUOTIDIEN</b><span>11 h consécutives pour un adulte. Jeune : 12 h minimum, 14 h s’il a moins de 16 ans.</span></div>
<div class="v146-rule-card"><b>REPOS HEBDOMADAIRE HCR</b><span>2 jours de repos. Jamais plus de 6 jours de travail dans la semaine. Un jour de repos isolé représente au moins 35 h consécutives.</span></div>
<div class="v146-rule-card"><b>PAUSE</b><span>20 minutes consécutives dès que le temps de travail quotidien atteint 6 h.</span></div>
<div class="v146-rule-card"><b>TRAVAIL DE NUIT HCR</b><span>Plage 22 h–07 h. Travailleurs de nuit : moyenne 44 h / 12 semaines et contreparties à suivre.</span></div>
<div class="v146-rule-card"><b>CONGÉS PAYÉS</b><span>2,5 jours ouvrables / mois, jusqu’à 30 jours. Maladie non professionnelle : acquisition légale spécifique à suivre.</span></div>
<div class="v146-rule-card"><b>JOURS FÉRIÉS HCR</b><span>Après 1 an d’ancienneté : régime HCR de 10 jours fériés en plus du 1er Mai, dont 6 garantis, sous conditions conventionnelles.</span></div>
<div class="v146-rule-card"><b>JEUNES & APPRENTIS</b><span>Moins de 18 ans : 8 h/j · 35 h/sem. Nuit interdite sauf dérogation HCR documentée pour certains 16–17 ans.</span></div>
<div class="v146-rule-card"><b>MATERNITÉ / ALLAITEMENT</b><span>6 semaines après l’accouchement : emploi interdit. Grossesse + nuit : affectation de jour selon demande / avis médical. Allaitement : temps dédié.</span></div>
<div class="v146-rule-card"><b>POINTAGE HCR</b><span>Début, fin, pauses et durée suivis. Les décomptes de temps restent disponibles pour contrôle.</span></div>
<div class="v146-rule-card"><b>AMÉNAGEMENT DU TEMPS</b><span>Mode supérieur à 4 semaines : période de référence et prévenance doivent être validées avant publication.</span></div>
</div>
</div>
<div class="v160-note">
        Les contrôles juridiques sont appliqués avant l’optimisation et avant la publication du planning. Une règle de coût ou de productivité ne peut jamais contourner un blocage légal.
</div>
</section>
</div>
<div class="v160-footer">
<div class="v160-footer-left">
<button class="btn-outline" type="button"
              onclick="if(typeof hydrateRhSettingsForm==='function'){hydrateRhSettingsForm();} if(typeof refreshRhServiceStrategyAdvice==='function'){refreshRhServiceStrategyAdvice();}">
        RÉINITIALISER
</button>
<button class="btn-outline" type="button" onclick="exportPayrollCsv()">EXPORT PAIE CSV</button>
</div>
<button class="v160-save" type="button" onclick="saveRhPlanningSettings()">
      ENREGISTRER LES PARAMÈTRES
</button>
</div>
</div>
<div style="background:rgba(0,0,0,0.45);border:1px solid var(--border);border-radius:12px;padding:18px;">
<div style="color:var(--text-main);font-weight:900;letter-spacing:1px;margin-bottom:12px;">COLLABORATEURS</div>
<div id="pred-staff-list" style="display:flex;flex-direction:column;gap:10px;max-height:450px;overflow-y:auto;"></div>
</div>
</div>
<div style="display:flex;flex-direction:column;gap:18px;">
<div style="background:rgba(56,189,248,0.04);border:1px solid var(--cyan);border-radius:12px;padding:18px;">
<div style="color:var(--cyan);font-weight:900;letter-spacing:1px;margin-bottom:10px;">INFLUENCE DU RESTAURANT</div>
<div id="assistant-restaurant-influence" style="color:var(--text-main);font-size:0.88rem;line-height:1.55;">
                            L'assistance croise contrats, réservations, couverts, historique, événements et Anti-Rush.
</div>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
<div style="background:rgba(212,175,55,0.04);border:1px solid var(--gold);border-radius:12px;padding:16px;">
<div style="color:var(--gold);font-weight:900;font-size:0.82rem;letter-spacing:1px;margin-bottom:9px;">JOURS À RENFORCER</div>
<ul id="ia-rush-periods" style="color:var(--text-main);font-size:0.82rem;line-height:1.55;margin:0;padding-left:18px;"><li>En attente d'analyse.</li></ul>
</div>
<div style="background:rgba(16,185,129,0.04);border:1px solid var(--success);border-radius:12px;padding:16px;">
<div style="color:var(--success);font-weight:900;font-size:0.82rem;letter-spacing:1px;margin-bottom:9px;">JOURS PLUS CALMES</div>
<ul id="ia-dead-periods" style="color:var(--text-main);font-size:0.82rem;line-height:1.55;margin:0;padding-left:18px;"><li>En attente d'analyse.</li></ul>
</div>
</div>
<div id="assistant-day-off-panel" style="background:#121619;border:1px solid #3f4a50;border-radius:12px;padding:16px;">
<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
<div>
<div style="color:#e6c47a;font-weight:900;font-size:0.82rem;letter-spacing:1px;">JOURS OFF RECOMMANDÉS PAR iCHEF</div>
<div style="color:var(--text-muted);font-size:.70rem;line-height:1.45;margin-top:5px;">
                                    Suggestions calculées selon l'activité, le contrat, les jours consécutifs et la couverture de l'équipe. Aucune modification sans validation Direction.
</div>
</div>
<button class="btn-outline" style="border-color:#6f7c82;color:#d7dde0;" onclick="generateAssistantDayOffSuggestions()">ACTUALISER</button>
</div>
<div id="assistant-day-off-summary" style="color:#aeb8bd;font-size:.72rem;margin-top:12px;">Cliquez sur « IA · PROPOSER JOURS OFF ».</div>
<div id="assistant-day-off-list" style="display:flex;flex-direction:column;gap:8px;margin-top:12px;"></div>
</div>
<div style="background:rgba(168,85,247,0.04);border:1px solid var(--purple);border-radius:12px;padding:16px;">
<div style="color:var(--purple);font-weight:900;font-size:0.82rem;letter-spacing:1px;margin-bottom:9px;">CONGÉS, ABSENCES ET RÉCUPÉRATION</div>
<div id="ia-vacations" style="color:var(--text-main);font-size:0.86rem;line-height:1.55;">Les congés et absences enregistrés seront intégrés à l'analyse.</div>
</div>
<div style="background:rgba(239,68,68,0.04);border:1px solid var(--alert);border-radius:12px;padding:16px;">
<div style="color:var(--alert);font-weight:900;font-size:0.82rem;letter-spacing:1px;margin-bottom:9px;">ALERTES ET RECOMMANDATIONS</div>
<div id="ia-hiring" style="color:var(--text-main);font-size:0.86rem;line-height:1.55;white-space:pre-line;">Aucune alerte pour le moment.</div>
</div>
<div class="rh-section">
<div class="rh-section-title">PROPOSITION DE PLANNING</div>
<div id="ia-planning-draft-summary" class="rh-detail-grid" style="margin-bottom:12px;"></div>
<div id="ia-planning-draft-warnings" style="color:var(--text-muted);font-size:.72rem;line-height:1.5;margin-bottom:10px;">Cliquez sur GÉNÉRER LE PLANNING.</div>
<div id="ia-planning-preview" style="overflow:auto;max-height:420px;border:1px solid var(--border);border-radius:8px;"></div>
</div>
<div style="color:var(--text-muted);font-size:0.7rem;line-height:1.45;">
                        La proposition tient compte des paramètres enregistrés. L'établissement reste décisionnaire et doit vérifier les obligations légales / conventionnelles applicables avant publication.
</div>
</div>
</div>
</div>
</div>
<div class="modal" id="staff-detail-modal">
<div class="modal-content" style="max-width:1280px;width:96%;max-height:92vh;overflow-y:auto;">
<div class="header" style="padding-bottom:14px;margin-bottom:16px;">
<div>
<h3 id="staff-detail-title" style="margin:0;color:var(--gold);text-transform:uppercase;">COLLABORATEUR</h3>
<div id="staff-detail-subtitle" style="color:var(--text-muted);font-size:.75rem;margin-top:5px;"></div>
</div>
<button class="btn-outline" style="border:none;" onclick="closeModals()">FERMER</button>
</div>
<div id="staff-detail-stats" class="rh-detail-grid"></div>
<div style="display:grid;grid-template-columns:1.35fr .65fr;gap:14px;margin-top:14px;">
<div class="rh-section">
<div class="rh-section-title">PLANNING DU MOIS — PLANIFIÉ / EFFECTUÉ</div>
<div style="max-height:390px;overflow:auto;">
<table class="rh-mini-table">
<thead>
<tr>
<th>Jour</th>
<th>Statut</th>
<th>Planning</th>
<th>Planifié</th>
<th>Pointé</th>
<th>Photos</th>
<th>Écart</th>
<th>Contrôle</th>
</tr>
</thead>
<tbody id="staff-detail-planning-body"></tbody>
</table>
</div>
</div>
<div style="display:flex;flex-direction:column;gap:14px;">
<div class="rh-section">
<div class="rh-section-title">PROFIL & COMPÉTENCES</div>
<div id="staff-detail-profile" style="color:var(--text-main);font-size:.8rem;line-height:1.6;"></div>
</div>
<div class="rh-section">
<div class="rh-section-title">CONGÉS / ABSENCES</div>
<div id="staff-detail-leaves" style="color:var(--text-main);font-size:.8rem;line-height:1.6;"></div>
</div>
<div class="rh-section">
<div class="rh-section-title">DERNIÈRES MODIFICATIONS</div>
<div id="staff-detail-history" style="color:var(--text-main);font-size:.76rem;line-height:1.55;max-height:170px;overflow:auto;"></div>
</div>
</div>
</div>
<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:15px;">
<button class="btn-outline" id="staff-detail-edit-btn">ÉDITER LA FICHE</button>
<button class="btn-save-green" id="staff-detail-planning-btn">OUVRIR LE PLANNING DÉTAILLÉ</button>
</div>
</div>
</div>
<div class="modal" id="timesheet-correction-modal-v97">
<div class="modal-content" style="max-width:720px;width:96%;">
<div class="header" style="padding-bottom:12px;margin-bottom:14px;">
<div>
<h3 id="timesheet-correction-title-v97" style="margin:0;color:var(--gold);">CORRECTION DU POINTAGE</h3>
<div id="timesheet-correction-subtitle-v97" style="color:var(--text-muted);font-size:.72rem;margin-top:4px;"></div>
</div>
<button type="button" class="btn-outline" style="border:none;" onclick="closeTimesheetCorrectionV97()">FERMER</button>
</div>
<div id="timesheet-correction-lock-v97" class="rh-correct-v97-warning" style="display:none;margin-bottom:11px;">
                Cette feuille était clôturée. La correction Direction la repassera automatiquement « À vérifier » afin de conserver une trace contrôlable.
</div>
<div class="rh-correct-v97-grid">
<div class="rh-detail-stat">
<div class="lbl">Planning prévu</div>
<div class="val" id="timesheet-correction-planned-v97">-</div>
</div>
<div class="rh-detail-stat">
<div class="lbl">Pointé / valeur actuelle</div>
<div class="val" id="timesheet-correction-current-v97">0.0 h</div>
</div>
</div>
<div class="input-group" style="margin-top:12px;">
<label>PREUVES PHOTO DE LA JOURNÉE</label>
<div id="timesheet-correction-photos-v97" class="rh-correct-v97-proof"></div>
</div>
<div class="input-group">
<label for="timesheet-correction-hours-v97">HEURES RÉELLEMENT TRAVAILLÉES</label>
<input id="timesheet-correction-hours-v97" class="input-full" type="number" min="0" max="24" step="0.01" inputmode="decimal">
<div style="display:flex;align-items:center;justify-content:space-between;gap:9px;flex-wrap:wrap;margin-top:7px;">
<span id="timesheet-correction-diff-v98" style="color:var(--text-muted);font-size:.66rem;font-weight:800;">Écart après correction : 0.00 h</span>
<button type="button" class="btn-outline" style="border-color:rgba(16,185,129,.38);color:#8fd5b9;padding:7px 10px;font-size:.62rem;" onclick="alignTimesheetCorrectionToPlanningV98()">ALIGNER AU PLANNING · ÉCART 0</button>
</div>
</div>
<div class="input-group">
<label for="timesheet-correction-reason-v97">MOTIF DE LA CORRECTION · OBLIGATOIRE</label>
<textarea id="timesheet-correction-reason-v97" class="input-full" maxlength="250" rows="3" placeholder="Ex. oubli de sortie, erreur de pointage, correction validée par le responsable…"></textarea>
<div style="display:flex;justify-content:space-between;gap:8px;color:var(--text-muted);font-size:.62rem;">
<span>Le motif sera conservé dans l’historique RH.</span>
<span id="timesheet-correction-count-v97">0 / 250</span>
</div>
</div>
<div style="display:flex;justify-content:flex-end;gap:9px;flex-wrap:wrap;margin-top:14px;">
<button type="button" class="btn-outline" onclick="closeTimesheetCorrectionV97()">ANNULER</button>
<button type="button" class="btn-save-green" id="timesheet-correction-save-v97" onclick="saveTimesheetCorrectionV97()">ENREGISTRER LA CORRECTION</button>
</div>
</div>
</div>
<div class="modal" id="staff-balance-modal">
<div class="modal-content" style="max-width:470px;width:94%;">
<div class="header" style="padding-bottom:12px;margin-bottom:10px;">
<div>
<h3 id="staff-balance-title" style="margin:0;color:var(--gold);">SOLDE HEURES</h3>
<div id="staff-balance-period" style="color:var(--text-muted);font-size:.72rem;margin-top:4px;"></div>
</div>
<button class="btn-outline" style="border:none;" onclick="closeModals()">FERMER</button>
</div>
<div id="staff-balance-value" class="rh-quick-balance">0.0 h</div>
<div id="staff-balance-label" style="text-align:center;color:var(--text-muted);font-size:.74rem;margin-bottom:15px;"></div>
<div id="staff-balance-grid" class="rh-detail-grid" style="grid-template-columns:1fr 1fr;"></div>
<div style="color:var(--text-muted);font-size:.68rem;line-height:1.45;margin-top:14px;">
                EFFECTUÉ provient de la pointeuse. PLANIFIÉ provient du planning. Le solde présenté est une aide de gestion et doit être validé avant export paie.
</div>
</div>
</div>
<div id="toast" class="toast" style="display:none;">Action Confirmée</div>
<!-- iCHEF RH V263 : le moteur RH complet est embarqué pour une restauration sûre. -->
<!-- Socket.IO n'est pas nécessaire pour afficher le clavier PIN ni pour vérifier les droits HTTP. -->
<script async src="https://cdn.socket.io/4.7.2/socket.io.min.js" id="ichef-rh-socket-client-v261"></script>
<script id="ichef-rh-core-v261-integre" src="./rh-core.js?v=320"></script>
<script id="ichef-rh-core-v261-diagnostic"></script>

<!-- =========================================================
     iCHEF RH & PAIE — FRANCE / SUISSE
     Extension premium 2026 : préparation paie, conformité,
     exports comptables et pré-connecteurs DSN / Swissdec.
     Les transmissions réglementaires restent désactivées tant
     qu'un connecteur/certification officiel n'est pas configuré.
     ========================================================= -->

<div id="payroll-interface" class="full-interface ichef-payroll-shell">
<div class="payroll-wrap">
<header class="header" style="position:sticky;top:0;background:rgba(5,5,5,.94);backdrop-filter:blur(14px);z-index:25;padding-top:8px;">
<div>
<div style="color:var(--gold);font-size:.6rem;font-weight:900;letter-spacing:1.8px;text-transform:uppercase;">iCHEF RH & PAIE</div>
<h2 style="margin:4px 0 0;font-size:1.25rem;letter-spacing:.5px;">CENTRE PAIE & CONFORMITÉ</h2>
</div>
<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
<button class="btn-nav" onclick="openPayrollSettings()">PARAMÈTRES</button>
<button class="btn-nav" onclick="renderPayrollCenter()">ACTUALISER</button>
<button class="btn-nav" onclick="closePayrollCenter()">RETOUR RH</button>
</div>
</header>
<div class="payroll-topbar">
<div class="payroll-segment" id="payroll-country-segment">
<button data-country="FR" onclick="setPayrollCountry('FR')">FRANCE</button>
<button data-country="CH" onclick="setPayrollCountry('CH')">SUISSE</button>
</div>
<input type="month" id="payroll-month" class="input-full" style="width:180px;" onchange="renderPayrollCenter()">
<span class="payroll-chip">Mode <strong id="payroll-mode-label">Préparation</strong></span>
<span class="payroll-chip">Moteur <strong id="payroll-engine-version">2026.1</strong></span>
<span class="payroll-chip" id="payroll-cert-chip">Transmission officielle : non connectée</span>
</div>
<div id="payroll-kpis" class="payroll-kpis"></div>
<div class="payroll-tabs">
<button class="payroll-tab active" data-tab="run" onclick="switchPayrollTab('run')">Paie du mois</button>
<button class="payroll-tab" data-tab="compliance" onclick="switchPayrollTab('compliance')">Conformité</button>
<button class="payroll-tab" data-tab="exports" onclick="switchPayrollTab('exports')">Exports & comptabilité</button>
</div>
<section id="payroll-tab-run" class="payroll-panel active">
<div class="payroll-danger-note">
                iCHEF prépare les variables de paie à partir du planning, du pointage réel, des absences et des paramètres employeur. France : les montants « net » et charges restent estimatifs tant qu’un moteur réglementaire exact n’est pas connecté. Suisse : AVS/AI/APG/AC, valeurs nourriture/logement et part salarié FAK Valais 2026 sont automatisés ; LPP dispose d’un contrôle minimum CCNT mais le plan réel, LAA, IJM/KTG, FAK employeur et impôt à la source exigent les paramètres de l’institution/caisse/assureur/canton. Les exports DSN / Swissdec ci-dessous sont des fichiers de préparation, jamais des transmissions officielles.
</div>
<div class="payroll-card">
<div style="display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
<div>
<h3 style="margin-bottom:4px;">Collaborateurs & préparation de paie</h3>
<div style="color:#666;font-size:.68rem;">Du pointage à la paie, sans ressaisie.</div>
</div>
<div style="display:flex;gap:8px;flex-wrap:wrap;">
<button class="btn-outline" onclick="openPayrollSettings()">RÈGLES DE PAIE</button>
<button class="btn-save-green" onclick="lockPayrollPeriod()">CLÔTURER LA PRÉPARATION</button>
</div>
</div>
<div class="payroll-table-wrap">
<table class="payroll-table">
<thead><tr>
<th>Collaborateur</th><th>Profil paie</th><th>Heures réelles</th><th>H. sup.</th><th>Variables</th><th>Brut préparé</th><th>Net estimé</th><th>Coût employeur</th><th>État</th><th>Actions</th>
</tr></thead>
<tbody id="payroll-body"></tbody>
</table>
</div>
</div>
</section>
<section id="payroll-tab-compliance" class="payroll-panel">
<div class="compliance-grid">
<div class="payroll-card"><h3 id="payroll-compliance-title">Checklist conformité</h3><div id="payroll-compliance-list"></div></div>
<div>
<div class="payroll-card"><h3>Contrôle avant paie</h3><div id="payroll-anomaly-list"></div></div>
<div class="payroll-card"><h3>Chaîne de validation</h3><div style="color:#777;font-size:.72rem;line-height:1.7;">1. Pointage réel<br>2. Corrections motivées<br>3. Validation feuille d'heures<br>4. Variables de paie<br>5. Contrôle manager<br>6. Export paie / comptabilité<br>7. Transmission via connecteur certifié</div></div>
</div>
</div>
</section>
<section id="payroll-tab-exports" class="payroll-panel">
<div class="payroll-export-grid">
<div class="payroll-export"><div><div class="ex-kicker">PAIE</div><h4>Export paie complet</h4><p>Heures, soldes, absences, variables, brut préparé, coût employeur et statut de validation.</p></div><button onclick="exportPayrollCsvPremium()">TÉLÉCHARGER CSV</button></div>
<div class="payroll-export"><div><div class="ex-kicker">COMPTABILITÉ</div><h4>Journal comptable</h4><p>Prépare les lignes de salaires, charges employeur et dettes salariales avec comptes configurables.</p></div><button onclick="exportPayrollAccountingCsv()">EXPORTER LE JOURNAL</button></div>
<div class="payroll-export" id="payroll-regulatory-export"><div><div class="ex-kicker">RÉGLEMENTAIRE</div><h4 id="payroll-reg-title">Préparation réglementaire</h4><p id="payroll-reg-desc"></p></div><button id="payroll-reg-btn" onclick="exportPayrollRegulatoryPrep()">GÉNÉRER LE FICHIER</button></div>
<div class="payroll-export"><div><div class="ex-kicker">AUDIT</div><h4>Dossier de contrôle</h4><p>Exporte les anomalies, corrections, validations et paramètres ayant servi à la préparation du mois.</p></div><button onclick="exportPayrollAuditJson()">EXPORTER JSON</button></div>
<div class="payroll-export"><div><div class="ex-kicker">BANQUE</div><h4>Préparation des virements</h4><p>Produit un CSV des nets estimés. Les coordonnées bancaires sensibles doivent provenir d'un coffre-fort backend sécurisé.</p></div><button onclick="exportPayrollPaymentPrep()">EXPORTER CSV</button></div>
<div class="payroll-export"><div><div class="ex-kicker">ARCHIVE</div><h4>Résumé mensuel</h4><p>Instantané de la préparation de paie avec version des règles et horodatage de clôture.</p></div><button onclick="exportPayrollSnapshot()">ARCHIVER LE MOIS</button></div>
</div>
</section>
</div>
</div>
<div class="modal" id="payroll-settings-modal">
<div class="payroll-modal-content">
<div class="modal-header"><h3>PARAMÈTRES PAIE & CONFORMITÉ</h3><button class="btn-outline" onclick="closePayrollModal('payroll-settings-modal')">FERMER</button></div>
<div class="payroll-form-grid">
<div class="input-group"><label>Pays moteur de paie</label><select id="ps-country" class="input-full"><option value="FR">France</option><option value="CH">Suisse</option></select></div>
<div class="input-group"><label>Devise</label><select id="ps-currency" class="input-full"><option value="EUR">€</option><option value="CHF">CHF</option></select></div>
<div class="input-group payroll-form-wide"><label>Établissement / raison sociale</label><input id="ps-company" class="input-full" placeholder="Nom de l'établissement"></div>
<div class="input-group"><label>Taux retenues salarié fallback / simulation (%)</label><input id="ps-employee-rate" type="number" class="input-full" min="0" max="80" step="0.01"></div>
<div class="input-group"><label>Charges employeur fallback / simulation (%)</label><input id="ps-employer-rate" type="number" class="input-full" min="0" max="100" step="0.01"></div>
<div class="input-group"><label>Majoration heures sup. (%)</label><input id="ps-overtime" type="number" class="input-full" min="0" max="200" step="0.01"></div>
<div class="input-group"><label>Compte salaires</label><input id="ps-account-wages" class="input-full" placeholder="Ex: 641 / 5000"></div>
<div class="input-group"><label>Compte charges employeur</label><input id="ps-account-charges" class="input-full" placeholder="Ex: 645 / 5700"></div>
<div class="input-group"><label>Compte salaires à payer</label><input id="ps-account-payable" class="input-full" placeholder="Ex: 421 / 2000"></div>
<div class="input-group payroll-form-wide"><label>Convention / régime applicable</label><input id="ps-agreement" class="input-full" placeholder="France : convention collective / Suisse : CCNT ou régime applicable"></div>
<div class="input-group fr-setting"><label>SIRET</label><input id="ps-siret" class="input-full" placeholder="14 chiffres"></div>
<div class="input-group fr-setting"><label>Régime France</label><select id="ps-fr-regime" class="input-full"><option value="HCR">HCR · IDCC 1979</option><option value="GENERAL">Régime général / autre convention</option></select></div>
<div class="input-group fr-setting"><label>Référentiel cotisations salarié</label><select id="ps-fr-social-mode" class="input-full"><option value="standard2026">France privé 2026 · taux nationaux standard</option><option value="external">Moteur externe / taux dérogatoires</option></select></div>
<div class="input-group fr-setting payroll-form-wide"><label>Moteur paie France / cotisations exactes</label><input id="ps-fr-payroll-engine" class="input-full" placeholder="Connecteur moteur de paie validé / Publicodes / éditeur paie"></div>
<div class="input-group fr-setting payroll-form-wide"><label>Connecteur DSN</label><input id="ps-dsn-provider" class="input-full" placeholder="Connecteur déclaratif / Net-entreprises"></div>
<div class="input-group ch-setting"><label>Régime Suisse</label><select id="ps-ch-regime" class="input-full"><option value="LGAV">CCNT hôtels, restaurants & cafés (L-GAV)</option><option value="GENERAL">Autre régime / convention</option></select></div>
<div class="input-group ch-setting"><label>Type d’établissement CCNT</label><select id="ps-ch-establishment-type" class="input-full"><option value="STANDARD">Établissement ordinaire · 42 h</option><option value="SEASONAL">Établissement saisonnier · 43,5 h</option><option value="SMALL">Petit établissement · 45 h</option></select></div>
<div class="input-group ch-setting"><label>Statut établissement CCNT vérifié</label><select id="ps-ch-establishment-confirmed" class="input-full"><option value="no">Non / à contrôler</option><option value="yes">Oui · justificatif conservé</option></select></div>
<div class="input-group ch-setting"><label>Canton</label><input id="ps-canton" class="input-full" placeholder="VD, GE, VS..."></div>
<div class="input-group ch-setting"><label>IDE / UID entreprise</label><input id="ps-ch-uid" class="input-full" placeholder="CHE-123.456.789"></div>
<div class="input-group ch-setting"><label>Caisse AVS</label><input id="ps-avs-fund" class="input-full" placeholder="Nom / identifiant"></div>
<div class="input-group ch-setting"><label>Institution LPP</label><input id="ps-lpp" class="input-full" placeholder="Institution de prévoyance"></div>
<div class="input-group ch-setting"><label>Assurance LAA / UVG</label><input id="ps-laa" class="input-full" placeholder="Assureur"></div>
<div class="input-group ch-setting"><label>Taux LAA pro employeur (%)</label><input id="ps-ch-laa-bu-rate" type="number" min="0" max="20" step="0.0001" class="input-full" placeholder="Selon assureur"></div>
<div class="input-group ch-setting"><label>Taux LAA non-pro salarié (%)</label><input id="ps-ch-laa-nbu-rate" type="number" min="0" max="20" step="0.0001" class="input-full" placeholder="Selon assureur"></div>
<div class="input-group ch-setting"><label>Assurance IJM / KTG</label><input id="ps-ch-ktg-provider" class="input-full" placeholder="Assureur · couverture CCNT"></div>
<div class="input-group ch-setting"><label>Taux IJM / KTG total (%)</label><input id="ps-ch-ktg-total-rate" type="number" min="0" max="20" step="0.0001" class="input-full" placeholder="Prime totale, partagée 50/50"></div>
<div class="input-group ch-setting"><label>Taux allocations familiales employeur (%)</label><input id="ps-ch-fak-rate" type="number" min="0" max="20" step="0.0001" class="input-full" placeholder="Selon caisse/canton"></div>
<div class="input-group ch-setting"><label>Part salarié allocations familiales</label><select id="ps-ch-fak-employee-mode" class="input-full"><option value="auto">Automatique par canton · VS 0,13 % / autres 0 %</option><option value="manual">Taux manuel / règle particulière</option></select></div>
<div class="input-group ch-setting"><label>Taux salarié allocations familiales manuel (%)</label><input id="ps-ch-fak-employee-rate" type="number" min="0" max="5" step="0.0001" class="input-full" placeholder="Utilisé seulement en mode manuel"></div>
<div class="input-group ch-setting"><label>Frais administration caisse AVS (% des cotisations AVS/AI/APG)</label><input id="ps-ch-avs-admin-rate" type="number" min="0" max="10" step="0.0001" class="input-full" placeholder="Selon caisse de compensation"></div>
<div class="input-group ch-setting"><label>Moteur impôt à la source 2026</label><input id="ps-ch-qst-provider" class="input-full" placeholder="Barèmes AFC / connecteur QST"></div>
<div class="input-group ch-setting"><label>Certificat de salaire</label><input id="ps-ch-salary-certificate-provider" class="input-full" placeholder="Moteur / export validé"></div>
<div class="input-group ch-setting payroll-form-wide"><label>Connecteur Swissdec / moteur certifié ELM 6.0</label><input id="ps-swissdec-provider" class="input-full" placeholder="Connecteur certifié Swissdec"></div>
</div>
<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:18px;"><button class="btn-outline" onclick="closePayrollModal('payroll-settings-modal')">ANNULER</button><button class="btn-save-green" onclick="savePayrollSettingsFromModal()">ENREGISTRER</button></div>
</div>
</div>
<div class="modal" id="payroll-profile-modal">
<div class="payroll-modal-content">
<div class="modal-header"><h3>PROFIL PAIE COLLABORATEUR</h3><button class="btn-outline" onclick="closePayrollModal('payroll-profile-modal')">FERMER</button></div>
<input type="hidden" id="pp-staff-id">
<div id="pp-staff-name" style="font-size:1.15rem;font-weight:900;color:var(--gold);margin-bottom:14px;"></div>
<div class="payroll-form-grid">
<div class="input-group"><label>Mode de rémunération</label><select id="pp-mode" class="input-full"><option value="monthly">Salaire mensuel</option><option value="hourly">Salaire horaire</option></select></div>
<div class="input-group"><label>Matricule paie</label><input id="pp-payroll-id" class="input-full" placeholder="Interne"></div>
<div class="input-group"><label>Salaire mensuel brut</label><input id="pp-monthly" type="number" class="input-full" min="0" step="0.01"></div>
<div class="input-group"><label>Taux horaire brut</label><input id="pp-hourly" type="number" class="input-full" min="0" step="0.01"></div>
<div class="input-group"><label>Date d'entrée</label><input id="pp-start-date" type="date" class="input-full"></div>
<div class="input-group"><label>Date de sortie</label><input id="pp-end-date" type="date" class="input-full"></div>
<div class="input-group"><label>Date de naissance · contrôles légaux / LPP</label><input id="pp-birth-date" type="date" class="input-full"></div>
<div class="input-group"><label>Type de contrat</label><input id="pp-contract-type" class="input-full" placeholder="CDI, CDD, saisonnier, horaire..."></div>
<div class="input-group"><label>Régime temps de travail</label><select id="pp-work-scheme" class="input-full"><option value="weekly">Décompte hebdomadaire</option><option value="annualized">Annualisation / modulation</option></select></div>
<div class="input-group fr-profile-setting">
<label>France · protection spéciale</label>
<select id="pp-fr-protection-status" class="input-full">
<option value="none">Aucune protection spéciale déclarée</option>
<option value="pregnant">Grossesse médicalement constatée</option>
<option value="pregnant_night_day_request">Grossesse · affectation de jour demandée</option>
<option value="pregnant_night_medical">Grossesse · nuit incompatible selon médecine du travail</option>
<option value="postpartum_lt6w">Après accouchement · moins de 6 semaines</option>
<option value="breastfeeding">Allaitement · première année de l’enfant</option>
</select>
</div>
<div class="input-group fr-profile-setting"><label>Jeune 16–17 ans · dérogation nuit HCR</label><select id="pp-fr-young-night-authorization" class="input-full"><option value="no">Non / non documentée</option><option value="yes">Oui · autorisation documentée</option></select></div>
<div class="input-group fr-profile-setting"><label>Travailleur de nuit HCR</label><select id="pp-fr-night-worker-status" class="input-full"><option value="auto">Détection automatique</option><option value="yes">Oui</option><option value="no">Non</option></select></div>
<div class="input-group fr-profile-setting"><label>Repos compensateur nuit suivi</label><select id="pp-fr-night-compensation-tracked" class="input-full"><option value="no">Non / non documenté</option><option value="yes">Oui</option></select></div>
<div class="input-group fr-profile-setting"><label>Obligations familiales incompatibles avec la nuit</label><select id="pp-fr-family-night-conflict" class="input-full"><option value="no">Non / non déclaré</option><option value="yes">Oui</option></select></div>
<div class="input-group fr-profile-setting"><label>Apprentissage HCR · année du contrat</label><select id="pp-fr-apprenticeship-year" class="input-full"><option value="">Non applicable</option><option value="1">1re année</option><option value="2">2e année</option><option value="3">3e année</option></select></div>
<div class="input-group fr-profile-setting"><label>HCR · Niveau</label><select id="pp-hcr-level" class="input-full"><option value="">Non renseigné</option><option>I</option><option>II</option><option>III</option><option>IV</option><option>V</option></select></div>
<div class="input-group fr-profile-setting"><label>HCR · Échelon</label><select id="pp-hcr-echelon" class="input-full"><option value="">Non renseigné</option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></div>
<div class="input-group fr-profile-setting"><label>Salaire mensuel inclut les HS structurelles</label><select id="pp-structural-ot" class="input-full"><option value="yes">Oui (ex. HCR 39 h)</option><option value="no">Non</option></select></div>
<div class="input-group fr-profile-setting"><label>Avantage nourriture HCR</label><select id="pp-meal-enabled" class="input-full"><option value="no">Non</option><option value="yes">Oui</option></select></div>
<div class="input-group fr-profile-setting"><label>Repas / jour travaillé</label><select id="pp-meals-day" class="input-full"><option value="0">0</option><option value="1">1</option><option value="2">2</option></select></div>
<div class="input-group fr-profile-setting"><label>Statut retraite complémentaire</label><select id="pp-fr-cadre" class="input-full"><option value="noncadre">Non-cadre</option><option value="cadre">Cadre · APEC applicable</option></select></div>
<div class="input-group fr-profile-setting"><label>Régime Alsace-Moselle</label><select id="pp-fr-alsace" class="input-full"><option value="no">Non</option><option value="yes">Oui · cotisation maladie locale 1,30 %</option></select></div>
<div class="input-group fr-profile-setting"><label>Plafond SS mensuel à utiliser (€)</label><input id="pp-fr-pss-override" type="number" min="0" step="0.01" class="input-full" placeholder="0 = calcul iCHEF / PMSS 2026"></div>
<div class="input-group fr-profile-setting"><label>Mutuelle obligatoire</label><select id="pp-fr-mutuelle-status" class="input-full"><option value="applicable">Applicable</option><option value="exempt">Dispense documentée</option></select></div>
<div class="input-group fr-profile-setting"><label>Mutuelle · part salarié / mois (€)</label><input id="pp-fr-mutuelle-employee" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-profile-setting"><label>Mutuelle · part employeur / mois (€)</label><input id="pp-fr-mutuelle-employer" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-profile-setting"><label>Prévoyance · part salarié / mois (€)</label><input id="pp-fr-prevoyance-employee" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-profile-setting"><label>Prévoyance · part employeur / mois (€)</label><input id="pp-fr-prevoyance-employer" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-profile-setting"><label>Prélèvement à la source</label><select id="pp-fr-pas-subject" class="input-full"><option value="yes">Oui · taux DGFiP</option><option value="no">Non / taux nul justifié</option></select></div>
<div class="input-group fr-profile-setting"><label>Taux PAS DGFiP (%)</label><input id="pp-fr-pas-rate" type="number" min="0" max="60" step="0.01" class="input-full" placeholder="Taux transmis par la DGFiP"></div>
<div class="input-group fr-profile-setting">
<label>13e mois / prime annuelle · France</label>
<select id="pp-fr-13th-source" class="input-full">
<option value="none">Non prévu / aucun droit identifié</option>
<option value="contract">Oui · prévu au contrat de travail</option>
<option value="agreement">Oui · accord collectif / accord d’entreprise</option>
<option value="usage">Oui · usage d’entreprise</option>
<option value="employer">Oui · engagement unilatéral de l’employeur</option>
</select>
</div>
<div class="input-group fr-profile-setting">
<label>Mode de versement du 13e mois</label>
<select id="pp-fr-13th-mode" class="input-full">
<option value="annual">Versement annuel / selon échéance prévue</option>
<option value="monthly">Mensualisé · provision 8,33 % si 100 %</option>
</select>
</div>
<div class="input-group fr-profile-setting">
<label>Montant annuel du 13e mois (% d’un salaire mensuel)</label>
<input id="pp-fr-13th-pct" type="number" min="0" max="300" step="0.01" class="input-full" value="100">
</div>
<div class="fr-profile-setting payroll-form-wide" style="border:1px solid rgba(212,175,55,.22);background:rgba(212,175,55,.035);border-radius:9px;padding:10px 12px;color:#aaa;font-size:.67rem;line-height:1.5;">
<strong style="color:var(--gold)">ⓘ France</strong> · iCHEF n’active pas un 13e mois uniquement parce que l’établissement relève des HCR. Le droit est enregistré avec sa source : contrat, accord collectif/d’entreprise, usage ou engagement de l’employeur. Une fois identifié, le calcul et le suivi sont automatiques.
</div>
<div class="input-group ch-profile-setting">
<label>Protection spéciale Suisse</label>
<select id="pp-ch-protection-status" class="input-full">
<option value="none">Aucune protection spéciale déclarée</option>
<option value="pregnant">Grossesse</option>
<option value="pregnant_standing_4plus">Grossesse · activité principalement debout · dès 4e mois</option>
<option value="pregnant_standing_6plus">Grossesse · activité principalement debout · dès 6e mois</option>
<option value="pregnant_8plus">Grossesse · dès 8e mois</option>
<option value="postpartum_lt8w">Après accouchement · moins de 8 semaines</option>
<option value="postpartum_8_16w">Après accouchement · 8 à 16 semaines</option>
<option value="breastfeeding">Allaitement · 1re année de l’enfant</option>
</select>
</div>
<div class="input-group ch-profile-setting">
<label>Consentement reprise 8–16 semaines après accouchement</label>
<select id="pp-ch-postpartum-consent" class="input-full">
<option value="no">Non / non documenté</option>
<option value="yes">Oui · consentement documenté</option>
</select>
</div>
<div class="input-group ch-profile-setting">
<label>Obligations familiales · contrôle dimanches</label>
<select id="pp-ch-family-obligations" class="input-full">
<option value="no">Non / non déclaré</option>
<option value="yes">Oui</option>
</select>
</div>
<div class="input-group ch-profile-setting"><label>CCNT Suisse · catégorie salariale</label><select id="pp-ch-lgav-category" class="input-full"><option value="">Non renseignée</option><option value="IA">I a · sans apprentissage</option><option value="IB">I b · Progresso</option><option value="II">II · AFP</option><option value="IIIA">III a · CFC</option><option value="IIIB">III b · CFC + 6 jours formation</option><option value="IV">IV · examen professionnel fédéral</option></select></div>
<div class="input-group ch-profile-setting"><label>Statut AVS / AC</label><select id="pp-ch-avs-status" class="input-full"><option value="standard">Standard · AVS/AI/APG + AC</option><option value="not_yet_liable">Jeune · pas encore soumis (justificatif)</option><option value="reference_franchise">Âge de référence · franchise AVS appliquée</option><option value="reference_no_franchise">Âge de référence · renonciation à la franchise</option><option value="special">Assujettissement spécial / détachement</option></select></div>
<div class="input-group ch-profile-setting"><label>Période d’introduction -8 %</label><select id="pp-ch-intro-reduction" class="input-full"><option value="no">Non</option><option value="yes">Oui · éligibilité documentée</option></select></div>
<div class="input-group ch-profile-setting"><label>Fin période d’introduction</label><input id="pp-ch-intro-until" type="date" class="input-full"></div>
<div class="input-group ch-profile-setting"><label>Éligibilité introduction confirmée</label><select id="pp-ch-intro-confirmed" class="input-full"><option value="no">Non</option><option value="yes">Oui · justificatif contrôlé</option></select></div>
<div class="input-group ch-profile-setting"><label>Base juridique période d’introduction</label><select id="pp-ch-intro-rule" class="input-full"><option value="">Non applicable</option><option value="IA12">Cat. I a · premier emploi CCNT · max 12 mois</option><option value="IA3">Cat. I a · autre cas admissible · max 3 mois</option><option value="II3">Cat. II · premier emploi CCNT après qualification · max 3 mois</option><option value="IIIA3">Cat. III a · premier emploi CCNT après qualification · max 3 mois</option></select></div>
<div class="input-group ch-profile-setting"><label>Accord écrit réduction -8 %</label><select id="pp-ch-intro-written" class="input-full"><option value="no">Non</option><option value="yes">Oui · contrat/avenant signé</option></select></div>
<div class="input-group ch-profile-setting"><label>Vacances salaire horaire</label><select id="pp-ch-hourly-vacation-mode" class="input-full"><option value="accrual">Provision / vacances payées lors de la prise</option><option value="percentage">Indemnité 10,65 % séparée · emploi irrégulier/court uniquement</option></select></div>
<div class="input-group ch-profile-setting"><label>Emploi horaire irrégulier / courte durée confirmé</label><select id="pp-ch-hourly-irregular" class="input-full"><option value="no">Non</option><option value="yes">Oui · situation documentée</option></select></div>
<div class="input-group ch-profile-setting"><label>13e salaire CCNT</label><select id="pp-ch-13th-mode" class="input-full"><option value="annual">Provisionné · versé au plus tard en décembre / sortie</option><option value="monthly">Versé mensuellement · 8,33 %</option></select></div>
<div class="input-group ch-profile-setting"><label>Heures supplémentaires</label><select id="pp-ch-ot-mode" class="input-full"><option value="balance">Compensation en temps</option><option value="paid100">Payées à 100 % · conditions art. 15 confirmées</option><option value="paid125">Payées à 125 %</option></select></div>
<div class="input-group ch-profile-setting"><label>LPP / 2e pilier</label><select id="pp-ch-lpp-status" class="input-full"><option value="">À déterminer</option><option value="applicable">Assujetti</option><option value="exempt">Exempté / non assujetti documenté</option></select></div>
<div class="input-group ch-profile-setting"><label>Calcul LPP</label><select id="pp-ch-lpp-calc-mode" class="input-full"><option value="minimum_ccnt">Minimum automatique CCNT · contrôle légal</option><option value="plan">Montants exacts du plan de prévoyance</option></select></div>
<div class="input-group ch-profile-setting"><label>Salaire annuel assuré LPP (CHF)</label><input id="pp-ch-lpp-annual-insured" type="number" min="0" step="0.01" class="input-full" placeholder="Selon institution ; 0 = projection iCHEF"></div>
<div class="input-group ch-profile-setting"><label>LPP salarié / mois · plan réel (CHF)</label><input id="pp-ch-lpp-employee" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group ch-profile-setting"><label>LPP employeur / mois · plan réel (CHF)</label><input id="pp-ch-lpp-employer" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group ch-profile-setting"><label>Nourriture / logement CCNT</label><select id="pp-ch-board-mode" class="input-full"><option value="official">Déduire les valeurs officielles sur prestations réellement consommées</option><option value="custom">Déduction personnalisée · différence ajoutée au salaire AVS</option><option value="none">Aucune retenue cash · avantage ajouté au salaire AVS</option></select></div>
<div class="input-group ch-profile-setting"><label>Soumis à l’impôt à la source</label><select id="pp-ch-qst-subject" class="input-full"><option value="no">Non</option><option value="yes">Oui</option></select></div>
<div class="input-group ch-profile-setting"><label>Code tarif impôt à la source</label><input id="pp-ch-qst-tariff" class="input-full" placeholder="Ex. A0N, B1Y, C0N..."></div>
<div class="input-group ch-profile-setting"><label>Contribution CCNT exécution</label><select id="pp-ch-lgav-contrib-exempt" class="input-full"><option value="no">Due</option><option value="yes">Exempté · justificatif</option></select></div>
<div class="input-group" style="display:none" aria-hidden="true"><label>Ancienne prime annuelle (%) · compatibilité</label><input id="pp-annual-bonus" type="number" class="input-full" min="0" max="100" step="0.01"></div>
<div class="input-group payroll-form-wide"><label>Note paie</label>
<textarea id="pp-note" class="input-full" style="height:70px;resize:vertical" placeholder="Informations non sensibles utiles à la préparation"></textarea>
</div>
</div>
<div class="payroll-danger-note" style="margin-top:14px;">Les identifiants sociaux, fiscaux et bancaires ne sont volontairement pas stockés ici en localStorage. Pour une mise en production paie, ils doivent être chiffrés côté serveur avec contrôle d'accès et journal d'audit.</div>
<div style="display:flex;justify-content:flex-end;gap:8px;"><button class="btn-outline" onclick="closePayrollModal('payroll-profile-modal')">ANNULER</button><button class="btn-save-green" onclick="savePayrollProfile()">ENREGISTRER</button></div>
</div>
</div>
<div class="modal" id="payroll-variable-modal">
<div class="payroll-modal-content" style="max-width:590px;">
<div class="modal-header"><h3>VARIABLES DU MOIS</h3><button class="btn-outline" onclick="closePayrollModal('payroll-variable-modal')">FERMER</button></div>
<input type="hidden" id="pv-staff-id"><div id="pv-staff-name" style="font-weight:900;color:var(--gold);margin-bottom:14px;"></div>
<div class="payroll-form-grid">
<div class="input-group"><label>Primes</label><input id="pv-bonus" type="number" class="input-full" step="0.01"></div>
<div class="input-group"><label>Indemnités / allocations</label><input id="pv-allowances" type="number" class="input-full" step="0.01"></div>
<div class="input-group"><label>Retenues / corrections brut</label><input id="pv-deductions" type="number" class="input-full" step="0.01"></div>
<div class="input-group"><label>Retenue fiscale / impôt manuel</label><input id="pv-withholding" type="number" class="input-full" step="0.01"></div>
<div class="input-group fr-variable-setting"><label>PAS · montant imposé par régularisation (€)</label><input id="pv-fr-pas-override" type="number" min="0" step="0.01" class="input-full" placeholder="0 = calcul taux DGFiP"></div>
<div class="input-group fr-variable-setting"><label>Mutuelle salarié · supplément du mois (€)</label><input id="pv-fr-mutuelle-extra" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-variable-setting"><label>Prévoyance salarié · supplément du mois (€)</label><input id="pv-fr-prevoyance-extra" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-variable-setting"><label>Réintégration fiscale employeur complémentaire (€)</label><input id="pv-fr-taxable-employer-reintegration" type="number" min="0" step="0.01" class="input-full" placeholder="Prévoyance/santé taxable hors part mutuelle déjà gérée"></div>
<div class="input-group fr-variable-setting"><label>HS/HC exonérées d’IR · net fiscal validé (€)</label><input id="pv-fr-overtime-tax-exempt" type="number" min="0" step="0.01" class="input-full" placeholder="Plafond annuel à suivre"></div>
<div class="input-group fr-variable-setting"><label>Acompte déjà versé (€)</label><input id="pv-fr-advance" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-variable-setting"><label>Saisie / retenue exécutoire (€)</label><input id="pv-fr-garnishment" type="number" min="0" step="0.01" class="input-full" placeholder="Montant légal calculé hors iCHEF"></div>
<div class="input-group fr-variable-setting"><label>Autre retenue sur net (€)</label><input id="pv-fr-other-net-deduction" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-variable-setting">
<label>13e mois / prime annuelle à verser ce mois (€)</label>
<input id="pv-fr-13th-payout" type="number" min="0" step="0.01" class="input-full" placeholder="0 hors mois de versement">
</div>
<div class="input-group ch-variable-setting"><label>Feuille d’heures signée / validée ce mois</label><select id="pv-ch-timesheet-signed" class="input-full"><option value="no">Non</option><option value="yes">Oui</option></select></div>
<div class="input-group ch-variable-setting"><label>Solde heures sup. communiqué par écrit</label><select id="pv-ch-ot-balance-communicated" class="input-full"><option value="no">Non</option><option value="yes">Oui</option></select></div>
<div class="input-group ch-variable-setting"><label>Paiement HS au plus tard avec dernier salaire</label><select id="pv-ch-ot-paid-on-time" class="input-full"><option value="no">Non / à confirmer</option><option value="yes">Oui</option></select></div>
<div class="input-group ch-variable-setting"><label>13e salaire annuel à verser ce mois (CHF)</label><input id="pv-ch-13th-payout" type="number" min="0" step="0.01" class="input-full" placeholder="0 hors décembre/sortie"></div>
<div class="input-group ch-variable-setting"><label>Contribution CCNT exécution prélevée ce mois (CHF)</label><input id="pv-ch-lgav-exec-deduction" type="number" min="0" step="0.01" class="input-full" placeholder="0 / 49.50 / 99.00 selon situation"></div>
<div class="input-group ch-variable-setting"><label>Petits-déjeuners réellement pris</label><input id="pv-ch-breakfast-count" type="number" min="0" max="62" step="1" class="input-full" value="0"></div>
<div class="input-group ch-variable-setting"><label>Repas de midi réellement pris</label><input id="pv-ch-lunch-count" type="number" min="0" max="62" step="1" class="input-full" value="0"></div>
<div class="input-group ch-variable-setting"><label>Repas du soir réellement pris</label><input id="pv-ch-dinner-count" type="number" min="0" max="62" step="1" class="input-full" value="0"></div>
<div class="input-group ch-variable-setting"><label>Jours de logement fournis</label><input id="pv-ch-lodging-days" type="number" min="0" max="31" step="1" class="input-full" value="0"></div>
<div class="input-group ch-variable-setting payroll-form-wide"><label>Déduction nourriture/logement personnalisée (CHF)</label><input id="pv-ch-board-custom-charge" type="number" min="0" step="0.01" class="input-full" placeholder="Utilisé seulement si le profil est en mode personnalisé"></div>
<div class="input-group payroll-form-wide"><label>Commentaire / justificatif</label>
<textarea id="pv-note" class="input-full" style="height:70px;resize:vertical"></textarea>
</div>
</div>
<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;"><button class="btn-outline" onclick="closePayrollModal('payroll-variable-modal')">ANNULER</button><button class="btn-save-green" onclick="savePayrollVariables()">ENREGISTRER</button></div>
</div>
</div>
<div class="modal" id="payroll-preview-modal">
<div class="payroll-modal-content" style="max-width:760px;">
<div class="modal-header"><h3>APERÇU DE PAIE</h3><button class="btn-outline" onclick="closePayrollModal('payroll-preview-modal')">FERMER</button></div>
<div id="payroll-preview-content"></div>
<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;"><button class="btn-outline" onclick="printPayrollPreview()">IMPRIMER / PDF</button><button class="btn-save-green" onclick="closePayrollModal('payroll-preview-modal')">TERMINER</button></div>
</div>
</div>
<!-- V266: rh-payroll.js reçu était en réalité un Service Worker, non chargé comme moteur de paie. Fonctions RH intégrées inchangées; moteur externe authentique nécessaire pour activer d’éventuelles fonctions spécifiques. -->
<script id="ichef-rh-hard-home-v3" type="application/json" data-merged="rh-modules-v266"></script>
<!-- RH V260 : ancien update() global de tous les Service Workers retiré. -->
<script id="ichef-rh-cockpit-v74-js"></script>

<script id="ichef-rh-auto-engine"></script>
<!-- =========================================================
     iCHEF RH — MODE HORS LIGNE / SYNCHRONISATION SÉCURISÉE
     2026-09-17
     ========================================================= -->

<div id="rh-offline-status" title="Cliquer pour relancer la synchronisation"><span class="dot"></span><span class="txt">EN LIGNE</span></div>
<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-offline-script"></script>
<!-- =========================================================
     🔘 BOUTON ACCUEIL UNIVERSEL iCHEF (À coller juste après <body>)
     ========================================================= -->
<a href="#" onclick="return iChefRhHardHome(event)" id="ichef-universal-home-btn" aria-label="Retour à l'accueil">
<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
<polyline points="9 22 9 12 15 12 15 22"></polyline>
</svg>
<span>ACCUEIL</span>
</a>

<!-- ========================================================= -->
<script type="application/json" data-merged="rh-modules-v266" id="ichef-official-gateway-v70-js"></script>
<script id="ichef-rh-v83-quick-entry-script"></script>
<script id="ichef-rh-v84-planning-fix-marker"></script>

<script id="ichef-rh-v88-cockpit-edit-script"></script>

<script id="ichef-rh-v90-marker"></script>
<script id="ichef-rh-v87-legacy-marker"></script>

<script id="ichef-rh-v91-status-controls-script"></script>
<script id="ichef-rh-v91-marker"></script>

<script id="ichef-rh-v92-marker"></script>

<script id="ichef-rh-v93-planning-master-edit-script"></script>

<script id="ichef-rh-v94-planning-audit-script"></script>

<script id="ichef-rh-v100-staff-documents-script"></script>

<script id="ichef-rh-v102-planning-policy-script"></script>

<script id="ichef-rh-v103-ai-settings-docs-script"></script>

<script id="ichef-rh-v109-simple-settings"></script>


<div id="rh-v111-help-modal" aria-hidden="true">
<div class="rh-v111-help-panel" role="dialog" aria-modal="true" aria-labelledby="rh-v111-help-title">
<div class="rh-v111-help-head">
<h3 id="rh-v111-help-title">Comprendre l’IA Planning</h3>
<button type="button" class="rh-v111-close" onclick="closeRhAiHelpV111()" aria-label="Fermer">×</button>
</div>
<div class="rh-v111-help-body">
<div class="rh-v111-intro"><b>L’IA prépare le planning, le responsable garde la décision finale.</b><br>Elle utilise les règles RH et les besoins opérationnels disponibles dans iCHEF pour proposer une organisation cohérente avant publication.</div>
<h4>Choisir la priorité du planning</h4>
<div class="rh-v111-mode-card"><b>Équilibré — recommandé</b><p>Cherche le meilleur compromis entre besoins du service, heures des collaborateurs, jours OFF, équité de répartition et coûts.</p></div>
<div class="rh-v111-mode-card"><b>Renforcer le service</b><p>Donne la priorité à la couverture des périodes importantes. L’IA cherche à avoir suffisamment de personnel lorsque l’activité augmente, ce qui peut générer davantage d’heures.</p></div>
<div class="rh-v111-mode-card"><b>Réduire les coûts</b><p>Donne la priorité à la maîtrise de la masse salariale. L’IA limite autant que possible le sureffectif et les heures supplémentaires tout en respectant les contraintes obligatoires.</p></div>
<h4>Comment l’IA construit le planning ?</h4>
<ol class="rh-v111-steps">
<li>Vérifie les contrats, heures prévues et disponibilités.</li>
<li>Prend en compte les absences, congés validés et indisponibilités.</li>
<li>Analyse les besoins du service, l’affluence, les réservations et Anti-Rush lorsque ces données sont disponibles.</li>
<li>Répartit les collaborateurs selon les postes et contraintes enregistrés.</li>
<li>Propose les jours OFF et équilibre leur répartition.</li>
<li>Contrôle les heures supplémentaires et les heures à récupérer.</li>
<li>Détecte les conflits et les besoins non couverts avant publication.</li>
</ol>
<div class="rh-v111-decision"><b>L’IA propose, vous décidez.</b><br>Un planning généré n’est pas publié automatiquement. Le responsable peut modifier les horaires, déplacer ou refuser un OFF, corriger une affectation et vérifier les alertes avant de valider et publier.</div>
<h4>Pourquoi l’IA propose un OFF ou un horaire ?</h4>
<div class="rh-v111-example"><b>Exemple :</b> « OFF proposé mardi : couverture suffisante du service, respect des heures contractuelles et meilleure répartition des repos. »<br><br>Les propositions doivent être comprises comme une aide à la décision et non comme une obligation.</div>
</div>
</div>
</div>
<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v111-ai-help"></script>

<script id="ichef-rh-v113-real-draft"></script>

<script id="ichef-rh-v114-speed"></script>

<div id="v116-legend-modal" aria-hidden="true">
<div id="v116-legend-panel" role="dialog" aria-modal="true" aria-labelledby="v116-title">
<div class="v116-head"><h3 id="v116-title">Légende du planning</h3><button class="v116-close" type="button" onclick="closePlanningLegendV116()">×</button></div>
<div class="v116-body">
<div class="v116-note"><b>Horaires configurables par établissement.</b><br>Les sigles restent visibles en plus des couleurs. iCHEF tient compte des services très tôt, tardifs et des horaires qui traversent minuit.</div>
<div class="v116-list">
<div class="v116-item"><span class="v116-code v116-c-pdj">PDJ</span><span class="v116-txt"><b>Petit-déjeuner</b><small>Ex. 05:30–13:30</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-m">M</span><span class="v116-txt"><b>Matin</b><small>Service du matin</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-s">S</span><span class="v116-txt"><b>Soir</b><small>Service du soir</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-bar">BAR</span><span class="v116-txt"><b>Bar de nuit</b><small>Peut se terminer après minuit</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-rs">RS</span><span class="v116-txt"><b>Room service</b><small>Jour ou nuit selon configuration</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-n">N</span><span class="v116-txt"><b>Nuit</b><small>Service nocturne</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-off">OFF</span><span class="v116-txt"><b>Repos</b><small>Jour OFF validé ou proposé</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-abs">ABS</span><span class="v116-txt"><b>Absence</b><small>Absence enregistrée</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-cp">CP</span><span class="v116-txt"><b>Congé</b><small>Congé validé</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-ind">IND</span><span class="v116-txt"><b>Indisponible</b><small>Créneau non disponible</small></span></div>
</div>
<div class="v116-note" style="margin-top:14px;margin-bottom:0"><b>Repos entre services :</b> lorsqu’un service se termine après minuit, iCHEF rattache correctement la fin du service au jour suivant et doit respecter les règles de repos configurées avant une nouvelle prise de poste.</div>
</div>
</div>
</div>
<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v116-services"></script>


<script id="ichef-rh-v124-ui"></script>

<script id="ichef-rh-v125-sync"></script>

<script id="ichef-rh-v127-marker"></script>

<script id="ichef-rh-v128-period-actions-together-js"></script>
<script id="ichef-rh-v128-marker"></script>

<script id="ichef-rh-v129-flow-info-js"></script>
<script id="ichef-rh-v129-marker"></script>

<script id="ichef-rh-v130-marker"></script>

<script id="ichef-rh-v131-settings-button-js"></script>
<script id="ichef-rh-v131-marker"></script>

<script id="ichef-rh-v132-service-strategy-js"></script>
<script id="ichef-rh-v132-marker"></script>

<script id="ichef-rh-v133-critical-kitchen-js"></script>
<script id="ichef-rh-v133-marker"></script>

<script id="ichef-rh-v134-last-minute-js"></script>
<script id="ichef-rh-v134-marker"></script>

<script id="ichef-rh-v135-closures-js"></script>
<script id="ichef-rh-v135-marker"></script>

<script id="ichef-rh-v136-marker"></script>

<script id="ichef-rh-v137-today-horizon-js"></script>
<script id="ichef-rh-v137-marker"></script>
<script id="ichef-rh-v138-history-script"></script>
<script id="ichef-rh-v138-marker"></script>
<script id="ichef-rh-v139-payroll-history-script"></script>
<script id="ichef-rh-v139-marker"></script>
<script id="ichef-rh-v140-freeze-fix-marker"></script>
<script id="ichef-rh-v141-fer-repair"></script>
<script id="ichef-rh-v141-marker"></script>
<script id="ichef-rh-v142-legal-script"></script>
<script id="ichef-rh-v142-marker"></script>
<script id="ichef-rh-v143-marker"></script>
<script id="ichef-rh-v144-marker"></script>
<script id="ichef-rh-v145-strict-legal-script"></script>
<script id="ichef-rh-v145-marker"></script>
<script id="ichef-rh-v146-off-vacation-script"></script>
<script id="ichef-rh-v146-marker"></script>
<script id="ichef-rh-v148-optimization-marker"></script>
<script id="ichef-rh-v149-marker"></script>
<script id="ichef-rh-v153-planning-nav-script"></script>
<script id="ichef-rh-v153-marker"></script>
<script id="ichef-rh-v154-toolbar-normalizer"></script>
<script id="ichef-rh-v154-marker"></script>


<script id="ichef-rh-v161-global-sync"></script>
<script id="ichef-rh-v161-marker"></script>

<script id="ichef-rh-v162-marker"></script>

<script id="ichef-rh-v163-marker"></script>

<script id="ichef-rh-v164-marker"></script>

<script id="ichef-rh-v165-marker"></script>

<script id="ichef-rh-v166-marker"></script>

<script id="ichef-rh-v167-marker"></script>

<script id="ichef-rh-v168-marker"></script>

<script id="ichef-rh-v169-brigade-ui"></script>
<script id="ichef-rh-v169-marker"></script>

<script id="ichef-rh-v170-cash-ui"></script>
<script id="ichef-rh-v170-marker"></script>

<script id="ichef-rh-v171-ui"></script>
<script id="ichef-rh-v171-marker"></script>

<script id="ichef-rh-v172-symbiose-adapter"></script>
<script id="ichef-rh-v172-marker"></script>

<script id="ichef-rh-v173-marker"></script>

<script id="ichef-rh-v174-marker"></script>

<script id="ichef-rh-v175-close-escape"></script>
<script id="ichef-rh-v175-marker"></script>

<script id="ichef-rh-v176-marker"></script>

<script id="ichef-rh-v177-marker"></script>

<script id="ichef-rh-v178-marker"></script>

<script id="ichef-rh-v179-marker"></script>

<script id="ichef-rh-v180-swiss-legal-engine"></script>
<script id="ichef-rh-v180-marker"></script>

<script id="ichef-rh-v181-france-legal-engine"></script>
<script id="ichef-rh-v181-marker"></script>

<script id="ichef-rh-v182-marker"></script>

<script id="ichef-rh-v183-marker"></script>

<script id="ichef-rh-v184-marker"></script>

<script id="ichef-rh-v185-auto-country-legal-sources"></script>
<script id="ichef-rh-v185-marker"></script>

<div class="modal" id="rh-v194-legal-modal" aria-hidden="true">
  <div class="modal-content rh-v194-legal-modal-content">
    <div class="rh-v194-legal-modal-head">
      <div>
        <div class="rh-v194-command-kicker">DOSSIER LÉGAL RH · FRANCE / SUISSE</div>
        <h3>Contrôles, sources et données manquantes</h3>
        <p>Le système distingue les règles automatiques des éléments qui exigent un paramétrage établissement ou une validation humaine.</p>
      </div>
      <button type="button" class="btn-outline" onclick="closeRhLegalCommandCenterV194()">FERMER</button>
    </div>
    <div class="rh-v194-legal-summary">
      <article><small>Pays / cadre</small><strong id="rh-v194-modal-framework">—</strong></article>
      <article><small>Mois contrôlé</small><strong id="rh-v194-modal-month">—</strong></article>
      <article><small>Empreinte règles</small><strong id="rh-v194-modal-hash">—</strong></article>
      <article><small>État publication</small><strong id="rh-v194-modal-gate">—</strong></article>
    </div>
    <div class="rh-v194-tabbar" role="tablist">
      <button class="active" data-v194-tab="overview" onclick="setRhLegalTabV194('overview',this)">VUE D’ENSEMBLE</button>
      <button data-v194-tab="people" onclick="setRhLegalTabV194('people',this)">DOSSIERS COLLABORATEURS</button>
      <button data-v194-tab="rules" onclick="setRhLegalTabV194('rules',this)">RÈGLES & DROITS</button>
      <button data-v194-tab="sources" onclick="setRhLegalTabV194('sources',this)">SOURCES OFFICIELLES</button>
    </div>
    <div id="rh-v194-tab-overview" class="rh-v194-tab active"></div>
    <div id="rh-v194-tab-people" class="rh-v194-tab"></div>
    <div id="rh-v194-tab-rules" class="rh-v194-tab"></div>
    <div id="rh-v194-tab-sources" class="rh-v194-tab"></div>
    <div class="rh-v194-legal-footer">
      <div><strong>Principe iCHEF :</strong> aucune optimisation IA ne doit contourner un blocage légal détecté.</div>
      <button type="button" class="btn-outline" onclick="openRhPlanningSettingsV103();closeRhLegalCommandCenterV194()">COMPLÉTER LE PROFIL ÉTABLISSEMENT</button>
    </div>
  </div>
</div>



<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v194-legal-command-center"></script>
<!-- iCHEF RH V257 - liaison sûre du Planning Premium PWA, aucune logique RH remplacée. -->
<script id="ichef-rh-planning-premium-handoff-v257"></script>

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v101-marker"></script>
<!-- =========================================================
     iCHEF RH V186 — DEVISE + CONVENTION AUTOMATIQUES
     France / zone EUR prise en charge par le moteur FR -> € + HCR
     Suisse -> CHF + CCNT (L-GAV)
     Le pays reste piloté par la détection client V185.
     ========================================================= -->
<script id="ichef-rh-v186-auto-currency-agreement"></script>
<script id="ichef-rh-v186-marker"></script>
<!-- =========================================================
     iCHEF RH V187 — BRIGADE CONNECTÉE EN TEMPS RÉEL
     Checkbox métier + effectif + ratio -> RH_SETTINGS + serveur
     + bus iCHEF + assistant planning + vues RH synchronisées.
     ========================================================= -->
<script id="ichef-rh-v187-brigade-live-sync"></script>
<script id="ichef-rh-v187-marker"></script>
<!-- =========================================================
     iCHEF RH V188 — SALAIRE BRUT + COÛT HORAIRE BRUT AUTO
     Saisie du brut mensuel, calcul automatique du brut horaire,
     devise automatique € / CHF et synchronisation avec la paie.
     ========================================================= -->
<script id="ichef-rh-v188-gross-salary-hourly-auto"></script>
<script id="ichef-rh-v188-marker"></script>

<script id="ichef-rh-v192-marker"></script>


<script id="ichef-rh-v193-professional-legal-ui"></script>



<!-- V193 · SOURCES OFFICIELLES DE RÉFÉRENCE (vérifiées 29/09/2026)
FR : Code du travail numérique / Service-public · congés payés
     https://code.travail.gouv.fr/fiche-service-public/conges-payes
FR : Légifrance · Convention HCR IDCC 1979
     https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000005670080
FR : Légifrance · Avenant n°6 · jours fériés HCR
     https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000022070668/
CH : CCNT · art. 17 Vacances
     https://l-gav.ch/fr/convention-actuelle/iv-duree-du-travail-et-repos/art-17-vacances
CH : CCNT · art. 18 Jours fériés
     https://l-gav.ch/fr/convention-actuelle/iv-duree-du-travail-et-repos/art-18-jours-feries
CH : CCNT · art. 12 13e salaire
     https://l-gav.ch/fr/convention-actuelle/iii-salaire/art-12-13e-salaire
Protection des données FR : CNIL · durées de conservation RH
     https://cnil.fr/fr/referentiel-durees-conservation-donnees-rh
Protection des données CH : PFPDT · données employeur / salariés
     https://www.edoeb.admin.ch/fr/faq-protection-des-donnees
-->

<!-- V194 · SOURCE SNAPSHOT · vérifié 29/09/2026
FR · HCR IDCC 1979 : https://www.legifrance.gouv.fr/conv_coll/id/KALISCTA000005713679
FR · Congés payés : https://code.travail.gouv.fr/fiche-service-public/conges-payes
FR · SMIC / minimum garanti 2026 : Code du travail numérique + Urssaf ; V194 conserve les dates d'effet.
CH · CCNT art. 12, 15, 16, 17, 18, 21 : https://l-gav.ch/fr/convention-actuelle/
CH · LTr / OLT : https://www.seco.admin.ch/fr/duree-du-travail-et-du-repos
NOTE : le moteur fournit une assistance de conformité à partir du profil configuré. Il ne constitue pas une certification juridique globale et ne doit jamais inventer un accord d'entreprise, une dérogation, une règle cantonale ou une situation individuelle non renseignée.
-->




<script id="ichef-rh-v195-light-pro-marker"></script>


<!-- iCHEF RH V196 · DEVISE AUTOMATIQUE PAR PAYS ÉTABLISSEMENT
     France -> EUR / €
     Suisse -> CHF
     Source prioritaire : établissement / tenant / configuration client.
     Aucun recours à la géolocalisation du navigateur : un manager peut travailler à distance.
-->
<script id="ichef-rh-v196-auto-currency-zone"></script>
<script id="ichef-rh-v196-marker"></script>




<script id="ichef-rh-v197-marker"></script>




<script id="ichef-rh-v198-light-layout-script"></script>

<script id="ichef-rh-v198-marker"></script>




<script id="ichef-rh-v199-assistance-modal-repair"></script>

<script id="ichef-rh-v199-marker"></script>




<script id="ichef-rh-v200-fast-manual-planning"></script>

<script id="ichef-rh-v200-marker"></script>




<script id="ichef-rh-v201-status-touch-fastsave"></script>

<script id="ichef-rh-v201-marker"></script>




<script id="ichef-rh-v202-client-categories"></script>

<script id="ichef-rh-v202-marker"></script>




<script id="ichef-rh-v203-pin-fix"></script>

<script id="ichef-rh-v203-marker"></script>


<script id="ichef-rh-v204-performance-safe"></script>
<script id="ichef-rh-v204-marker"></script>




<script id="ichef-rh-v205-touch-category-actions"></script>

<script id="ichef-rh-v205-marker"></script>




<script id="ichef-rh-v206-bugfix-script"></script>

<script id="ichef-rh-v206-marker"></script>




<script id="ichef-rh-v207-focus-touch"></script>

<script id="ichef-rh-v207-marker"></script>




<script id="ichef-rh-v208-holiday-symbiosis"></script>

<script id="ichef-rh-v208-marker"></script>




<script id="ichef-rh-v209-category-bugfix"></script>

<script id="ichef-rh-v209-marker"></script>

<script id="ichef-rh-v214-fullscreen-bars-fix"></script>

<script id="ichef-rh-v215-colors-weekend"></script>

<script id="ichef-rh-v216-month-menu-mouse-stable"></script>

<script id="ichef-rh-v217-planning-symbiosis"></script>

<script id="ichef-rh-v218-global-stability"></script>

<script id="ichef-rh-v222-pin-active"></script>

<script id="ichef-rh-v223-assistant-menu-colors"></script>

<script id="ichef-rh-v226-dashboard-target"></script>

<script id="ichef-rh-v227-dashboard-bugfix"></script>

<!-- V266: 2e feuille regroupée dans rh.css -->

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v228-dashboard-final"></script>

<!-- V266: 3e feuille regroupée dans rh.css -->
<meta id="ichef-rh-v230-staff-direct-fix-style" data-rh-v264-style-externalized="true">

<meta id="ichef-rh-v231-staff-click-style" data-rh-v264-style-externalized="true">

<meta id="ichef-rh-v232-staff-click-style" data-rh-v264-style-externalized="true">

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v232-staff-click-repaired"></script>

<script id="ichef-rh-v236-source-reelle-stable"></script>

<script id="ichef-rh-v240-marker"></script>

<script id="ichef-rh-v240-style-self-heal"></script>

<script id="ichef-rh-v240-individual-activation-fix"></script>


<!-- =========================================================
     iCHEF RH V245 — DOSSIER COLLABORATEUR CONNECTÉ
     - Bouton COMPLET / À COMPLÉTER connecté
     - Données RH + pièces du coffre sécurisé
     - Aucun document sensible persisté côté navigateur
     - Lecture seule ; modifications via Fiche Employé / Documents
     ========================================================= -->
<!-- V266: 4e feuille regroupée dans rh.css -->

<div class="modal" id="rh-v245-dossier-modal" aria-hidden="true">
  <div class="modal-content rh-v245-shell">
    <div class="rh-v245-head">
      <div>
        <div class="rh-v245-kicker">DOSSIER COLLABORATEUR</div>
        <h3 id="rh-v245-name">Collaborateur</h3>
        <small id="rh-v245-subtitle">Chargement du dossier…</small>
      </div>
      <div class="rh-v245-head-actions">
        <button type="button" class="btn-outline" id="rh-v245-edit-btn">OUVRIR LA FICHE</button>
        <button type="button" class="btn-outline" id="rh-v245-docs-btn">GÉRER LES DOCUMENTS</button>
        <button type="button" class="btn-outline" id="rh-v245-refresh-btn">ACTUALISER</button>
        <button type="button" class="btn-outline" id="rh-v245-close-btn">FERMER</button>
      </div>
    </div>
    <div class="rh-v245-body">
      <div class="rh-v245-summary">
        <div class="rh-v245-kpi"><small>État du dossier</small><strong id="rh-v245-kpi-state">—</strong></div>
        <div class="rh-v245-kpi"><small>Données manquantes</small><strong id="rh-v245-kpi-missing">—</strong></div>
        <div class="rh-v245-kpi"><small>Pièces enregistrées</small><strong id="rh-v245-kpi-docs">—</strong></div>
        <div class="rh-v245-kpi"><small>Référentiel</small><strong id="rh-v245-kpi-framework">—</strong></div>
      </div>

      <section class="rh-v245-section">
        <div class="rh-v245-section-head">
          <h4>À compléter maintenant</h4>
          <span id="rh-v245-critical-state" class="rh-v245-state info">ANALYSE</span>
        </div>
        <div id="rh-v245-missing-list" class="rh-v245-missing-list"></div>
      </section>

      <section class="rh-v245-section">
        <div class="rh-v245-section-head">
          <h4>Données du dossier RH</h4>
          <span class="rh-v245-state info">FICHE EMPLOYÉ</span>
        </div>
        <div id="rh-v245-profile-grid" class="rh-v245-grid"></div>
      </section>

      <section class="rh-v245-section">
        <div class="rh-v245-section-head">
          <h4>Pièces du coffre RH</h4>
          <span id="rh-v245-doc-state" class="rh-v245-state info">CHARGEMENT</span>
        </div>
        <div id="rh-v245-doc-status" class="rh-v245-doc-status">Connexion au coffre documentaire sécurisé…</div>
        <div id="rh-v245-doc-list" class="rh-v245-doc-list"></div>
      </section>

      <div class="rh-v245-note">
        Le statut « À compléter » reprend les données utilisées par le moteur RH légal existant.
        Le coffre documentaire est interrogé en lecture sécurisée avec la session Direction / Manager.
        Une pièce non chargée n’est pas automatiquement qualifiée d’obligation légale : iCHEF distingue
        les données indispensables au moteur des documents à conserver selon la situation du salarié et le pays.
      </div>
    </div>
  </div>
</div>

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v245-dossier-collaborateur-script"></script>


<!-- V266: 5e feuille regroupée dans rh.css -->

<div class="modal" id="rh-v246-alert-modal" aria-hidden="true">
  <div class="modal-content rh-v246-shell">
    <div class="rh-v246-head">
      <div><div class="rh-v246-kicker">CENTRE DES ALERTES RH</div><h3>Alertes légales & opérationnelles</h3></div>
      <div class="rh-v246-actions">
        <button type="button" id="rh-v246-refresh">ACTUALISER</button>
        <button type="button" class="primary" id="rh-v246-analyse">ANALYSER / CORRIGER</button>
        <button type="button" id="rh-v246-close">FERMER</button>
      </div>
    </div>
    <div class="rh-v246-body">
      <div class="rh-v246-summary">
        <div id="rh-v246-count" class="rh-v246-count">0</div>
        <div><strong id="rh-v246-summary-title">Aucune alerte prioritaire</strong><small>Les mêmes alertes que celles déjà calculées par le tableau de bord RH.</small></div>
      </div>
      <div id="rh-v246-alert-list"></div>
      <div class="rh-v246-note">Aucun compteur parallèle : la cloche, les pastilles rouges et cette fenêtre utilisent la même source RH.</div>
    </div>
  </div>
</div>

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v246-alerts-connected-script"></script>


<!-- =========================================================
     iCHEF RH V247 — PLANNING INDIVIDUEL SYNCHRONISÉ / MODIFIABLE
     Corrige le tableau vide dans le shell collaborateur.
     ========================================================= -->
<!-- V266: 6e feuille regroupée dans rh.css -->

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v247-individual-sync-script"></script>


<!-- V266: 7e feuille regroupée dans rh.css -->

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v248-profile-navigation-script"></script>


<!-- =========================================================
     iCHEF RH V249 — ACTIONS FEUILLES D'HEURES + PREUVES PHOTO
     ========================================================= -->
<!-- V266: 8e feuille regroupée dans rh.css -->

<div class="modal" id="rh-v249-proof-modal" aria-hidden="true">
  <div class="modal-content rh-v249-proof-shell">
    <div class="rh-v249-proof-head">
      <strong>PREUVE PHOTO DU POINTAGE</strong>
      <button type="button" id="rh-v249-proof-close">FERMER</button>
    </div>
    <div class="rh-v249-proof-stage">
      <img id="rh-v249-proof-image" alt="Preuve photo de pointage">
    </div>
    <div class="rh-v249-proof-note">
      Affichage temporaire uniquement. La photo n'est pas recopiée dans un autre stockage du navigateur.
    </div>
  </div>
</div>

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v249-timesheet-actions-script"></script>


<script id="ichef-rh-v250-freeze-guard"></script>


<!-- =========================================================
     iCHEF RH V251 — MENU LATÉRAL COMPLET / ADAPTATIF
     ========================================================= -->
<!-- V266: 9e feuille regroupée dans rh.css -->

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v251-sidebar-complete-script"></script>



<!-- iCHEF RH V254 · Correctif contraste : assistance planning uniquement. -->
<!-- V266: 10e feuille regroupée dans rh.css -->


<!-- iCHEF RH V258 : Planning Premium = éditeur unique, RH = miroir officiel en lecture. -->
<meta id="ichef-rh-v258-premium-only-css" data-rh-v264-style-externalized="true">
<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v258-premium-only-script"></script>


<!-- iCHEF RH V259 · retrait des ANCIENS ÉCRANS PLANNING. Les fonctions de lecture RH sont maintenues. -->
<!-- V266: 11e feuille regroupée dans rh.css -->
<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v259-premium-exclusive-script"></script>
<!-- V267 : aperçu officiel lecture seule / transition sécurisée sans quitter RH ; embarqué pour éviter les erreurs 404 -->
<style id="ichef-rh-v267-planning-mirror-css">
/* iCHEF RH V267 — Miroir mensuel lecture seule, Premium seul éditeur */
#ichef-v267-overlay{position:fixed;inset:0;z-index:2147482500;background:#f5f7f9;color:#15232d;display:none;font:500 14px/1.45 Inter,system-ui,Arial,sans-serif}
#ichef-v267-overlay.v267-open{display:flex;flex-direction:column}
#ichef-v267-overlay,#ichef-v267-overlay *{box-sizing:border-box}
#ichef-v267-overlay button,#ichef-v267-overlay select{font:inherit;cursor:pointer}
#ichef-v267-overlay button:focus-visible,#ichef-v267-overlay select:focus-visible{outline:3px solid #be914a;outline-offset:2px}
#ichef-v267-overlay .v267-head{padding:12px 20px;background:#fff;border-bottom:1px solid #dce3e9;display:flex;align-items:center;gap:14px;flex-wrap:wrap;flex:none}
#ichef-v267-overlay .v267-brand{font-size:21px;font-weight:900;letter-spacing:.035em}
#ichef-v267-overlay .v267-brand small{font-size:11px;color:#b48843;font-weight:800}
#ichef-v267-overlay .v267-label{color:#657685;font-size:12px}
#ichef-v267-overlay .v267-spacer{flex:1}
#ichef-v267-overlay .v267-btn{border:1px solid #cbd5dc;padding:10px 14px;border-radius:10px;background:#fff;color:#14212c;font-weight:780;min-height:42px}
#ichef-v267-overlay .v267-btn:hover{background:#f0f5f8}
#ichef-v267-overlay .v267-btn.v267-primary{background:#15232e;color:white;border-color:#15232e}
#ichef-v267-overlay .v267-btn.v267-gold{background:#d9ad59;color:#21190d;border-color:#d9ad59}
#ichef-v267-overlay .v267-content{padding:20px;flex:1;min-height:0;overflow:auto;}
#ichef-v267-overlay .v267-summary{display:flex;gap:12px;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap}
#ichef-v267-overlay .v267-summary h2{margin:0;font-size:22px;font-weight:850}
#ichef-v267-overlay .v267-summary p{margin:2px 0 0;color:#677b89;font-size:12px}
#ichef-v267-overlay .v267-month{display:flex;align-items:center;gap:8px}
#ichef-v267-overlay .v267-card{background:#fff;border:1px solid #dce3e9;border-radius:14px;overflow:hidden;box-shadow:0 8px 30px #0c22320a}
#ichef-v267-overlay .v267-scroll{overflow:auto;max-height:calc(100vh - 225px)}
#ichef-v267-overlay table{border-collapse:separate;border-spacing:0;width:max-content;min-width:100%;table-layout:fixed;font-size:11px}
#ichef-v267-overlay th,#ichef-v267-overlay td{border-right:1px solid #e8edf0;border-bottom:1px solid #e8edf0;padding:8px 5px;text-align:center;min-width:51px;white-space:nowrap}
#ichef-v267-overlay th{background:#f0f4f7;position:sticky;top:0;z-index:2;font-size:10px;color:#48616e}
#ichef-v267-overlay th.v267-name,#ichef-v267-overlay td.v267-name{position:sticky;left:0;z-index:3;text-align:left;min-width:170px;max-width:230px;padding-left:15px;background:white;font-weight:800}
#ichef-v267-overlay th.v267-name{z-index:4;background:#edf2f5}
#ichef-v267-overlay td.v267-free{color:#a6b1bc}
#ichef-v267-overlay td.v267-off{background:#eff0f3;color:#62717a}
#ichef-v267-overlay td.v267-work{background:#e0f5e8;color:#10532b;font-weight:780}
#ichef-v267-overlay td.v267-absence{background:#f9e6df;color:#944d32;font-weight:800}
#ichef-v267-overlay .v267-bottom{padding:12px 16px;color:#627482;background:#fff;border-top:1px solid #e5eaef;display:flex;gap:18px;flex-wrap:wrap;font-size:12px}
#ichef-v267-overlay .v267-state{font-weight:700;color:#1e6d5a}
#ichef-v267-overlay .v267-state.v267-error{color:#a43c3c}
#ichef-v267-overlay .v267-frame{display:none;flex:1;min-height:0;width:100%;border:0;background:#fff}
#ichef-v267-overlay.v267-editing .v267-content{display:none}
#ichef-v267-overlay.v267-editing .v267-frame{display:block}
#ichef-v267-overlay.v267-editing .v267-to-edit{display:none}
@media(max-width:800px){#ichef-v267-overlay .v267-head{padding:10px;gap:7px}#ichef-v267-overlay .v267-label{display:none}#ichef-v267-overlay .v267-brand{font-size:16px}#ichef-v267-overlay .v267-btn{padding:9px;font-size:12px}#ichef-v267-overlay .v267-content{padding:10px}#ichef-v267-overlay .v267-summary h2{font-size:17px}}

</style>
<script id="ichef-rh-v267-planning-mirror-js">
/* iCHEF RH V267 — miroir lecture seule / Premium éditeur unique
   Lit l'API protégée du Planning Premium avec un jeton signé existant.
   Ne conserve ni planning RH ni code PIN dans un cache local. */
(()=>{'use strict';
 const KEY='ichef_planning_premium_auth_v1';
 const DEVICE_KEY='ichef_planning_device_v1';
 const CHANNEL='ichef-planning-premium-events-v1';
 const BASE=(location.hostname==='localhost'||location.hostname==='127.0.0.1')?'http://localhost:10000':'https://tableau-system.onrender.com';
 const VALID_TENANT=/^[A-Za-z0-9_-]{2,80}$/;
 let view=null,frame=null,month=new Date().toISOString().slice(0,7),opened=false,editing=false,working=null;
 let lastRefresh=0,version=0,channel=null;
 function tenant(){const u=new URLSearchParams(location.search).get('tenantID');return String(u||localStorage.getItem('ichef_tenant_id')||'').trim();}
 function getDevice(){let id='';try{id=localStorage.getItem(DEVICE_KEY)||'';}catch(_){}
   if(!id){id=crypto.randomUUID?.()||'device_'+Date.now().toString(36);try{localStorage.setItem(DEVICE_KEY,id);}catch(_){}}return id;}
 function pin(){try{return typeof getRhDirectionAuthPin==='function'?String(getRhDirectionAuthPin()||'').trim():'';}catch(_){return '';}}
 function authSession(){try{const row=JSON.parse(sessionStorage.getItem(KEY)||'null');
   if(row&&row.tenant===tenant()&&row.device===getDevice()&&row.exp>Date.now()+15000&&typeof row.token==='string'&&row.token.length>32)return row;
 }catch(_){}return null;}
 async function fetchJSON(url,options={}){const ctrl=new AbortController();const id=setTimeout(()=>ctrl.abort(),12000);
   try{const resp=await fetch(BASE+url,{cache:'no-store',credentials:'include',signal:ctrl.signal,...options});
   const data=await resp.json().catch(()=>({}));if(!resp.ok||data.success===false){const e=new Error(data.error||'Erreur serveur HTTP '+resp.status);e.status=resp.status;throw e;}return data;
   }finally{clearTimeout(id);}}
 async function session(){const t=tenant();if(!VALID_TENANT.test(t))throw Error('Établissement inconnu. Reconnectez-vous dans RH.');
   const existing=authSession();if(existing)return existing;
   const raw=pin();if(!/^\d{4,12}$/.test(raw))throw Error('Validez votre accès Direction/RH pour consulter le planning.');
   const d=getDevice();const result=await fetchJSON('/api/rh/planning/session',{method:'POST',headers:{'Content-Type':'application/json','X-iCHEF-Tenant':t,'X-iCHEF-Device':d},body:JSON.stringify({tenantID:t,pin:raw,deviceId:d})});
   if(typeof result.accessToken!=='string'||!result.accessToken)throw Error('Session Planning non délivrée par le serveur.');
   const entry={tenant:t,device:d,token:result.accessToken,actor:result.actor||null,exp:Date.now()+Math.max(30,Math.min(7200,Number(result.expiresInSeconds||7200)))*1000-15000};
   try{sessionStorage.setItem(KEY,JSON.stringify(entry));}catch(_){}return entry;
 }
 function stamp(t){return new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});}
 function setState(s,error=false){if(!view)return;const el=view.querySelector('[data-v267="state"]');el.textContent=s;el.classList.toggle('v267-error',error);}
 function elt(tag,className,text){const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=text;return e;}
 function dayView(x){const v=x&&typeof x==='object'?x:{};const status=String(v.status||'');
  if(!status)return {short:'—',title:'Non planifié',cls:'v267-free'};
  const types={off:'REPOS',conge:'CP',maladie:'MAL',recup:'RÉCUP',ferie:'FÉRIÉ',formation:'FORM',accident_travail:'AT',absence_autorisee:'ABS',absence_injustifiee:'ABS',maternite:'MAT',paternite:'PAT',parental:'PAR',enfant_malade:'EFM',evenement_familial:'EVF',deces:'DEUIL',sans_solde:'S/SOLDE'};
  if(status==='off')return {short:'OFF',title:'Repos',cls:'v267-off'};
  if(types[status])return {short:types[status],title:types[status],cls:'v267-absence'};
  if(['present','off_soir','off_matin'].includes(status)){
   const s1=String(v.s1||'').trim(),s2=String(v.s2||'').trim();const label=[s1,s2].filter(Boolean).join(' / ');
   return {short:s1&&s2?'COUP':s1?'MAT':'SOIR',title:label||'Service',cls:'v267-work'};
  }return {short:'ABS',title:status.replace(/_/g,' '),cls:'v267-absence'};
 }
 function render(rows,timesheets){const target=view.querySelector('[data-v267="grid"]');target.textContent='';
   const y=Number(month.slice(0,4)),m=Number(month.slice(5,7)),numDays=new Date(y,m,0).getDate();
   const table=elt('table');table.setAttribute('aria-label','Planning officiel mensuel en lecture seule');
   const head=elt('thead'),tr=elt('tr');tr.append(elt('th','v267-name','Collaborateur'));
   for(let d=1;d<=numDays;d++){const th=elt('th','',String(d));const date=new Date(y,m-1,d);th.title=date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});tr.append(th);}head.append(tr);table.append(head);
   const body=elt('tbody'),all=timesheets?.[month]||{};
   for(const person of rows){const id=String(person.id||person.staffId||''),name=String(person.name||'Collaborateur');if(!id)continue;
     const row=elt('tr');row.append(elt('td','v267-name',name));const days=all[id]||{};
     for(let d=1;d<=numDays;d++){const cell=dayView(days[String(d)]??days[String(d).padStart(2,'0')]);const td=elt('td',cell.cls,cell.short);td.title=`${name} · ${d}/${m}/${y} · ${cell.title}`;row.append(td);}body.append(row);
   }if(!body.children.length){const row=elt('tr'),c=elt('td','','Aucun collaborateur disponible pour ce compte.');c.colSpan=numDays+1;row.append(c);body.append(row);}
   table.append(body);target.append(table);
   view.querySelector('[data-v267="month"]').textContent=new Date(y,m-1,1).toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
   view.querySelector('[data-v267="staff-count"]').textContent=rows.length+' collaborateurs';
 }
 async function refresh(force=false){if(!opened||editing||document.hidden&& !force)return;
   if(working)return working;if(!force&&Date.now()-lastRefresh<12000)return;
   const my=++version;setState('Mise à jour sécurisée…');working=(async()=>{try{const a=await session();
    const r=await fetchJSON('/api/rh/planning/premium/state?tenantID='+encodeURIComponent(a.tenant)+'&month='+month,{headers:{Authorization:'Bearer '+a.token,'X-iCHEF-Tenant':a.tenant,'X-iCHEF-Device':a.device,'Accept':'application/json'}});
    if(my!==version)return;render(Array.isArray(r.staff)?r.staff:[],r.timesheets||{});lastRefresh=Date.now();setState('Synchronisé avec Planning Premium · '+stamp(lastRefresh));
   }catch(e){if(e.status===401||e.status===403){try{sessionStorage.removeItem(KEY);}catch(_){}view?.querySelector('[data-v267="grid"]')?.replaceChildren(elt('p','', 'Session expirée : reconnectez-vous dans RH.'));}setState(e.message||'Connexion indisponible',true);}}
   )();try{await working;}finally{working=null;}}
 function addMonths(delta){const y=Number(month.slice(0,4)),m=Number(month.slice(5,7));const d=new Date(y,m-1+delta,1);month=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;version++;lastRefresh=0;if(working){void working.finally(()=>refresh(true));}else void refresh(true);}
 function close(){if(!view)return;editing=false;opened=false;version++;view.classList.remove('v267-open','v267-editing');frame?.removeAttribute('src');view.querySelector('[data-v267="grid"]').textContent='';document.body.style.removeProperty('overflow');}
 function show(){if(!view)create();opened=true;editing=false;view.classList.add('v267-open');view.classList.remove('v267-editing');document.body.style.overflow='hidden';view.querySelector('[data-v267="grid"]').replaceChildren(elt('p','', 'Chargement sécurisé du planning…'));lastRefresh=0;void refresh(true);}
 async function openEditor(){if(!view)create();opened=true;view.classList.add('v267-open');document.body.style.overflow='hidden';setState('Vérification des droits…');
   try{const a=await session();const uri=new URL('/planning-rh/',location.origin);uri.searchParams.set('tenantID',a.tenant);uri.searchParams.set('rhEmbedded','1');
     editing=true;view.classList.add('v267-editing');frame.src=uri.pathname+uri.search;
   }catch(e){editing=false;view.classList.remove('v267-editing');setState(e.message||'Authentification impossible.',true);}
 }
 function returnMirror(){if(!view)return;editing=false;view.classList.remove('v267-editing');frame.removeAttribute('src');lastRefresh=0;void refresh(true);}
 function create(){if(view)return;view=elt('section');view.id='ichef-v267-overlay';view.setAttribute('role','dialog');view.setAttribute('aria-label','Planning officiel RH');view.setAttribute('aria-modal','true');
   view.innerHTML=`<div class="v267-head"><div class="v267-brand">iCHEF <small>RH</small></div><div class="v267-label">PLANNING GÉNÉRAL · LECTURE SEULE</div><span class="v267-spacer"></span><button type="button" class="v267-btn v267-to-edit v267-gold" data-v267="edit">MODIFIER DANS PLANNING PREMIUM →</button><button type="button" class="v267-btn" data-v267="back">← REVENIR À LA VUE RH</button><button type="button" class="v267-btn" data-v267="close">FERMER</button></div><div class="v267-content"><div class="v267-summary"><div><h2>Planning officiel de l'équipe</h2><p>Copie en direct de TIMESHEETS_MASTER · Aucune modification possible depuis RH.</p></div><div class="v267-month"><button type="button" class="v267-btn" data-v267="prev" aria-label="Mois précédent">‹</button><strong data-v267="month">—</strong><button type="button" class="v267-btn" data-v267="next" aria-label="Mois suivant">›</button><button type="button" class="v267-btn" data-v267="refresh">↻</button></div></div><div class="v267-card"><div class="v267-scroll" data-v267="grid"><p style="padding:24px">Identification en cours…</p></div><div class="v267-bottom"><span data-v267="state" class="v267-state" aria-live="polite">En attente de connexion</span><span data-v267="staff-count"></span></div></div></div><iframe class="v267-frame" title="Planning Premium — édition officielle" referrerpolicy="same-origin" allow="" loading="eager"></iframe>`;
   document.body.append(view);frame=view.querySelector('iframe');
   view.querySelector('[data-v267="edit"]').addEventListener('click',()=>void openEditor());
   view.querySelector('[data-v267="back"]').addEventListener('click',()=>{if(editing)returnMirror();else close();});
   view.querySelector('[data-v267="close"]').addEventListener('click',close);
   view.querySelector('[data-v267="prev"]').addEventListener('click',()=>addMonths(-1));
   view.querySelector('[data-v267="next"]').addEventListener('click',()=>addMonths(1));
   view.querySelector('[data-v267="refresh"]').addEventListener('click',()=>{lastRefresh=0;void refresh(true);});
 }
 // V324 : le tableau de bord pouvait attendre indéfiniment : il appelait
 // ICHEF_RH_PREMIUM_MIRROR.refresh(), qui n'existait pas. On expose uniquement
 // la demande de session officielle déjà sécurisée (aucune validation locale).
 let ichefV324SessionPromise=null;
 async function ichefV324EnsureSession(){
   const existing=authSession();if(existing)return existing;
   if(ichefV324SessionPromise)return ichefV324SessionPromise;
   ichefV324SessionPromise=session();
   try{return await ichefV324SessionPromise;}
   finally{ichefV324SessionPromise=null;}
 }
 window.ICHEF_RH_PREMIUM_MIRROR=Object.freeze({refresh:ichefV324EnsureSession});
 window.iChefRhPlanningBridgeV267={openMirror:show,openEditor,close,refresh:()=>refresh(true)};
 // Intercepte uniquement les entrées Planning, avant les anciens listeners.
 document.addEventListener('click',event=>{
   const nav=event.target.closest?.('#rh-v226-sidebar [data-v226-nav="planning"], #rh-v236-side [data-v236-nav="planning"]');
   if(!nav)return;event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();window.iChefOpenPlanningRH();
 },true);
 window.addEventListener('message',event=>{
   if(event.origin!==location.origin||event.source!==frame?.contentWindow)return;
   if(!event.data||event.data.type!=='ICHEF_PREMIUM_RETURN_RH')return;
   returnMirror();
 });
 try{channel=new BroadcastChannel(CHANNEL);channel.onmessage=e=>{if(e?.data?.tenant===tenant()&&e.data.type==='PLANNING_CHANGED'){lastRefresh=0;void refresh(true);}};}catch(_){}
 window.addEventListener('focus',()=>{if(opened&&!editing)void refresh();});
 document.addEventListener('visibilitychange',()=>{if(opened&&!editing&&!document.hidden)void refresh();});
 setInterval(()=>{if(opened&&!editing&&!document.hidden)void refresh();},30000);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened&&!editing)close();});
})();

</script>
<script id="ichef-rh-features-v266" src="./rh-modules.js?v=338"></script>

<style id="ichef-rh-planning-integral-v279-style">
/* V278 — Tableau de bord : un seul planning officiel visible dans la page.
   Les anciens panneaux restent dans le DOM afin de préserver les fonctionnalités RH. */
#rh-v226-primary{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:12px!important;align-items:stretch!important}
#rh-v226-primary > .rh-v259-entry{display:none!important}
#rh-v226-primary > article.rh-v226-card:first-of-type{display:none!important}
#rh-v226-primary > .rh-v278-panel{display:block!important;grid-column:1/-1!important;min-width:0!important;background:#fff!important;color:#142333!important;border:1px solid #dde5e9!important;border-radius:16px!important;padding:16px!important;box-shadow:0 4px 16px rgba(17,34,51,.04);}
#rh-v278-panel,#rh-v278-panel *{box-sizing:border-box}
#rh-v278-panel{font:500 12px/1.35 Inter,Arial,sans-serif}
#rh-v278-panel button{cursor:pointer;font-family:inherit}
#rh-v278-panel .v278-header{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px}
#rh-v278-panel .v278-eyebrow{font-size:9px;font-weight:900;letter-spacing:1.2px;color:#56717a}
#rh-v278-panel .v278-headline{margin:3px 0 0;font-size:20px;font-weight:900;line-height:1.15;color:#0e1d2b}
#rh-v278-panel .v278-build{display:inline-block;font-size:9px;color:#248067;font-weight:900;padding:4px 7px;border:1px solid #c2e7d7;border-radius:7px;background:#effaf4;margin-left:8px;vertical-align:middle}
#rh-v278-panel .v278-open{border:1px solid #142333;border-radius:8px;background:#142333;color:#fff;padding:8px 13px;font-size:10px;font-weight:900;white-space:nowrap}
#rh-v278-panel .v278-tools{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:5px 0 9px}
#rh-v278-panel .v278-range{font-weight:900;color:#1b3543;min-width:155px}
#rh-v278-panel .v278-buttons{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
#rh-v278-panel .v278-buttons button{border:1px solid #d6e1e8;border-radius:8px;background:#fff;color:#263c4d;font-weight:850;min-height:32px;padding:6px 10px;font-size:11px}
#rh-v278-panel .v278-buttons button[aria-pressed="true"]{background:#15232e;border-color:#15232e;color:#fff}
#rh-v278-panel .v278-buttons button:hover{border-color:#c8a36a}
#rh-v278-panel .v278-scroll{overflow:auto;max-width:100%;max-height:325px;border:1px solid #dce5eb;border-radius:11px;scrollbar-gutter:stable;background:white}
#rh-v278-panel .v278-grid{border-spacing:0;border-collapse:separate;min-width:100%;width:max-content;table-layout:fixed;margin:0!important;font-size:11px}
#rh-v278-panel th,#rh-v278-panel td{padding:0!important;border-bottom:1px solid #e9eef1;border-right:1px solid #e9eef1;text-align:center;white-space:nowrap}
#rh-v278-panel thead th{position:sticky;top:0;z-index:3;background:#f1f5f7;color:#344f60;font-size:10px;padding:10px 5px!important;min-width:92px}
#rh-v278-panel .v278-person{position:sticky;left:0;z-index:4;background:#fff;min-width:170px;max-width:210px;width:185px;overflow:hidden;text-overflow:ellipsis;text-align:left;padding:8px 12px!important;font-weight:850;color:#192e3c;font-size:11px}
#rh-v278-panel thead .v278-person{background:#edf3f5;z-index:5}
/* V279 — Le nom ouvre la fiche RH, chaque case reste liée à l'éditeur Premium. */
#rh-v278-panel .v279-staff-open{display:block;width:100%;min-height:35px;text-align:left;border:0;background:transparent;color:inherit;font:inherit;font-weight:900;cursor:pointer;border-radius:6px;padding:5px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#rh-v278-panel .v279-staff-open:hover{background:#edf7f3;color:#086c57;text-decoration:underline;text-underline-offset:3px}
#rh-v278-panel .v279-staff-open:focus-visible{outline:2px solid #b28b3c;outline-offset:1px}
#rh-v278-panel .v278-cell{min-height:48px;min-width:91px;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px;border:0;border-radius:0;background:white;color:#2e4655;line-height:1.2}
#rh-v278-panel .v278-cell strong{font-size:10px;font-weight:900}
#rh-v278-panel .v278-cell small{font-size:9px;color:inherit;font-weight:700;white-space:pre-line}
#rh-v278-panel .v278-cell.work{background:#e3f6ea;color:#17543c}
#rh-v278-panel .v278-cell.off{background:#f0f2f5;color:#626e78}
#rh-v278-panel .v278-cell.abs{background:#fff0e7;color:#8a5036}
#rh-v278-panel .v278-cell.empty{color:#8896a2}
#rh-v278-panel .v278-cell:hover,#rh-v278-panel .v278-cell:focus-visible{outline:2px solid #ca9b45;outline-offset:-2px;filter:brightness(.97)}
#rh-v278-panel .v278-help{margin-top:8px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:#58707f;font-size:10px}
#rh-v278-panel .v278-state{font-weight:700}
#rh-v278-panel .v278-state.error{color:#b03c32}
#rh-v278-panel .v278-message{min-height:100px;padding:28px 16px;display:grid;place-items:center;text-align:center;font-size:12px;color:#52687a}
#rh-v278-panel .v278-message.error{color:#a83f36}
@media(max-width:760px){#rh-v278-panel .v278-headline{font-size:17px}#rh-v226-primary > .rh-v278-panel{padding:12px!important}#rh-v278-panel .v278-scroll{max-height:300px}#rh-v278-panel .v278-person{min-width:120px;width:125px;max-width:125px}#rh-v278-panel .v278-cell{min-width:80px}}
</style>
<script id="ichef-rh-planning-integral-v279-script">
(()=>{'use strict';
  if(window.__ICHEF_RH_PLANNING_INTEGRAL_V278__)return;
  window.__ICHEF_RH_PLANNING_INTEGRAL_V278__=true;
  // Le tableau de bord est une LECTURE de l'API Premium. Le clic bascule
  // vers l'éditeur Premium authentifié; aucune écriture RH parallèle.
  const AUTH='ichef_planning_premium_auth_v1',DEVICE='ichef_planning_device_v1',JUMP='ichef_rh_premium_jump_v1';
  const BASE=(['localhost','127.0.0.1'].includes(location.hostname))?'http://localhost:10000':'https://tableau-system.onrender.com';
  const $=id=>document.getElementById(id);
  const tenant=()=>String(new URLSearchParams(location.search).get('tenantID')||localStorage.getItem('ichef_tenant_id')||'').trim();
  const valid=/^[A-Za-z0-9_-]{2,80}$/;
  const dayISO=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const parseISO=s=>new Date(s+'T12:00:00');
  const plusDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
  const monday=d=>plusDays(d,-(d.getDay()+6)%7);
  const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let cursor=new Date();cursor.setHours(12,0,0,0);
  let mode='week',host=null,requestSerial=0,loading=false,rerun=false,lastSignature='',lastAt=0,lastResult=null;
  function auth(){try{const a=JSON.parse(sessionStorage.getItem(AUTH)||'null');
    const device=localStorage.getItem(DEVICE)||'';
    if(a&&a.tenant===tenant()&&a.device===device&&typeof a.token==='string'&&a.token.length>30&&Number(a.exp)>Date.now()+15000)
      return {token:a.token,device};
  }catch(_){}return null;}
  function dates(){
    if(mode==='day')return [new Date(cursor)];
    if(mode==='week'){const start=monday(cursor);return Array.from({length:7},(_,i)=>plusDays(start,i));}
    return Array.from({length:new Date(cursor.getFullYear(),cursor.getMonth()+1,0).getDate()},(_,i)=>new Date(cursor.getFullYear(),cursor.getMonth(),i+1,12));
  }
  function dateLabel(days){const a=days[0],b=days[days.length-1];
    if(mode==='month')return a.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
    if(mode==='day')return a.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
    return a.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+' – '+b.toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
  }
  function mount(){
    const root=$('rh-v226-primary');if(!root)return false;
    let panel=$('rh-v278-panel');
    if(!panel){
      panel=document.createElement('section');panel.id='rh-v278-panel';panel.className='rh-v278-panel';
      panel.setAttribute('aria-label','Planning officiel de l’équipe');
      panel.innerHTML=`<div class="v278-header"><div><div class="v278-eyebrow">PLANNING OFFICIEL · SOURCE UNIQUE <span class="v278-build">V279 · FICHES COLLABORATEURS</span></div><h2 class="v278-headline">Planning RH Premium</h2></div><button class="v278-open" type="button" data-v278="open">OUVRIR LE PLANNING COMPLET →</button></div><div class="v278-tools"><span class="v278-range">Planning en cours…</span><div class="v278-buttons"><button type="button" data-v278="prev" aria-label="Période précédente">‹</button><button type="button" data-v278="next" aria-label="Période suivante">›</button><button type="button" data-v278="day">Jour</button><button type="button" data-v278="week">Semaine</button><button type="button" data-v278="month">Mois</button><button type="button" data-v278="reload" title="Actualiser">↻</button></div></div><div class="v278-scroll"><div class="v278-message" role="status">Chargement de votre planning…</div></div><div class="v278-help"><span class="v278-state" role="status" aria-live="polite">Connexion à l’API Premium…</span><span>Cliquez sur un nom pour ouvrir sa fiche RH · sur une case pour modifier le jour dans Planning Premium.</span></div>`;
      root.prepend(panel);
      panel.addEventListener('click',e=>{
        const staffButton=e.target.closest('button[data-v279-staff-id]');
        if(staffButton){
          e.preventDefault();e.stopPropagation();
          openStaffProfile(staffButton.dataset.v279StaffId,staffButton.dataset.v279StaffName);
          return;
        }
        const cell=e.target.closest('button[data-v278-id]');
        if(cell){e.preventDefault();e.stopPropagation();navigate(cell.dataset.v278Id,cell.dataset.v278Date);return;}
        const b=e.target.closest('button[data-v278]');if(!b)return;
        const a=b.dataset.v278;
        if(a==='open')return openFull();
        if(a==='reload')return void load(true);
        if(['day','week','month'].includes(a)){mode=a;void load(true);return;}
        if(a==='prev'||a==='next'){const v=a==='prev'?-1:1;
          cursor=mode==='month'?new Date(cursor.getFullYear(),cursor.getMonth()+v,1,12):plusDays(cursor,v*(mode==='week'?7:1));void load(true);}
      });
    }
    host=panel;return true;
  }
  function message(text,error=false){if(!mount())return;
    host.querySelector('.v278-scroll').innerHTML='<div class="v278-message'+(error?' error':'')+'">'+safe(text)+'</div>';
    const state=host.querySelector('.v278-state');state.textContent=error?'Synchronisation indisponible':'En attente de session autorisée';state.classList.toggle('error',error);
  }
  function openFull(){const t=tenant();if(!valid.test(t))return message('Établissement non reconnu.',true);
    void window.iChefOpenPlanningRH();
  }
  function navigate(id,date){const t=tenant();if(!valid.test(t)||!auth())return message('Session RH expirée : reconnectez-vous pour modifier le planning.',true);
    if(!id||!/^\d{4}-\d{2}-\d{2}$/.test(date))return;
    try{sessionStorage.setItem(JUMP,JSON.stringify({tenant:t,staffId:id,date,created:Date.now()}));}
    catch(_){return message('Stockage de session indisponible : ouvrez le planning complet.',true);}
    void window.iChefOpenPlanningRH({jump:true});
  }
  // V279 : les identifiants Premium et RH sont résolus avant toute navigation.
  // Aucun PIN n'est exposé dans l'URL ou le tableau, et aucune donnée n'est écrite.
  function openStaffProfile(premiumId,premiumName){
    const info=(text)=>{
      const state=host?.querySelector('.v278-state');
      if(state){state.textContent=text;state.classList.add('error');}
    };
    let directory=[];
    try{directory=typeof getDir==='function'?getDir():[];}catch(error){
      console.warn('[iCHEF RH V279] Annuaire RH indisponible',error);
    }
    if(!Array.isArray(directory)||!directory.length){
      info('Annuaire RH indisponible : ouvrez la section Équipe et vérifiez votre connexion.');
      return false;
    }
    const matches=directory.filter(x=>x&&String(x.id)===String(premiumId));
    let staff=matches.length===1?matches[0]:null;
    // Fallback UNIQUEMENT sur un nom strictement unique, pour éviter d'ouvrir une autre fiche.
    if(!staff){
      const normalized=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim().toLocaleLowerCase('fr');
      const byName=directory.filter(x=>x&&normalized(x.name)===normalized(premiumName));
      if(byName.length===1)staff=byName[0];
    }
    if(!staff){
      info('Fiche RH introuvable ou nom ambigu : vérifiez la synchronisation du collaborateur dans Équipe.');
      return false;
    }
    try{
      // Réutilise le chemin de navigation RH existant : écran individuel, KPI et planning.
      const existing=window.iChefOpenStaffPlanningFromDashboardV232||window.ICHEF_RH_V232?.openStaffPlanning;
      if(typeof existing==='function' && existing(staff.id)===true)return true;
      if(typeof window.openInterface==='function' && typeof window.selectStaff==='function'){
        window.openInterface('hr');
        requestAnimationFrame(()=>{
          const selected=window.selectStaff(staff.id);
          if(selected===false){info('Impossible d’ouvrir la fiche RH sélectionnée.');return;}
          window.__ICHEF_V239_SELECTED_STAFF_ID__=String(staff.id);
          try{window.ICHEF_RH_V236?.updateIndividual?.();}catch(_){ }
        });
        return true;
      }
      // Dernière solution : ouvrir la vraie fiche RH déjà protégée par la session Direction.
      if(typeof window.openStaffModal==='function' && staff.id){
        window.openStaffModal(staff.id);
        return true;
      }
      info('Ouverture de la fiche RH indisponible : rechargez le module RH.');
      return false;
    }catch(error){
      console.warn('[iCHEF RH V279] Ouverture de la fiche',error);
      info('Impossible d’ouvrir la fiche du collaborateur.');
      return false;
    }
  }
  // V318 : navigation depuis le nom du collaborateur dans Planning Premium.
  // Résolution via l'annuaire RH existant + contrôle de la session active.
  const V318_KEY='ichef_rh_open_profile_v318';
  const v318Read=()=>{try{
    const raw=sessionStorage.getItem(V318_KEY);if(!raw)return null;
    const data=JSON.parse(raw);
    if(!data || data.type!=='ICHEF_RH_OPEN_STAFF_PROFILE_V318' ||
       data.tenantID!==tenant() || !valid.test(tenant()) ||
       !Number.isFinite(Number(data.at)) || Date.now()-Number(data.at)>60000 ||
       Date.now()<Number(data.at)-5000 ||
       typeof data.staffId!=='string' || data.staffId.length>160 ||
       typeof data.staffName!=='string' || data.staffName.length>180){
      sessionStorage.removeItem(V318_KEY);return null;
    }
    return data;
  }catch(_){try{sessionStorage.removeItem(V318_KEY);}catch(_){}return null;}};
  function v318Open(data){
    if(!data || !auth())return false;
    const result=openStaffProfile(data.staffId,data.staffName);
    return result===true;
  }
  function v318ConsumeIncoming(){
    const data=v318Read();if(!data)return;
    let attempts=0;
    const probe=()=>{
      if(v318Read()===null)return;
      // Les données RH peuvent arriver après DOMContentLoaded; pas de faux clic.
      let dir=[];try{dir=typeof getDir==='function'?getDir():[];}catch(_){}
      if(auth() && Array.isArray(dir) && dir.length){
        try{sessionStorage.removeItem(V318_KEY);}catch(_){}
        v318Open(data);return;
      }
      if(++attempts<16)setTimeout(probe,350);
      else {try{sessionStorage.removeItem(V318_KEY);}catch(_){}console.warn('[iCHEF RH V318] Fiche non ouverte : session ou annuaire indisponible.');}
    };
    probe();
  }
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin || !event.data ||
       event.data.type!=='ICHEF_RH_OPEN_STAFF_PROFILE_V318')return;
    const iframe=document.querySelector('#ichef-v267-overlay iframe.v267-frame');
    if(!iframe || event.source!==iframe.contentWindow ||
       event.data.tenantID!==tenant() || !auth())return;
    if(typeof event.data.staffId!=='string'||event.data.staffId.length>160||
       typeof event.data.staffName!=='string'||event.data.staffName.length>180)return;
    // Ferme seulement l'éditeur du planning, sans déconnexion.
    try{window.iChefRhPlanningBridgeV267?.close?.();}catch(_){}
    v318Open(event.data);
  });
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',v318ConsumeIncoming,{once:true});
  else v318ConsumeIncoming();
  function label(v){const s=String(v?.status||'');if(!s)return {kind:'empty',name:'+',hours:''};
    if(['present','off_matin','off_soir'].includes(s)){
      const x=[v.s1,v.s2].filter(Boolean).map(z=>String(z).replace(/-(?=\d{2}:\d{2}$)/,'–'));
      return {kind:'work',name:x.length===2?'COUPURE':'SERVICE',hours:x.join(' / ')};
    }
    if(s==='off')return {kind:'off',name:'REPOS',hours:''};
    const names={conge:'CP',maladie:'MAL',recup:'RÉCUP',ferie:'FÉRIÉ',formation:'FORM',absence_autorisee:'ABS',absence_injustifiee:'ABS',accident_travail:'AT',maternite:'MAT',paternite:'PAT',parental:'PAR',enfant_malade:'ENF',evenement_familial:'ÉVÉN',deces:'DEUIL',sans_solde:'SANS SOLDE'};
    return {kind:'abs',name:names[s]||'ABSENCE',hours:''};
  }
  function render(ds,results){if(!host)return;
    const monthly=new Map(results.map(r=>[r.__month,r]));const first=results[0];
    host.querySelector('.v278-range').textContent=dateLabel(ds);
    for(const b of host.querySelectorAll('[data-v278="day"],[data-v278="week"],[data-v278="month"]'))b.setAttribute('aria-pressed',String(b.dataset.v278===mode));
    let html='<table class="v278-grid" aria-label="Planning RH Premium, cliquer sur une case pour ouvrir l’édition"><thead><tr><th class="v278-person">Collaborateur</th>';
    for(const d of ds)html+='<th title="'+safe(d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+'">'+safe(d.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric'}))+'</th>';
    html+='</tr></thead><tbody>';
    for(const p of first.staff){if(p?.id===undefined||p?.id===null)continue;
      const id=String(p.id),name=String(p.name||'Collaborateur');
      html+='<tr><th scope="row" class="v278-person"><button type="button" class="v279-staff-open" data-v279-staff-id="'+safe(id)+'" data-v279-staff-name="'+safe(name)+'" title="'+safe('Ouvrir la fiche RH de '+name)+'" aria-label="'+safe('Ouvrir la fiche RH de '+name)+'">'+safe(name)+'</button></th>';
      for(const d of ds){const date=dayISO(d),mm=date.slice(0,7),r=monthly.get(mm),bucket=r?.timesheets?.[mm]?.[id],v=bucket?.[String(d.getDate())]||bucket?.[String(d.getDate()).padStart(2,'0')];
        const l=label(v),hint=name+' · '+date+' · '+l.name+(l.hours?' '+l.hours:'');
        html+='<td><button type="button" class="v278-cell '+l.kind+'" data-v278-id="'+safe(id)+'" data-v278-date="'+date+'" aria-label="'+safe('Modifier '+hint)+'" title="'+safe(hint)+'"><strong>'+safe(l.name)+'</strong>'+(l.hours?'<small>'+safe(l.hours)+'</small>':'')+'</button></td>';
      }
      html+='</tr>';
    }
    if(!first.staff.length)html+='<tr><td colspan="'+(ds.length+1)+'">Aucun collaborateur dans ce planning.</td></tr>';
    html+='</tbody></table>';
    host.querySelector('.v278-scroll').innerHTML=html;
    const status=host.querySelector('.v278-state');status.classList.remove('error');status.textContent='✓ Planning officiel synchronisé · '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  }
  async function load(force=false){
    if(!mount()||document.hidden)return;
    const ds=dates(),signature=mode+':'+dayISO(ds[0])+':'+dayISO(ds[ds.length-1]);
    if(loading){if(force)rerun=true;return;}
    if(!force&&signature===lastSignature&&Date.now()-lastAt<25000)return;
    const t=tenant();if(!valid.test(t)){message('Connectez-vous à votre établissement pour afficher le planning.',true);return;}
    host.querySelector('.v278-range').textContent=dateLabel(ds);
    let a=auth();
    if(!a){
      const status=host.querySelector('.v278-state');
      if(status)status.textContent='Vérification sécurisée de votre accès Planning Premium…';
      try{
        const connector=window.ICHEF_RH_PREMIUM_MIRROR;
        if(!connector||typeof connector.refresh!=='function')throw Error('Connecteur Planning Premium non chargé. Actualisez la page.');
        await connector.refresh();
      }catch(e){
        const reason=String(e?.message||'Session RH indisponible');
        message('Accès au planning : '+reason+' Cliquez sur ↻ pour réessayer.',true);
        return;
      }
      a=auth();
    }
    if(!a){message('Session Planning Premium non délivrée. Reconnectez-vous en Direction/RH, puis cliquez sur ↻.',true);return;}
    const stamp=++requestSerial;loading=true;
    host.querySelector('.v278-range').textContent=dateLabel(ds);
    host.querySelector('.v278-state').textContent='Chargement des horaires officiels…';
    try{
      const months=[...new Set(ds.map(d=>dayISO(d).slice(0,7)))];
      const res=await Promise.all(months.map(async mm=>{
        const c=new AbortController(),to=setTimeout(()=>c.abort(),12500);
        try{const response=await fetch(BASE+'/api/rh/planning/premium/state?tenantID='+encodeURIComponent(t)+'&month='+mm,{credentials:'include',cache:'no-store',signal:c.signal,headers:{Authorization:'Bearer '+a.token,'X-iCHEF-Device':a.device,'X-iCHEF-Tenant':t,'Accept':'application/json'}});
          const data=await response.json().catch(()=>({}));
          if(!response.ok||data.success===false)throw new Error(data.error||'HTTP '+response.status);
          if(data.tenantID!==t||!Array.isArray(data.staff)||!data.timesheets||typeof data.timesheets!=='object')throw Error('Réponse serveur non vérifiée.');
          return {...data,__month:mm};
        }finally{clearTimeout(to);}
      }));
      if(stamp===requestSerial){render(ds,res);lastAt=Date.now();lastSignature=signature;lastResult=res;}
    }catch(e){if(stamp===requestSerial)message('Lecture du planning indisponible : '+String(e?.message||'vérifiez le serveur'),true);}
    finally{loading=false;if(rerun){rerun=false;void load(true);}}
  }
  // L'ancienne carte est générée dynamiquement par rh-modules.js.
  // Initialiser l'affichage dès que son conteneur existe, même si V259 arrive après.
  function start(){if(mount())void load(true);else{
      let count=0;const timer=setInterval(()=>{count++;if(mount()){clearInterval(timer);void load(true);}else if(count>60)clearInterval(timer);},500);
    }
    window.addEventListener('focus',()=>void load(true));
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)void load(true);});
    document.addEventListener('ichef:premium:rh-synced',()=>void load(true));
    window.addEventListener('pageshow',()=>void load(true));
    try{const bc=new BroadcastChannel('ichef-planning-premium-events-v1');bc.onmessage=e=>{if(e.data?.type==='PLANNING_CHANGED'&&e.data.tenant===tenant())void load(true);};}catch(_){}
    setInterval(()=>{if(!document.hidden)void load(false);},10000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
</script>

<!-- iCHEF RH V280 · invitations collaborateurs par Direction / RH autorisés
     Ajout autonome: aucune modification des PIN, sessions RH, planning ou synchronisation. -->
<style id="ichef-rh-staff-invites-v280-style">
.rh-v280-from-staff{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin:10px 0 16px}
.rh-v280-from-staff small{flex:1 1 230px;font-size:.75rem;color:var(--text-muted,#95a6af);line-height:1.45}
#rh-staff-invites-v280[hidden]{display:none!important}
#rh-staff-invites-v280{position:fixed;inset:0;z-index:2147482600;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Inter,system-ui,sans-serif;color:#eef2f5}
#rh-staff-invites-v280 *{box-sizing:border-box}
.rh-v280-panel{width:min(850px,100%);max-height:min(91vh,900px);overflow:auto;border:1px solid #47525c;border-radius:20px;background:#111a22;box-shadow:0 32px 75px #000b}
.rh-v280-head{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;padding:23px;border-bottom:1px solid #34414c}
.rh-v280-kicker{font-size:.69rem;color:#d8b974;letter-spacing:1.5px;font-weight:900}
.rh-v280-head h2{font-size:1.35rem;color:#fff;margin:7px 0}
.rh-v280-head p{font-size:.82rem;color:#acbac4;margin:0;line-height:1.45}
.rh-v280-body{padding:20px 23px 26px}
.rh-v280-tools{display:flex;gap:9px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
.rh-v280-tools input{background:#070e15;color:#fff;min-height:43px;flex:1 1 220px;border:1px solid #49535e;border-radius:10px;padding:8px 13px;min-width:0;font:inherit}
.rh-v280-btn{background:#d9b366;color:#141414;border:0;border-radius:10px;padding:11px 13px;font-size:.78rem;min-height:42px;cursor:pointer;font-weight:900}
.rh-v280-btn.secondary{background:#283541;border:1px solid #5a6771;color:#fff}
.rh-v280-btn:disabled{opacity:.55;cursor:not-allowed}
.rh-v280-link{display:block;margin-bottom:16px;background:#152632;border:1px solid #2e5564;border-radius:10px;padding:12px;color:#dae7ec;font-size:.79rem;line-height:1.5}
.rh-v280-link a{color:#9fd5ee;text-decoration:underline;overflow-wrap:anywhere}
.rh-v280-msg{font-size:.82rem;min-height:26px;line-height:1.45;color:#bed0d7;margin:8px 0}
.rh-v280-msg.error{color:#ffafaf}.rh-v280-msg.success{color:#8fdfb8}.rh-v280-msg.warning{color:#f2ca79}
.rh-v280-rows{display:grid;gap:8px;max-height:52vh;overflow-y:auto}
.rh-v280-row{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;border:1px solid #31414c;border-radius:12px;background:#0c141b;padding:12px 14px}
.rh-v280-person{flex:1 1 240px;min-width:0}
.rh-v280-person strong{display:block;font-size:.89rem;overflow-wrap:anywhere}
.rh-v280-person small{display:block;font-size:.74rem;color:#adbac4;line-height:1.5;overflow-wrap:anywhere}
.rh-v280-status{font-size:.67rem;font-weight:900;color:#cdd5db;background:#1d2c37;border:1px solid #435365;border-radius:999px;padding:7px 9px}
.rh-v280-status.active{color:#7ce0b2;border-color:#356c54}.rh-v280-status.pending{color:#efd08a;border-color:#7b6944}
@media(max-width:650px){.rh-v280-panel{max-height:95dvh}.rh-v280-head,.rh-v280-body{padding:15px}.rh-v280-btn{flex:0 0 auto}.rh-v280-row .rh-v280-btn{width:100%}}
</style>
<div id="rh-staff-invites-v280" hidden role="dialog" aria-modal="true" aria-labelledby="rh-v280-title">
 <div class="rh-v280-panel">
  <div class="rh-v280-head"><div><div class="rh-v280-kicker">ICHEF RH · ACCÈS COLLABORATEURS</div>
   <h2 id="rh-v280-title">Invitations iCHEF Staff</h2>
   <p>Invitez vos collaborateurs directement depuis les RH. Seuls les responsables autorisés peuvent envoyer les e-mails.</p>
  </div><button type="button" class="rh-v280-btn secondary" id="rh-v280-close">FERMER</button></div>
  <div class="rh-v280-body">
   <div class="rh-v280-link"><strong>Installation sur le téléphone</strong> · <a href="https://os.ichef.ch/installer-staff.html" target="_blank" rel="noopener noreferrer">os.ichef.ch/installer-staff.html ↗</a><br>
   Le collaborateur recevra son invitation personnelle par e-mail. L'adresse d'installation est publique ; le code d'activation, lui, reste privé.</div>
   <div class="rh-v280-tools"><input type="search" id="rh-v280-search" placeholder="Rechercher un collaborateur..." aria-label="Rechercher un collaborateur"><button class="rh-v280-btn secondary" type="button" id="rh-v280-refresh">ACTUALISER</button></div>
   <div id="rh-v280-status" class="rh-v280-msg" role="status" aria-live="polite">Connexion sécurisée en attente…</div>
   <div id="rh-v280-list" class="rh-v280-rows"></div>
  </div>
 </div>
</div>
<script id="ichef-rh-invitations-v280">
(() => {
 'use strict';
 const INSTALL_URL='https://os.ichef.ch/installer-staff.html';
 const modal=document.getElementById('rh-staff-invites-v280');
 if(!modal)return;
 const list=modal.querySelector('#rh-v280-list');
 const status=modal.querySelector('#rh-v280-status');
 const search=modal.querySelector('#rh-v280-search');
 const refresh=modal.querySelector('#rh-v280-refresh');
 const close=modal.querySelector('#rh-v280-close');
 let rows=[],emailConfigured=true,busy=false,token='',tokenExpires=0,needsReview=false;
 const SYNC_CHANNEL='ichef-staff-invitations-v1';
 let syncChannel=null;
 function tenant(){return String((typeof tenantID_JS!=='undefined'?tenantID_JS:'')||'').trim();}
 function server(){return String((typeof SERVER_URL_JS!=='undefined'?SERVER_URL_JS:'https://tableau-system.onrender.com')).replace(/\/$/,'');}
 function device(){return String((typeof RH_DEVICE_ID!=='undefined'?RH_DEVICE_ID:localStorage.getItem('ichef_device_id'))||'').trim();}
 function pin(){return String(typeof getRhDirectionAuthPin==='function'?(getRhDirectionAuthPin()||''):'').trim();}
 function authorizedView(){
   // Le PIN RH n'existe qu'après vérification Direction côté serveur,
   // même lorsque la fiche Équipe est ouverte et que le hub est masqué.
   // Le backend revérifie systématiquement les droits pour chaque action.
   return /^\d{4,12}$/.test(pin());
 }
 function msg(text='',kind=''){status.textContent=String(text);status.className='rh-v280-msg'+(kind?' '+kind:'');}
 function button(text,kind=''){const b=document.createElement('button');b.type='button';b.className='rh-v280-btn'+(kind?' '+kind:'');b.textContent=text;return b;}
 async function json(url,init={},timeout=18000){
   const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),timeout);
   try{
     const r=await fetch(server()+url,{...init,cache:'no-store',credentials:'omit',signal:ctrl.signal});
     const d=await r.json().catch(()=>({}));
     if(!r.ok||d.success!==true){const e=new Error(d.error||('Serveur iCHEF : HTTP '+r.status));e.status=r.status;throw e;}
     return d;
   }catch(e){if(e.name==='AbortError')throw Error('Le serveur iCHEF ne répond pas. Vérifiez la connexion.');throw e;}
   finally{clearTimeout(timer);}
 }
 async function ensureSession(){
   if(!authorizedView())throw Error('Accès Direction / RH non actif. Reconnectez-vous avec votre PIN.');
   if(token&&Date.now()<tokenExpires-45000)return token;
   token='';tokenExpires=0;
   const t=tenant(),d=device();
   if(!t||!d)throw Error('Établissement ou appareil non identifié.');
   const session=await json('/api/rh/documents/session',{
     method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-iCHEF-Tenant':t,'X-iCHEF-Device':d},
     body:JSON.stringify({tenantID:t,pin:pin(),deviceId:d})
   });
   if(!session.accessToken)throw Error('Le serveur n’a pas délivré la session RH sécurisée.');
   token=session.accessToken;tokenExpires=Date.now()+Math.min(2*3600,Math.max(60,Number(session.expiresInSeconds||7200)))*1000;
   return token;
 }
 async function api(path,method='GET',body=null,timeout=18000){
   const bearer=await ensureSession();
   if(!authorizedView())throw Error('Session RH terminée.');
   const headers={'Accept':'application/json','Authorization':'Bearer '+bearer,'X-iCHEF-Tenant':tenant(),'X-iCHEF-Device':device()};
   if(body!==null)headers['Content-Type']='application/json';
   return json(path,{method,headers,body:body===null?undefined:JSON.stringify(body)},timeout);
 }
 function render(){
   list.replaceChildren();
   const q=search.value.toLocaleLowerCase('fr').trim();
   const visible=rows.filter(r=>(String(r.name||'')+' '+String(r.role||'')).toLocaleLowerCase('fr').includes(q));
   if(!visible.length){const p=document.createElement('p');p.textContent=q?'Aucun collaborateur trouvé.':'Aucun collaborateur disponible.';list.append(p);return;}
   for(const row of visible){
     const box=document.createElement('div');box.className='rh-v280-row';
     const person=document.createElement('div');person.className='rh-v280-person';
     const name=document.createElement('strong');name.textContent=row.name||'Collaborateur';
     const sub=document.createElement('small');sub.textContent=[row.role||'Personnel',row.maskedEmail||(row.emailReady?'E-mail enregistré':'E-MAIL RH MANQUANT')].join(' · ');
     person.append(name,sub);
     const state=document.createElement('span');state.className='rh-v280-status'+(row.status==='ACTIVÉ'?' active':row.status==='EN_ATTENTE'?' pending':'');state.textContent=String(row.status||'NON_ACTIVÉ').replace('_',' ');
     const label=!row.emailReady?'E-MAIL MANQUANT':row.status==='EN_ATTENTE'?'RENVOYER UNE INVITATION':row.status==='ACTIVÉ'?'INVITER UN APPAREIL':'ENVOYER UNE INVITATION';
     const send=button(label);send.disabled=busy||!row.emailReady||emailConfigured===false||needsReview;
     send.addEventListener('click',()=>void sendInvitation(row));
     box.append(person,state,send);list.append(box);
   }
 }
 async function load({silent=false}={}){
   if(busy||modal.hidden)return;
   if(silent&&document.visibilityState==='hidden')return;
   busy=true;
   if(!silent){msg('Chargement sécurisé des collaborateurs…');render();}
   try{
     const d=await api('/api/staff/activation/admin/staff');
     rows=Array.isArray(d.staff)?d.staff:[];
     emailConfigured=d.activationEmailConfigured!==false;
     if(!silent){
       if(needsReview){
         msg('Un envoi précédent n’est pas confirmé. Vérifiez l’e-mail avant de relancer une invitation.','warning');
       }else{
         msg(emailConfigured?'Liste synchronisée avec Administration. Choisissez un collaborateur.':'Service e-mail du serveur non configuré.',emailConfigured?'':'error');
       }
     }
   }catch(e){
     // Sur un rafraîchissement silencieux, conserver la liste affichée si le réseau coupe.
     if(!silent){rows=[];msg('Invitations indisponibles : '+e.message,'error');}
   }finally{busy=false;render();}
 }
 async function sendInvitation(row){
   if(busy||needsReview||!row?.id||!row.emailReady||emailConfigured===false)return;
   if(row.status==='EN_ATTENTE'&&!confirm('Une invitation existe déjà. Un renvoi est-il vraiment nécessaire ?'))return;
   if(row.status==='ACTIVÉ'&&!confirm('Ce collaborateur a déjà un accès. Envoyer une invitation pour un nouvel appareil ?'))return;
   busy=true;render();msg('Envoi sécurisé de l’invitation individuelle…');
   try{
     const sent=await api('/api/staff/activation/manager/invite','POST',{staffId:String(row.id)},55000);
     if(sent.sent!==true&&sent.status!=='ALREADY_SENT')throw Error('Envoi non confirmé.');
     const masked=sent.maskedEmail||row.maskedEmail||'l’adresse RH enregistrée';
     msg(sent.status==='ALREADY_SENT'
       ? '✓ Invitation déjà envoyée récemment à '+masked+'. Vérifiez la boîte e-mail avant un renvoi.'
       : '✓ Invitation envoyée à '+masked+'. Le message contient les boutons INSTALLER ICHEF STAFF et ACTIVER MON COMPTE.','success');
     // Statut confirmé exclusivement par le serveur commun RH/Admin.
     announce();
   }catch(e){
     msg(e.message+' Si l’envoi est incertain, vérifiez la boîte e-mail avant de réessayer.','error');
     needsReview=e.status===503;
   }finally{
     busy=false;render();
     // Après tout envoi, relire l'état réel plutôt que forcer EN_ATTENTE localement.
     if(!modal.hidden)void load({silent:true});
   }
 }
 async function open(){
   if(!authorizedView()){
     alert('Ouvrez d’abord l’espace Direction / RH avec un PIN autorisé.');return;
   }
   modal.hidden=false;
   search.value='';
   await load();
 }
 function dismiss(){
   if(busy)return;
   modal.hidden=true;token='';tokenExpires=0;rows=[];needsReview=false;list.replaceChildren();msg('');
 }
 // Les deux interfaces lisent la même API et le même établissement.
 function announce(){
   try{syncChannel?.postMessage({tenant:tenant(),type:'changed'});}catch(_){}
 }
 function liveRefresh(){
   if(modal.hidden||busy||document.visibilityState==='hidden')return;
   void load({silent:true});
 }
 try{
   if('BroadcastChannel' in window){
     syncChannel=new BroadcastChannel(SYNC_CHANNEL);
     syncChannel.addEventListener('message',e=>{
       if(e.data?.type==='changed' && e.data.tenant===tenant())liveRefresh();
     });
   }
 }catch(_){syncChannel=null;}
 // Le polling léger permet la synchronisation entre PC/téléphones distincts.
 window.setInterval(liveRefresh,20000);
 window.addEventListener('focus',liveRefresh);
 document.addEventListener('visibilitychange',()=>{
   if(document.visibilityState==='visible')liveRefresh();
 });
 window.openRhStaffInvitesV280=open;
 refresh.addEventListener('click',()=>void load());
 search.addEventListener('input',render);
 close.addEventListener('click',dismiss);
 modal.addEventListener('click',e=>{if(e.target===modal)dismiss();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)dismiss();});
 // Pas de stockage de jeton ni de PIN : fermeture explicite ou déconnexion purge la session locale.
 const logout=document.querySelector('.rh-cockpit-logout');
 logout?.addEventListener('click',()=>{if(!busy)dismiss();},{capture:true});
})();
</script>


<!-- iCHEF RH V282 : fiche collaborateur / planning individuel, LECTURE SEULE. -->
<style id="ichef-rh-v282-profile-fix">
/* Éviter la grande carte « Planning officiel » avant l'identité du salarié. */
#hr-interface.rh-v236-individual-mode #rh-v236-content > .rh-v259-entry{display:none!important}
#rh-v282-personal{background:#fff;color:#182a37;border:1px solid #dfe6eb;border-radius:14px;min-width:0;margin:8px 0 14px;padding:13px 15px;font-family:Inter,system-ui,Arial,sans-serif}
#rh-v282-personal[hidden]{display:none!important}
#rh-v282-personal .v282-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:11px}
#rh-v282-personal h2{font-size:15px;line-height:1.25;margin:0;color:#142c3b;font-weight:850}
#rh-v282-personal .v282-small{font-size:10px;line-height:1.5;color:#667b88;margin:3px 0 0}
#rh-v282-personal .v282-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#rh-v282-personal .v282-actions button{border:1px solid #cbdbe3;border-radius:8px;background:#fff;color:#213744;padding:7px 11px;font-size:11px;min-height:34px;font-weight:750;cursor:pointer}
#rh-v282-personal #rh-v282-open{color:#fff;background:#142d3b;border-color:#142d3b}
#rh-v282-personal #rh-v282-state{margin:4px 0 9px;font-size:11px;color:#476477;min-height:16px;line-height:1.4}
#rh-v282-personal #rh-v282-state.v282-error{color:#a64743}
#rh-v282-personal .v282-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;min-width:0}
#rh-v282-personal .v282-wday{text-align:center;font-size:10px;font-weight:850;color:#667784;padding:4px}
#rh-v282-personal .v282-day{border:1px solid #e4eaf0;min-width:0;border-radius:8px;background:#f8fafb;padding:6px;min-height:48px;display:flex;flex-direction:column;gap:3px}
#rh-v282-personal .v282-day.today{border-color:#98bcca}
#rh-v282-personal .v282-day.blank{background:transparent;border:0}
#rh-v282-personal .v282-day strong{font-size:11px}
#rh-v282-personal .v282-day .v282-label{font-size:9px;line-height:1.15;font-weight:760;overflow-wrap:anywhere}
#rh-v282-personal .v282-day .v282-hours{font-size:9px;line-height:1.15;white-space:normal;overflow-wrap:anywhere}
#rh-v282-personal .v282-day.work{background:#e6f4ed;color:#225740}
#rh-v282-personal .v282-day.rest{background:#f0f3f6;color:#64717a}
#rh-v282-personal .v282-day.leave{background:#fff2e4;color:#875a31}
#rh-v282-personal .v282-day.unknown{color:#74838c}
@media(max-width:720px){#rh-v282-personal{padding:10px;margin:7px 0}#rh-v282-personal .v282-calendar{gap:3px}#rh-v282-personal .v282-day{padding:4px;min-height:46px}#rh-v282-personal .v282-day .v282-hours{font-size:8px}}
</style>
<script id="ichef-rh-v282-profile-fix-script">
(()=>{'use strict';
 if(window.__ICHEF_RH_PROFILE_V282__)return;
 window.__ICHEF_RH_PROFILE_V282__=true;
 // Lecture de la MÊME API que Planning Premium; aucune écriture dans RH/pointages.
 const AUTH='ichef_planning_premium_auth_v1',DEVICE='ichef_planning_device_v1';
 const JUMP='ichef_rh_premium_jump_v1';
 const BASE=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?'http://localhost:10000':'https://tableau-system.onrender.com';
 const $=id=>document.getElementById(id);
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const normalize=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim().toLocaleLowerCase('fr');
 const tenant=()=>String(new URLSearchParams(location.search).get('tenantID')||localStorage.getItem('ichef_tenant_id')||'').trim();
 const safeTenant=t=>/^[A-Za-z0-9_-]{2,80}$/.test(t);
 const monthOf=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
 const nowMonth=()=>{const input=$('month-selector')?.value;return /^\d{4}-(0[1-9]|1[0-2])$/.test(input||'')?input:monthOf(new Date());};
 const selected=()=>{
   const id=String(window.__ICHEF_V239_SELECTED_STAFF_ID__||'').trim();
   let rows=[];try{rows=typeof getDir==='function'?getDir():[];}catch(_){}
   return Array.isArray(rows)?rows.find(s=>s&&String(s.id)===id)||null:null;
 };
 let pane=null,lastKey='',stamp=0,busy=false,repeat=false,remoteStaffId=null;
 function mount(){
   const host=$('rh-v236-content'),stats=$('rh-v236-kpis-secondary');
   if(!host||!stats)return false;
   if(!pane){
     pane=document.createElement('section');pane.id='rh-v282-personal';pane.hidden=true;
     pane.setAttribute('aria-label','Planning mensuel personnel, lecture seule');
     pane.innerHTML=`<div class="v282-head"><div><h2>Planning individuel</h2><p class="v282-small">Horaires officiels · consultation uniquement</p></div><div class="v282-actions"><button type="button" id="rh-v282-prev" aria-label="Mois précédent">‹</button><strong id="rh-v282-month" style="font-size:12px"></strong><button type="button" id="rh-v282-next" aria-label="Mois suivant">›</button><button type="button" id="rh-v282-open">Ouvrir le planning</button></div></div><div id="rh-v282-state" role="status" aria-live="polite"></div><div class="v282-calendar" id="rh-v282-calendar"></div>`;
     pane.addEventListener('click',e=>{
       const b=e.target.closest('button');if(!b)return;
       if(b.id==='rh-v282-open'){openPremium();return;}
       const dir=b.id==='rh-v282-prev'?-1:b.id==='rh-v282-next'?1:0;
       if(!dir)return;
       const picker=$('month-selector');let input=nowMonth();const [yy,mm]=input.split('-').map(Number);
       const date=new Date(yy,mm-1+dir,1,12);input=monthOf(date);
       if(picker){picker.value=input;try{if(typeof handleMonthChange==='function')handleMonthChange();}catch(e){console.warn('[RH V282] mois',e);}}
       void load(true,input);
     });
   }
   if(pane.parentElement!==host || stats.nextElementSibling!==pane)stats.insertAdjacentElement('afterend',pane);
   // Une fiche ne doit pas afficher une seconde carte du planning général avant l'identité.
   host.querySelectorAll(':scope > .rh-v259-entry').forEach(el=>{el.hidden=true;});
   return true;
 }
 function state(msg,err=false){const node=$('rh-v282-state');if(node){node.textContent=msg;node.classList.toggle('v282-error',err);}}
 function token(){try{const a=JSON.parse(sessionStorage.getItem(AUTH)||'null');
   const d=localStorage.getItem(DEVICE)||'';
   if(a&&a.tenant===tenant()&&a.device===d&&typeof a.token==='string'&&a.token.length>30&&Number(a.exp)>Date.now()+15000)return {token:a.token,device:d};
 }catch(_){}return null;}
 function openPremium(){
   const t=tenant();if(!safeTenant(t))return void state('Établissement non reconnu.',true);
   // Aucune navigation vers la fiche d'un autre salarié en cas d'identifiants différents.
   const staff=selected();const id=remoteStaffId;
   if(staff&&id){try{sessionStorage.setItem(JUMP,JSON.stringify({tenant:t,staffId:id,date:nowMonth()+'-01',created:Date.now()}));
     void window.iChefOpenPlanningRH({jump:true});return;
   }catch(_){}}
   void window.iChefOpenPlanningRH();
 }
 function label(v){
   if(!v||!v.status)return ['unknown','—',''];
   const st=String(v.status),times=[v.s1,v.s2].filter(Boolean).map(String).join(' / ');
   if(['present','off_matin','off_soir'].includes(st))return ['work','TRAVAIL',times];
   if(st==='off')return ['rest','REPOS',''];
   const labels={conge:'CONGÉ',recup:'RÉCUP.',ferie:'FÉRIÉ',maladie:'MALADIE',formation:'FORMATION',absence_autorisee:'ABSENCE',absence_injustifiee:'ABSENCE',accident_travail:'ACCIDENT',maternite:'MATERNITÉ',paternite:'PATERNITÉ',parental:'PARENTAL',enfant_malade:'ENFANT MALADE',sans_solde:'SANS SOLDE'};
   return ['leave',labels[st]||st.toUpperCase(),''];
 }
 function render(data,month,premiumId){
   const [y,m]=month.split('-').map(Number);const count=new Date(y,m,0).getDate();
   const offset=(new Date(y,m-1,1).getDay()+6)%7;
   const weekdays=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
   let html=weekdays.map(s=>'<div class="v282-wday">'+s+'</div>').join('');
   for(let i=0;i<offset;i++)html+='<div class="v282-day blank" aria-hidden="true"></div>';
   const monthData=data?.timesheets?.[month]?.[premiumId]||{};
   const today=new Date(),todayMonth=monthOf(today);
   for(let d=1;d<=count;d++){
     const item=monthData[String(d)]||monthData[String(d).padStart(2,'0')],x=label(item);
     const date=month+'-'+String(d).padStart(2,'0');
     html+='<div class="v282-day '+x[0]+(todayMonth===month&&today.getDate()===d?' today':'')+'" title="'+esc(date+' '+x[1]+' '+x[2])+'"><strong>'+d+'</strong><span class="v282-label">'+esc(x[1])+'</span>'+(x[2]?'<span class="v282-hours">'+esc(x[2])+'</span>':'')+'</div>';
   }
   $('rh-v282-month').textContent=new Date(y,m-1,1,12).toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
   $('rh-v282-calendar').innerHTML=html;
   state('Planning officiel consulté · '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}));
 }
 async function load(force=false,desiredMonth){
   if(!mount())return;
   const hr=$('hr-interface');if(!hr?.classList.contains('rh-v236-individual-mode')){pane.hidden=true;return;}
   const person=selected();if(!person){pane.hidden=true;return;}
   pane.hidden=false;
   const month=desiredMonth||nowMonth();
   const key=tenant()+'|'+String(person.id)+'|'+month;
   if(!force&&key===lastKey)return;
   if(busy){repeat=true;return;}
   busy=true;lastKey=key;const request=++stamp;remoteStaffId=null;
   $('rh-v282-month').textContent=new Date(Number(month.slice(0,4)),Number(month.slice(5,7))-1,1).toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
   state('Chargement du planning individuel…');
   try{
     const t=tenant();if(!safeTenant(t))throw new Error('Établissement non reconnu.');
     let a=token();if(!a){try{await window.ICHEF_RH_PREMIUM_MIRROR?.refresh?.(true);}catch(_){}a=token();}
     if(!a)throw new Error('Session Planning Premium indisponible. Ouvrez le planning pour vous connecter.');
     const c=new AbortController(),timer=setTimeout(()=>c.abort(),12500);
     let response,data;
     try{response=await fetch(BASE+'/api/rh/planning/premium/state?tenantID='+encodeURIComponent(t)+'&month='+month,{credentials:'include',cache:'no-store',signal:c.signal,headers:{Authorization:'Bearer '+a.token,'X-iCHEF-Device':a.device,'X-iCHEF-Tenant':t,Accept:'application/json'}});
       data=await response.json().catch(()=>({}));
     }finally{clearTimeout(timer);}
     if(!response.ok||data?.success===false)throw new Error('Lecture du planning refusée ('+response.status+').');
     if(data?.tenantID!==t||!Array.isArray(data.staff)||!data.timesheets||typeof data.timesheets!=='object')throw new Error('Réponse du serveur non vérifiée.');
     const matches=data.staff.filter(s=>String(s?.id)===String(person.id));
     let actual=matches.length===1?matches[0]:null;
     if(!actual){const same=data.staff.filter(s=>normalize(s?.name)===normalize(person.name));if(same.length===1)actual=same[0];}
     if(request!==stamp || String(selected()?.id)!==String(person.id))return;
     if(!actual){
       $('rh-v282-calendar').replaceChildren();
       state('Ce collaborateur n’est pas associé de manière unique au planning officiel.',true);return;
     }
     remoteStaffId=String(actual.id);render(data,month,remoteStaffId);
   }catch(error){if(request===stamp){$('rh-v282-calendar').replaceChildren();state(String(error?.message||'Lecture impossible.'),true);}}
   finally{busy=false;if(repeat){repeat=false;void load(true);}}
 }
 let queued=0;
 function schedule(force=false){clearTimeout(queued);queued=setTimeout(()=>{void load(force);},force?90:260);}
 function start(){
   if(!mount()){let retry=0;const timer=setInterval(()=>{if(mount()||++retry>=45){clearInterval(timer);if(pane)schedule(true);}},400);}else schedule(true);
   window.addEventListener('ichef:staff-selected',()=>schedule(true));
   window.addEventListener('ichef:profile-navigation',()=>schedule(true));
   window.addEventListener('ichef:premium:rh-synced',()=>schedule(true));
   window.addEventListener('focus',()=>schedule(false));
   document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(false);});
   $('month-selector')?.addEventListener('change',()=>schedule(true));
   const observer=new MutationObserver(()=>{
     if($('hr-interface')?.classList.contains('rh-v236-individual-mode')&&selected()){
       if(pane?.hidden)schedule(true);
     }else if(pane&&!pane.hidden)pane.hidden=true;
   });
   if($('hr-interface'))observer.observe($('hr-interface'),{attributes:true,attributeFilter:['class']});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
</script>


<!-- iCHEF RH V283 — Lisibilite des invitations collaborateurs, styles uniquement. -->
<style id="ichef-rh-v283-staff-invitations-contrast">
/* Styles isolés de la fenêtre Invitations Staff. Aucun changement de logique, de comptes ou de droits. */
#rh-staff-invites-v280[hidden]{display:none!important;}
#rh-staff-invites-v280{
  color:#1a2d39!important;
  background:rgba(9,20,29,.73)!important;
  padding:clamp(8px,2.2vw,22px)!important;
  font-size:14px;
}
#rh-staff-invites-v280 .rh-v280-panel{
  display:flex!important;
  flex-direction:column!important;
  width:min(920px,100%)!important;
  max-height:calc(100vh - 24px)!important;
  max-height:calc(100dvh - 24px)!important;
  min-height:0!important;
  overflow:hidden!important;
  background:#ffffff!important;
  border:1px solid #dae4eb!important;
  border-radius:18px!important;
  box-shadow:0 26px 80px rgba(7,20,34,.38)!important;
}
#rh-staff-invites-v280 .rh-v280-head{
  flex:0 0 auto!important;
  background:#f8fafc!important;
  color:#152b3a!important;
  border-bottom:1px solid #dce5ec!important;
  padding:22px 24px!important;
}
#rh-staff-invites-v280 .rh-v280-kicker{
  color:#41617a!important;
  font-size:12px!important;
  letter-spacing:1.2px!important;
  font-weight:850!important;
}
#rh-staff-invites-v280 .rh-v280-head h2,
#rh-staff-invites-v280 #rh-v280-title{
  color:#102632!important;
  font-size:clamp(21px,2.1vw,27px)!important;
  font-weight:850!important;
  line-height:1.2!important;
  margin:8px 0!important;
}
#rh-staff-invites-v280 .rh-v280-head p{
  color:#475d6c!important;
  font-size:14px!important;
  line-height:1.55!important;
}
#rh-staff-invites-v280 .rh-v280-body{
  min-height:0!important;
  flex:1 1 auto!important;
  overflow-y:auto!important;
  padding:22px 24px 25px!important;
  background:#fff!important;
  color:#20323d!important;
  scrollbar-color:#b2c1cb #f2f5f7;
  overscroll-behavior:contain;
}
#rh-staff-invites-v280 .rh-v280-link{
  margin-bottom:18px!important;
  background:#edf6fa!important;
  border:1px solid #c8e1ec!important;
  border-left:4px solid #3982a4!important;
  border-radius:11px!important;
  color:#21475c!important;
  padding:14px 16px!important;
  font-size:14px!important;
  line-height:1.55!important;
}
#rh-staff-invites-v280 .rh-v280-link strong{color:#15394e!important;}
#rh-staff-invites-v280 .rh-v280-link a{
  color:#075e8a!important;
  text-decoration:underline!important;
  font-weight:750!important;
}
#rh-staff-invites-v280 .rh-v280-tools{gap:12px!important;margin-bottom:12px!important;}
#rh-staff-invites-v280 .rh-v280-tools input,
#rh-staff-invites-v280 #rh-v280-search{
  background:#fff!important;
  color:#1b2d39!important;
  border:1px solid #aebec9!important;
  border-radius:10px!important;
  min-height:48px!important;
  font-size:15px!important;
  box-shadow:none!important;
}
#rh-staff-invites-v280 #rh-v280-search::placeholder{color:#657986!important;opacity:1;}
#rh-staff-invites-v280 .rh-v280-msg,
#rh-staff-invites-v280 #rh-v280-status{
  color:#425e6d!important;
  font-size:14px!important;
  line-height:1.5!important;
  min-height:26px!important;
}
#rh-staff-invites-v280 .rh-v280-msg.error{color:#a83232!important;}
#rh-staff-invites-v280 .rh-v280-msg.success{color:#116947!important;}
#rh-staff-invites-v280 .rh-v280-msg.warning{color:#8a5b12!important;}
#rh-staff-invites-v280 .rh-v280-rows{
  max-height:none!important;
  overflow:visible!important;
  display:grid!important;
  gap:10px!important;
  color:#243c4c!important;
}
#rh-staff-invites-v280 .rh-v280-row{
  display:grid!important;
  grid-template-columns:minmax(0,1fr) auto auto!important;
  justify-content:stretch!important;
  align-items:center!important;
  gap:14px!important;
  background:#f9fbfc!important;
  border:1px solid #d9e3eb!important;
  border-radius:12px!important;
  padding:14px 16px!important;
  color:#1b2e3c!important;
}
#rh-staff-invites-v280 .rh-v280-person{
  min-width:0!important;
  color:#1b2e3c!important;
}
#rh-staff-invites-v280 .rh-v280-person strong{
  display:block!important;
  color:#152938!important;
  font-size:16px!important;
  line-height:1.4!important;
  font-weight:850!important;
  overflow-wrap:anywhere;
}
#rh-staff-invites-v280 .rh-v280-person small{
  display:block!important;
  color:#536a79!important;
  font-size:13px!important;
  line-height:1.5!important;
  overflow-wrap:anywhere;
}
#rh-staff-invites-v280 .rh-v280-status{
  justify-self:end!important;
  padding:7px 10px!important;
  border:1px solid #bbc9d3!important;
  background:#eaf0f4!important;
  color:#3b5362!important;
  font-size:12px!important;
  font-weight:800!important;
  white-space:nowrap;
}
#rh-staff-invites-v280 .rh-v280-status.active{
  color:#126143!important;
  border-color:#a9d8c2!important;
  background:#e6f5ed!important;
}
#rh-staff-invites-v280 .rh-v280-status.pending{
  color:#8a5809!important;
  border-color:#ead3a7!important;
  background:#fff4de!important;
}
#rh-staff-invites-v280 .rh-v280-btn{
  background:#173343!important;
  color:#fff!important;
  border:1px solid #173343!important;
  border-radius:10px!important;
  min-height:44px!important;
  padding:11px 15px!important;
  font-size:13px!important;
  font-weight:800!important;
  line-height:1.3!important;
  text-align:center!important;
  white-space:normal!important;
  box-shadow:none!important;
}
#rh-staff-invites-v280 .rh-v280-btn.secondary{
  color:#183749!important;
  background:#fff!important;
  border:1px solid #a5b7c4!important;
}
#rh-staff-invites-v280 .rh-v280-btn:not(:disabled):hover{
  background:#26546b!important;
  border-color:#26546b!important;
  color:#fff!important;
}
#rh-staff-invites-v280 .rh-v280-btn.secondary:not(:disabled):hover{
  background:#edf4f8!important;
  border-color:#7799ae!important;
  color:#173343!important;
}
#rh-staff-invites-v280 .rh-v280-btn:disabled{
  background:#eef1f4!important;
  color:#667782!important;
  border-color:#d4dfe6!important;
  opacity:1!important;
  cursor:not-allowed!important;
}
#rh-staff-invites-v280 :is(button,input,a):focus-visible{
  outline:3px solid #3982a4!important;
  outline-offset:2px!important;
}
@media(max-width:700px){
 #rh-staff-invites-v280 .rh-v280-panel{max-height:calc(100dvh - 12px)!important;}
 #rh-staff-invites-v280 .rh-v280-head{padding:15px!important;gap:10px!important;}
 #rh-staff-invites-v280 .rh-v280-head h2{font-size:21px!important;}
 #rh-staff-invites-v280 .rh-v280-head p{font-size:12px!important;}
 #rh-staff-invites-v280 .rh-v280-body{padding:14px!important;}
 #rh-staff-invites-v280 .rh-v280-row{grid-template-columns:minmax(0,1fr) auto!important;gap:8px!important;padding:12px!important;}
 #rh-staff-invites-v280 .rh-v280-person{grid-column:1/-1!important;}
 #rh-staff-invites-v280 .rh-v280-status{grid-column:1!important;justify-self:start!important;}
 #rh-staff-invites-v280 .rh-v280-row .rh-v280-btn{grid-column:2!important;width:auto!important;max-width:100%!important;}
 #rh-staff-invites-v280 .rh-v280-link{font-size:12px!important;}
}
@media(max-width:400px){
 #rh-staff-invites-v280 .rh-v280-row{grid-template-columns:minmax(0,1fr)!important;}
 #rh-staff-invites-v280 .rh-v280-status,
 #rh-staff-invites-v280 .rh-v280-row .rh-v280-btn{grid-column:1!important;justify-self:stretch!important;}
 #rh-staff-invites-v280 .rh-v280-head .rh-v280-btn{padding:7px 9px!important;font-size:11px!important;}
}
</style>

<style id="ichef-rh-v287-annuaire-style">
/* V287 : annuaire RH par secteur — lecture seule des données existantes. */
#hr-interface > #rh-v287-directory {
  display:block!important;flex:0 0 auto!important;position:relative!important;
  width:calc(100% - 64px);max-width:1600px;min-width:0;
  margin:16px auto 24px!important;padding:20px!important;
  background:#fff!important;color:#132331!important;
  border:1px solid #dce4e9!important;border-radius:17px!important;
  box-shadow:0 8px 30px rgba(15,35,50,.055)!important;
  font:500 13px/1.45 Inter,system-ui,Arial,sans-serif!important;
}
#hr-interface.rh-v236-individual-mode > #rh-v287-directory {display:none!important}
#rh-v287-directory *,#rh-v287-directory *::before,#rh-v287-directory *::after{box-sizing:border-box!important}
#rh-v287-directory .v287-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:16px}
#rh-v287-directory .v287-kicker{display:block;color:#527687;font-weight:900;letter-spacing:1.15px;font-size:10px}
#rh-v287-directory h2{margin:4px 0 3px!important;color:#14222e!important;font-size:clamp(20px,2vw,26px)!important;line-height:1.2!important;font-weight:900!important}
#rh-v287-directory .v287-sub{margin:0;color:#607584;font-size:12px}
#rh-v287-directory .v287-actions{display:flex;gap:8px;flex-wrap:wrap}
#rh-v287-directory button{font:inherit;cursor:pointer}
#rh-v287-directory .v287-btn{min-height:42px;padding:9px 13px;border-radius:9px;border:1px solid #cad7df;background:#fff;color:#173445;font-size:12px;font-weight:850;white-space:normal}
#rh-v287-directory .v287-btn:hover{background:#edf4f7;border-color:#8fb0c1}
#rh-v287-directory .v287-btn.primary{background:#152934;color:white;border-color:#152934}
#rh-v287-directory .v287-btn.primary:hover{background:#285167}
#rh-v287-directory .v287-btn:disabled{opacity:.5;cursor:not-allowed}
#rh-v287-directory .v287-tools{display:grid;grid-template-columns:minmax(200px,1fr) minmax(180px,240px) auto;gap:9px;margin-bottom:12px}
#rh-v287-directory .v287-tools input,#rh-v287-directory .v287-tools select{background:#fff!important;color:#233a48!important;border:1px solid #ccd8df!important;border-radius:9px!important;height:43px!important;min-width:0!important;width:100%!important;padding:8px 12px!important;font:600 13px Inter,Arial,sans-serif!important}
#rh-v287-directory .v287-tools input::placeholder{color:#788b98!important}
#rh-v287-directory :is(input,select,button):focus-visible{outline:3px solid #4c9ec4!important;outline-offset:2px!important}
#rh-v287-directory .v287-statebar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:0 0 12px;font-size:11px;color:#607482}
#rh-v287-directory .v287-statebar [data-v287-status]{font-weight:740}
#rh-v287-directory .v287-status-warning{color:#a45424!important}
#rh-v287-directory .v287-groups{display:grid;gap:12px;max-height:min(56vh,650px);overflow-y:auto;overscroll-behavior:contain;padding:2px 3px 4px;scrollbar-width:thin}
#rh-v287-directory .v287-group{min-width:0;border:1px solid #e1e8ed;border-radius:12px;background:#fbfcfd;overflow:hidden}
#rh-v287-directory .v287-group-title{padding:10px 14px;background:#eef3f6;color:#203a4b;display:flex;align-items:center;gap:10px;font-size:13px;font-weight:900}
#rh-v287-directory .v287-count{border:1px solid #c8dbe5;background:white;color:#3c657a;border-radius:99px;padding:2px 9px;font-size:11px;font-weight:900}
#rh-v287-directory .v287-rows{display:grid;gap:0}
#rh-v287-directory .v287-row{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(120px,.9fr) minmax(100px,.6fr) auto;gap:10px;align-items:center;padding:11px 14px;background:#fff;border-top:1px solid #e8eef2;min-width:0}
#rh-v287-directory .v287-identity{display:flex;gap:10px;align-items:center;min-width:0}
#rh-v287-directory .v287-avatar{flex:0 0 36px;height:36px;border-radius:10px;background:#e5eff4;color:#28556b;font-weight:900;display:grid;place-items:center;font-size:12px}
#rh-v287-directory .v287-identity-text{min-width:0}
#rh-v287-directory .v287-identity-text strong{display:block;color:#172b3a;font-size:13px;overflow-wrap:anywhere}
#rh-v287-directory .v287-identity-text small{display:block;color:#758895;font-size:10px;overflow-wrap:anywhere}
#rh-v287-directory .v287-role{color:#3d5769;font-size:12px;overflow-wrap:anywhere}
#rh-v287-directory .v287-state{font-size:10px;font-weight:900;border-radius:99px;padding:5px 9px;width:max-content;max-width:100%;background:#e5f6ed;color:#1c7050}
#rh-v287-directory .v287-state.inactive{background:#edf0f2;color:#697884}
#rh-v287-directory .v287-row-actions{display:flex;gap:5px;justify-content:flex-end;flex-wrap:wrap}
#rh-v287-directory .v287-row-actions button{min-height:36px;border-radius:8px;border:1px solid #c9d7df;background:white;color:#29495c;padding:7px 11px;font-size:11px;font-weight:850}
#rh-v287-directory .v287-row-actions button:hover{background:#eaf3f8}
#rh-v287-directory .v287-row-actions button:disabled{opacity:.45;cursor:not-allowed}
#rh-v287-directory .v287-message{padding:22px;color:#6d8290;font-size:13px;background:#f9fbfc;border-radius:10px}
@media (max-width:950px){#hr-interface > #rh-v287-directory{width:calc(100% - 30px);padding:14px!important}#rh-v287-directory .v287-row{grid-template-columns:minmax(0,1fr) minmax(110px,.7fr) auto}#rh-v287-directory .v287-state{grid-column:2;grid-row:2}#rh-v287-directory .v287-row-actions{grid-column:3;grid-row:1/3}}
@media (max-width:650px){#hr-interface > #rh-v287-directory{width:calc(100% - 16px);margin:9px auto!important;padding:12px!important}#rh-v287-directory .v287-tools{grid-template-columns:1fr}#rh-v287-directory .v287-head{display:block}#rh-v287-directory .v287-actions{margin-top:11px}#rh-v287-directory .v287-row{grid-template-columns:minmax(0,1fr) auto;gap:7px;padding:11px}#rh-v287-directory .v287-role{grid-column:1}#rh-v287-directory .v287-state{grid-column:2;grid-row:1}#rh-v287-directory .v287-row-actions{grid-column:1/-1;grid-row:auto;justify-content:flex-start}#rh-v287-directory .v287-groups{max-height:58vh}}
@media print{#rh-v287-directory .v287-actions,#rh-v287-directory .v287-tools,#rh-v287-directory .v287-row-actions{display:none!important}#hr-interface > #rh-v287-directory{break-inside:avoid;border:0!important;box-shadow:none!important}#rh-v287-directory .v287-groups{max-height:none;overflow:visible}}
</style>


<script id="ichef-rh-v287-annuaire-script">
(()=>{'use strict';
  if(window.__ICHEF_RH_SECTOR_DIRECTORY_V287__)return;
  window.__ICHEF_RH_SECTOR_DIRECTORY_V287__=true;
  const $=id=>document.getElementById(id);
  const labels={cuisine:'Cuisine / Production',salle:'Salle / Service',bar:'Bar / Comptoir',admin:'Direction / Management'};
  const collator=new Intl.Collator('fr',{numeric:true,sensitivity:'base'});
  const sectorOf=s=>String(s?.dept||s?.department||s?.secteur||'').trim().toLowerCase();
  const sectorLabel=key=>labels[key]||(key?key.charAt(0).toLocaleUpperCase('fr')+key.slice(1):'Secteur non renseigné');
  let root=null, lastSignature='',lastServerTry=0,busy=false,forceRender=true,serverDirectory=[];
  const node=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=String(text);return x;};
  const isVisible=()=>{const h=$('hr-interface');return !!h&&!h.classList.contains('rh-v236-individual-mode')&&getComputedStyle(h).display!=='none';};
  function mount(){
    const hr=$('hr-interface');if(!hr)return null;
    root=$('rh-v287-directory');if(root)return root;
    const el=node('section');el.id='rh-v287-directory';el.setAttribute('aria-label','Annuaire RH complet par secteur');
    el.innerHTML=`<div class="v287-head"><div><span class="v287-kicker">ÉQUIPE · DOSSIERS COLLABORATEURS</span><h2>Tous les collaborateurs par secteur</h2><p class="v287-sub">Liste complète du personnel de cet établissement, actifs et inactifs.</p></div><div class="v287-actions"><button type="button" class="v287-btn primary" data-v287-action="new">+ NOUVEAU COLLABORATEUR</button><button type="button" class="v287-btn" data-v287-action="refresh">↻ ACTUALISER</button></div></div><div class="v287-tools"><input data-v287-search type="search" placeholder="Rechercher un nom ou un poste…" aria-label="Rechercher un collaborateur"><select data-v287-filter aria-label="Filtrer par secteur"><option value="*">Tous les secteurs</option></select><select data-v287-active aria-label="Filtrer par statut"><option value="*">Tous les collaborateurs</option><option value="active">Actifs</option><option value="inactive">Inactifs</option></select></div><div class="v287-statebar"><span data-v287-total aria-live="polite">Chargement de l'équipe…</span><span data-v287-status aria-live="polite">Lecture du répertoire RH</span></div><div class="v287-groups" data-v287-groups></div>`;
    // V291 : placer l'annuaire juste après l'en-tête RH pour qu'il tienne dans
    // l'écran de l'ordinateur. Le dossier légal reste accessible en dessous.
    const topHeader=Array.from(hr.children).find(x=>x.tagName==='HEADER');
    if(topHeader)topHeader.after(el);else{
      const marker=Array.from(hr.children).find(x=>x.classList.contains('rh-v259-entry'));
      if(marker)marker.after(el);else hr.prepend(el);
    }
    el.addEventListener('input',ev=>{if(ev.target.matches('[data-v287-search]'))render(true);});
    el.addEventListener('change',ev=>{
      if(ev.target.matches('[data-v287-filter]')){
        // « Tous les secteurs » est un retour à la liste intégrale :
        // aucune recherche et aucun filtre d'activité ne doit masquer du personnel.
        if(ev.target.value==='*'){
          el.querySelector('[data-v287-search]').value='';
          el.querySelector('[data-v287-active]').value='*';
        }
        render(true);
      }else if(ev.target.matches('[data-v287-active]'))render(true);
    });
    el.addEventListener('click',ev=>{
      const button=ev.target.closest('button[data-v287-action]');if(!button)return;
      ev.preventDefault();ev.stopPropagation();
      const action=button.dataset.v287Action;
      if(action==='refresh'){void syncFromServer();return;}
      if(action==='new'){
        if(typeof openStaffModal==='function')openStaffModal();else setStatus('Éditeur RH indisponible : vérifiez la session.',true);
        return;
      }
      if(!['edit','planning'].includes(action))return;
      const id=String(button.dataset.v287Id||'');
      const rows=read();
      const matches=rows.filter(s=>String(s.id)===id);
      if(!id||matches.length!==1){setStatus('Identifiant RH introuvable ou en doublon : action bloquée.',true);return;}
      if(action==='edit'){
        // V319 : même ouverture de fiche pour le nom et le bouton FICHE / MODIFIER.
        // Réutiliser uniquement les fonctions RH existantes et leurs autorisations.
        if(!window.ichefV319OpenStaffFiche?.(matches[0].id)){
          setStatus('La fiche RH ne peut pas s’ouvrir. Vérifiez la connexion RH et la console.',true);
        }
      }else{
        // V293 : le bouton PLANNING ouvre le module Planning RH Premium,
        // pas une fiche ou un aperçu dans la page RH.
        window.iChefOpenPlanningRH();
      }
    });
    root=el;return root;
  }
  function setStatus(message,warning=false){if(!mount())return;const x=root.querySelector('[data-v287-status]');x.textContent=message;x.classList.toggle('v287-status-warning',warning);}
  function read(){
    try{
      if(typeof getDir!=='function')return [];
      const rows=getDir();if(!Array.isArray(rows))return [];
      // DIRECTORY_MASTER contient les fiches RH, y compris celles dont l'accès Staff
      // n'a pas encore été activé. Ajouter par ID seulement, jamais par nom/PIN.
      const merged=rows.slice();const knownIds=new Set(rows.map(s=>String(s?.id??'')));
      for(const s of serverDirectory){const id=String(s?.id??'').trim();if(id&&!knownIds.has(id)){merged.push(s);knownIds.add(id);}}
      const tenant=String(new URLSearchParams(location.search).get('tenantID')||localStorage.getItem('ichef_tenant_id')||'').trim();
      return merged.filter(s=>{
        if(!s||s.id===undefined||s.id===null||String(s.id).trim()==='')return false;
        // Filtrer une éventuelle clé établissement explicite sans inférer celle des anciennes fiches.
        const t=String(s.tenantID||s.tenantId||'').trim();
        return !t||!tenant||t===tenant;
      });
    }catch(e){console.warn('[iCHEF RH V287] Annuaire RH non disponible',e);return [];}
  }
  function signature(rows){return rows.map(s=>[String(s.id),s.name,s.role,sectorOf(s),s.active!==false?1:0,s.contract].join('|')).join(';;');}
  function render(force=false){
    if(!mount()||!isVisible())return;
    const all=read();const sig=signature(all);const q=root.querySelector('[data-v287-search]').value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fr').trim();
    const filter=root.querySelector('[data-v287-filter]'),active=root.querySelector('[data-v287-active]').value;
    if(!force&&!forceRender&&sig===lastSignature)return;
    lastSignature=sig;forceRender=false;
    const sectors=[...new Set(all.map(sectorOf))].sort((a,b)=>collator.compare(sectorLabel(a),sectorLabel(b)));
    const old=filter.value;
    filter.replaceChildren(new Option('Tous les secteurs','*'));
    sectors.forEach(k=>filter.add(new Option(sectorLabel(k),k||'__none__')));
    filter.value=old==='*'||[...filter.options].some(o=>o.value===old)?old:'*';
    const normalized=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fr');
    const visible=all.filter(s=>{
      if(filter.value!=='*' && (sectorOf(s)||'__none__')!==filter.value)return false;
      if(active==='active' && s.active===false)return false;
      if(active==='inactive'&&s.active!==false)return false;
      return !q||normalized([s.name,s.role,sectorLabel(sectorOf(s))].join(' ')).includes(q);
    });
    const groups=new Map();
    for(const s of visible){const key=sectorOf(s);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(s);}
    const host=root.querySelector('[data-v287-groups]');host.replaceChildren();
    root.querySelector('[data-v287-total]').textContent=visible.length+' / '+all.length+' collaborateurs · '+sectors.length+' secteur'+(sectors.length>1?'s':'');
    if(!all.length){host.append(node('div','v287-message','Aucune fiche collaborateur disponible. Cliquez sur Actualiser après la connexion RH.'));return;}
    if(!groups.size){host.append(node('div','v287-message','Aucun collaborateur ne correspond aux filtres.'));return;}
    const idCounts=new Map();for(const s of all){const k=String(s.id);idCounts.set(k,(idCounts.get(k)||0)+1);}
    for(const key of [...groups.keys()].sort((a,b)=>collator.compare(sectorLabel(a),sectorLabel(b)))){
      const people=groups.get(key).sort((a,b)=>collator.compare(String(a.name||''),String(b.name||'')));
      const section=node('section','v287-group');section.setAttribute('aria-label',sectorLabel(key));
      const title=node('div','v287-group-title');title.append(node('span','',sectorLabel(key)),node('span','v287-count',people.length));section.append(title);
      const wrap=node('div','v287-rows');
      for(const s of people){
        const duplicate=idCounts.get(String(s.id))!==1;
        const row=node('article','v287-row');
        const identity=node('div','v287-identity');
        const initials=String(s.name||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toLocaleUpperCase('fr')||'?';
        const avatar=node('span','v287-avatar',initials);avatar.setAttribute('aria-hidden','true');
        const namebox=node('div','v287-identity-text');
        const profileButton=node('button','v319-name-open',s.name||'Collaborateur');
        profileButton.type='button';profileButton.dataset.v287Action='edit';
        profileButton.dataset.v287Id=String(s.id);profileButton.disabled=duplicate;
        profileButton.setAttribute('aria-label','Ouvrir la fiche RH de '+String(s.name||'Collaborateur'));
        namebox.append(profileButton);
        namebox.append(node('small','',duplicate?'Identifiant RH en doublon — édition sécurisée bloquée':(s.contract?String(s.contract)+' h / semaine':'Contrat à compléter')));
        identity.append(avatar,namebox);
        row.append(identity,node('div','v287-role',s.role||'Poste non renseigné'));
        // V313 : tableau de pilotage. La durée contractuelle n'est PAS un pointage.
        // Les heures réelles et le solde restent indisponibles jusqu'à réception
        // d'un agrégat de pointages validé par le serveur pour cette période.
        const hours=node('div','rh-v313-hours');
        hours.setAttribute('aria-label','Heures théoriques, réalisées et solde pour '+String(s.name||'collaborateur'));
        const theoretical=Number(s.contract);
        const theoValid=s.contract!==null&&s.contract!==undefined&&String(s.contract).trim()!==''&&Number.isFinite(theoretical)&&theoretical>=0;
        const hoursFmt=n=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(n)+' h';
        for(const [label,value] of [
          ['Théo.',theoValid?hoursFmt(theoretical):'—'],
          ['Réel','—'],
          ['Solde','—']
        ]){
          const el=node('span','rh-v313-hour');
          el.append(node('small','',label),node('strong','',value));
          if(label!=='Théo.')el.title='En attente des pointages validés et de la période de calcul : aucune estimation affichée.';
          hours.append(el);
        }
        row.append(hours);
        row.append(node('span','v287-state'+(s.active===false?' inactive':''),s.active===false?'INACTIF':'ACTIF'));
        const actions=node('div','v287-row-actions');
        for(const [a,label] of [['edit','FICHE / MODIFIER'],['planning','PLANNING']]){
          const b=node('button','',label);b.type='button';b.dataset.v287Action=a;b.dataset.v287Id=String(s.id);b.disabled=duplicate;
          b.setAttribute('aria-label',label+' : '+String(s.name||'Collaborateur'));
          actions.append(b);
        }
        row.append(actions);wrap.append(row);
      }
      section.append(wrap);host.append(section);
    }
  }
  async function syncFromServer(){
    if(busy||!mount()||!isVisible())return;
    busy=true;lastServerTry=Date.now();
    const b=root.querySelector('[data-v287-action="refresh"]');b.disabled=true;
    setStatus('Actualisation des fiches RH…');
    try{
      if(typeof refreshRhStaffFromServer!=='function')throw Error('Fonction de synchronisation RH indisponible.');
      const state=await refreshRhStaffFromServer();
      if(!state?.activeOrders)throw Error('Connexion serveur indisponible ou session expirée.');
      // Réutilise uniquement le résultat RH déjà autorisé par l'API actuelle.
      serverDirectory=Array.isArray(state.activeOrders.DIRECTORY_MASTER?.data)
        ? state.activeOrders.DIRECTORY_MASTER.data : [];
      forceRender=true;render(true);
      setStatus('✓ Répertoire RH synchronisé · '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}));
    }catch(e){render(true);setStatus('⚠ Données RH locales affichées · '+String(e?.message||'synchronisation indisponible'),true);}
    finally{busy=false;b.disabled=false;}
  }
  function start(){
    mount();render(true);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)render(true);});
    window.addEventListener('focus',()=>render(true));
    window.addEventListener('storage',e=>{if(e.key==='empire_hr_directory'||e.key==='EMPIRE_GLOBAL_SYNC')render(true);});
    document.addEventListener('ichef:premium:rh-synced',()=>render(true));
    document.addEventListener('ichef:planning-views-refreshed',()=>render(true));
    // getDir() lit la synchronisation RH existante : pas de copie d'employés ni de nouveaux identifiants.
    setInterval(()=>{if(!document.hidden&&isVisible()){render();if(Date.now()-lastServerTry>45000)void syncFromServer();}},6000);
    setTimeout(()=>{if(isVisible())void syncFromServer();},1600);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
</script>


<!-- iCHEF RH V291 : annuaire compact et paginé sur un seul écran d'ordinateur.
     Périmètre strictement visuel, aucune altération des données ou permissions. -->
<style id="ichef-rh-v291-annuaire-ecran">
@media screen and (min-width:1000px) and (min-height:520px){
  #hr-interface > #rh-v287-directory {
    display:flex!important;flex-direction:column!important;box-sizing:border-box!important;
    width:calc(100% - 32px)!important;max-width:1640px!important;
    height:var(--v291-directory-height,calc(100dvh - 180px))!important;
    max-height:var(--v291-directory-height,calc(100dvh - 180px))!important;
    min-height:0!important;overflow:hidden!important;
    padding:clamp(10px,1vw,15px)!important;
    margin:8px auto 10px!important;
    gap:0!important;
  }
  #rh-v287-directory .v287-head {margin-bottom:8px!important;gap:9px!important;flex:0 0 auto!important;}
  #rh-v287-directory .v287-head h2 {font-size:clamp(17px,1.3vw,22px)!important;margin:2px 0!important;}
  #rh-v287-directory .v287-kicker {font-size:9px!important;}
  #rh-v287-directory .v287-sub {font-size:10px!important;line-height:1.2!important;}
  #rh-v287-directory .v287-btn {min-height:33px!important;padding:6px 9px!important;font-size:11px!important;}
  #rh-v287-directory .v287-tools {flex:0 0 auto!important;gap:7px!important;margin-bottom:6px!important;}
  #rh-v287-directory .v287-tools input,#rh-v287-directory .v287-tools select {height:34px!important;padding:5px 10px!important;font-size:12px!important;}
  #rh-v287-directory .v287-statebar {flex:0 0 auto!important;margin:0 0 5px!important;font-size:10px!important;}
  #rh-v287-directory .v287-groups {
    flex:1 1 0!important;min-height:0!important;height:auto!important;
    max-height:none!important;overflow:hidden!important;gap:5px!important;
    padding:0 2px!important;align-content:start!important;scrollbar-width:none!important;
  }
  #rh-v287-directory .v287-group {border-radius:8px!important;min-width:0!important;}
  #rh-v287-directory .v287-group-title {padding:4px 10px!important;font-size:11px!important;min-height:23px!important;}
  #rh-v287-directory .v287-count {padding:1px 6px!important;font-size:9px!important;}
  #rh-v287-directory .v287-row {min-height:44px!important;padding:3px 8px!important;gap:6px!important;grid-template-columns:minmax(0,1.4fr) minmax(110px,.9fr) minmax(65px,.42fr) auto!important;}
  #rh-v287-directory .v287-avatar {flex-basis:26px!important;width:26px!important;height:26px!important;border-radius:7px!important;font-size:10px!important;}
  #rh-v287-directory .v287-identity {gap:6px!important;}
  #rh-v287-directory .v287-identity-text strong {font-size:11px!important;line-height:1.15!important;}
  #rh-v287-directory .v287-identity-text small {font-size:9px!important;line-height:1.12!important;}
  #rh-v287-directory .v287-role {font-size:11px!important;line-height:1.15!important;}
  #rh-v287-directory .v287-state {font-size:9px!important;padding:4px 7px!important;}
  #rh-v287-directory .v287-row-actions {flex-wrap:nowrap!important;gap:4px!important;}
  #rh-v287-directory .v287-row-actions button {min-height:30px!important;padding:5px 7px!important;font-size:10px!important;white-space:nowrap!important;}
  #rh-v287-directory .v291-pager {flex:0 0 auto!important;display:flex;align-items:center;justify-content:flex-end;gap:9px;padding:8px 2px 0;border-top:1px solid #e9eef2;margin-top:6px;font-size:11px;color:#536b79;}
  #rh-v287-directory .v291-pager button {min-height:32px;padding:5px 11px;border:1px solid #cbd9e1;border-radius:8px;background:#fff;color:#294a5d;font-weight:850;}
  #rh-v287-directory .v291-pager button:disabled {opacity:.35;cursor:default;}
  #rh-v287-directory [hidden]{display:none!important;}
}
@media screen and (min-width:1000px) and (max-width:1180px) and (min-height:520px){
  #rh-v287-directory .v287-row {grid-template-columns:minmax(0,1.2fr) minmax(100px,.8fr) 65px auto!important;}
  #rh-v287-directory .v287-row-actions button {font-size:9px!important;padding:4px 5px!important;}
  #rh-v287-directory .v287-sub {display:none!important;}
}
@media screen and (max-width:999px), screen and (max-height:519px){#rh-v287-directory .v291-pager{display:none!important}}
@media print{
  #hr-interface > #rh-v287-directory{height:auto!important;max-height:none!important;overflow:visible!important;}
  #rh-v287-directory .v287-groups{overflow:visible!important;max-height:none!important;}
  #rh-v287-directory .v291-pager{display:none!important;}
  #rh-v287-directory [hidden]{display:revert!important;}
}
</style>

<script id="ichef-rh-v291-annuaire-pagination">
(()=>{'use strict';
  // Affichage uniquement : réutilise l'annuaire RH V287 sans modifier getDir(),
  // l'enregistrement, l'authentification ou les actions par identifiant.
  if(window.__ICHEF_RH_DIRECTORY_SCREEN_V291__)return;
  window.__ICHEF_RH_DIRECTORY_SCREEN_V291__=true;
  let root=null,host=null,pager=null,page=0,pages=[],observer=null,scheduled=false,lastHeight=-1;
  const desktop=()=>window.matchMedia('(min-width:1000px) and (min-height:520px)').matches;
  function visible(){return root&&root.getBoundingClientRect().width>0&&getComputedStyle(root).display!=='none';}
  function showAll(){if(!host)return;host.querySelectorAll('.v287-row,.v287-group').forEach(e=>e.hidden=false);}
  function fit(){
    if(!root)return false;
    if(!desktop()){root.style.removeProperty('--v291-directory-height');return false;}
    if(!visible())return false;
    const viewport=window.visualViewport?window.visualViewport.height:window.innerHeight;
    const top=root.getBoundingClientRect().top;
    const h=Math.max(180,Math.floor(viewport-top-12));
    if(h!==lastHeight){root.style.setProperty('--v291-directory-height',h+'px');lastHeight=h;}
    return true;
  }
  function paginate(){
    if(!root||!host||!pager)return;
    const groups=Array.from(host.querySelectorAll(':scope > .v287-group'));
    // Réinitialiser les masquages avant de recalculer les pages.
    showAll();
    if(!fit()) {pager.hidden=true;return;}
    const available=Math.max(65,host.clientHeight-6);
    // Dimensions calculées d'après la CSS V291; chaque page montre les secteurs
    // auxquels appartiennent les lignes, jamais un collaborateur tronqué.
    const rowHeight=46,headHeight=27,groupGap=6;
    const next=[];let current=[],used=0,seen=new Set();
    for(const group of groups){
      const rows=Array.from(group.querySelectorAll(':scope > .v287-rows > .v287-row'));
      for(const row of rows){
        let cost=rowHeight+(seen.has(group)?0:headHeight+groupGap);
        if(current.length&&used+cost>available){next.push(current);current=[];used=0;seen=new Set();cost=rowHeight+headHeight+groupGap;}
        current.push({row,group});used+=cost;seen.add(group);
      }
    }
    if(current.length)next.push(current);
    pages=next;
    if(page>=pages.length)page=Math.max(0,pages.length-1);
    const keep=new Set((pages[page]||[]).map(item=>item.row));
    for(const group of groups){
      let showing=0;
      for(const row of group.querySelectorAll('.v287-row')){row.hidden=!keep.has(row);if(!row.hidden)showing++;}
      group.hidden=showing===0;
    }
    pager.hidden=pages.length<=1;
    pager.querySelector('[data-v291-page]').textContent=pages.length
      ? 'Page '+(page+1)+' / '+pages.length+' · '+(pages[page]?.length||0)+' collaborateurs'
      : 'Aucun collaborateur';
    pager.querySelector('[data-v291-prev]').disabled=page<=0;
    pager.querySelector('[data-v291-next]').disabled=page>=pages.length-1;
  }
  function schedule(reset=false){if(reset)page=0;if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;paginate();});}
  function init(){
    root=document.getElementById('rh-v287-directory');if(!root)return false;
    host=root.querySelector('[data-v287-groups]');if(!host)return false;
    if(pager)return true;
    pager=document.createElement('nav');pager.className='v291-pager';pager.setAttribute('aria-label','Pages du répertoire RH');
    pager.innerHTML='<span data-v291-page aria-live="polite"></span><button type="button" data-v291-prev>‹ Précédent</button><button type="button" data-v291-next>Suivant ›</button>';
    root.append(pager);
    pager.querySelector('[data-v291-prev]').addEventListener('click',()=>{if(page>0){page--;schedule();}});
    pager.querySelector('[data-v291-next]').addEventListener('click',()=>{if(page<pages.length-1){page++;schedule();}});
    root.addEventListener('input',ev=>{if(ev.target.closest('[data-v287-search]'))schedule(true);});
    root.addEventListener('change',ev=>{if(ev.target.closest('[data-v287-filter],[data-v287-active]'))schedule(true);});
    observer=new MutationObserver(()=>schedule());
    observer.observe(host,{childList:true,subtree:true});
    window.addEventListener('resize',()=>{lastHeight=-1;schedule();});
    window.addEventListener('beforeprint',showAll);
    window.addEventListener('afterprint',()=>schedule());
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
    // Permet de suivre l'ouverture de l'interface RH et ses changements de hauteur.
    setInterval(()=>{if(root&&visible()&&desktop()){const cur=Math.floor((window.visualViewport?.height||innerHeight)-root.getBoundingClientRect().top-12);if(cur!==lastHeight)schedule();}},1800);
    schedule();return true;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{if(!init()){const t=setInterval(()=>{if(init())clearInterval(t);},350);setTimeout(()=>clearInterval(t),10000);}},{once:true});
  else if(!init()){const t=setInterval(()=>{if(init())clearInterval(t);},350);setTimeout(()=>clearInterval(t),10000);}
})();
</script>

<!-- RH V292 · Connexion vérifiable avec Planning RH Premium ; pas de copie de données. -->
<style id="ichef-rh-v292-sync-style">
#rh-v287-directory .v292-sync-label{display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:780;color:#5d7180;max-width:100%;white-space:normal}
#rh-v287-directory .v292-sync-label[data-state="ok"]{color:#177659}
#rh-v287-directory .v292-sync-label[data-state="warn"]{color:#a34b27}
#rh-v287-directory .v292-sync-label::before{content:"";width:7px;height:7px;flex:none;background:#abb6bf;border-radius:50%}
#rh-v287-directory .v292-sync-label[data-state="ok"]::before{background:#18a579}
#rh-v287-directory .v292-sync-label[data-state="warn"]::before{background:#d48b45}
#rh-v287-directory .v292-open-planning{min-height:32px;padding:6px 11px!important;white-space:nowrap}
@media(max-width:650px){#rh-v287-directory .v292-sync-label{width:100%}}
</style>
<script id="ichef-rh-v292-sync-planning">
(()=>{'use strict';
  if(window.__ICHEF_RH_PLANNING_LINK_V292__)return;
  window.__ICHEF_RH_PLANNING_LINK_V292__=true;
  const CHANNEL='ichef-planning-premium-events-v1';
  const AUTH='ichef_planning_premium_auth_v1';
  const DEVICE='ichef_planning_device_v1';
  const BASE=(location.hostname==='localhost'||location.hostname==='127.0.0.1')?'http://localhost:10000':'https://tableau-system.onrender.com';
  const tenant=()=>String(new URLSearchParams(location.search).get('tenantID')||localStorage.getItem('ichef_tenant_id')||'').trim();
  const valid=/^[A-Za-z0-9_-]{2,80}$/;
  const time=()=>new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  let root=null,label=null,channel=null,pingBusy=false,lastPing=0,pingTimer=null,localFingerprint=null,refreshBusy=false,lastRefresh=0;
  try{channel=new BroadcastChannel(CHANNEL);}catch(_){channel=null;}
  function status(s,kind=''){if(label){label.textContent=s;label.dataset.state=kind;}}
  function rhRows(){try{return typeof getDir==='function' ? getDir() : [];}catch(_){return [];}}
  function fingerprint(){
    const rows=rhRows();if(!Array.isArray(rows))return '';
    // Une signature de profil non sensible : jamais les PIN, les contacts ou les tokens.
    return JSON.stringify(rows.map(s=>[String(s?.id??''),String(s?.name??''),String(s?.role??''),String(s?.dept??''),s?.active!==false?1:0,Number(s?.contract||0)]).sort((a,b)=>a[0].localeCompare(b[0])));
  }
  function signalDirectory(){
    const t=tenant();if(!valid.test(t))return;
    try{channel?.postMessage({type:'STAFF_DIRECTORY_CHANGED',tenant:t,at:Date.now()});}catch(_){}
  }
  function mount(){
    if(root?.isConnected)return true;
    const host=document.getElementById('rh-v287-directory');if(!host)return false;
    const tools=host.querySelector('.v287-actions');const state=host.querySelector('.v287-statebar');
    if(!tools||!state)return false;
    root=host;
    let btn=host.querySelector('.v292-open-planning');
    if(!btn){btn=document.createElement('button');btn.type='button';btn.className='v287-btn v292-open-planning';btn.textContent='↗ PLANNING RH';btn.setAttribute('aria-label','Ouvrir Planning RH Premium connecté à cet établissement');tools.append(btn);}
    label=host.querySelector('.v292-sync-label');
    if(!label){label=document.createElement('span');label.className='v292-sync-label';label.setAttribute('role','status');label.setAttribute('aria-live','polite');label.textContent='Vérification du lien RH · Planning…';state.append(label);}
    btn.addEventListener('click',ev=>{
      ev.preventDefault();const t=tenant();if(!valid.test(t)){status('Établissement non identifié.','warn');return;}
      window.iChefOpenPlanningRH();
    });
    host.addEventListener('click',ev=>{if(ev.target.closest('[data-v287-action="refresh"]'))schedulePing(2400);});
    return true;
  }
  function auth(){
    try{const a=JSON.parse(sessionStorage.getItem(AUTH)||'null');const d=localStorage.getItem(DEVICE)||'';
      if(a&&a.tenant===tenant()&&a.device===d&&a.exp>Date.now()+15000&&typeof a.token==='string'&&a.token.length>32)return {token:a.token,device:d};
    }catch(_){}return null;
  }
  async function ping(force=false){
    if(!mount()||document.hidden||pingBusy)return;
    if(!force&&Date.now()-lastPing<18000)return;
    const t=tenant();if(!valid.test(t)){status('Établissement non identifié','warn');return;}
    const a=auth();if(!a){status('Ouvrez le planning pour vérifier la synchronisation','');return;}
    pingBusy=true;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try{
      const month=new Date().toISOString().slice(0,7);
      const response=await fetch(BASE+'/api/rh/planning/premium/state?tenantID='+encodeURIComponent(t)+'&month='+month,{cache:'no-store',credentials:'include',signal:controller.signal,headers:{'Authorization':'Bearer '+a.token,'X-iCHEF-Tenant':t,'X-iCHEF-Device':a.device,'Accept':'application/json'}});
      const data=await response.json().catch(()=>({}));
      if(!response.ok||data.success!==true||data.tenantID!==t||!Array.isArray(data.staff))throw Error('Lecture Planning RH indisponible');
      const rows=rhRows();const seen=new Map(data.staff.map(s=>[String(s?.id??''),s]));
      const active=Array.isArray(rows)?rows.filter(s=>s&&s.active!==false&&String(s.id||'')):[];
      const missing=active.filter(s=>!seen.has(String(s.id)));
      const norm=x=>String(x||'').trim().normalize('NFC').toLocaleLowerCase('fr');
      const different=active.filter(s=>{const r=seen.get(String(s.id));return !!r&&(norm(s.name)!==norm(r.name)||norm(s.role)!==norm(r.role)||norm(s.dept||s.department)!==norm(r.dept));});
      lastPing=Date.now();
      if(missing.length||different.length)status('⚠ '+missing.length+' fiche(s) manquante(s), '+different.length+' profil(s) différent(s) · actualisez RH','warn');
      else status('RH et Planning connectés · '+data.staff.length+' collaborateurs · '+time(),'ok');
    }catch(e){status('Connexion Planning RH à vérifier · '+String(e?.message||'erreur'),'warn');}
    finally{clearTimeout(timer);pingBusy=false;}
  }
  function schedulePing(delay=300){clearTimeout(pingTimer);pingTimer=setTimeout(()=>void ping(true),delay);}
  function employeeModalOpen(){
    const modal=document.getElementById('staff-modal');return !!(modal&&(modal.classList.contains('show')||modal.style.display==='flex'));
  }
  async function refreshFromPlanning(){
    if(refreshBusy||employeeModalOpen()||document.hidden)return;
    if(Date.now()-lastRefresh<1300)return;
    if(typeof refreshRhStaffFromServer!=='function')return;
    lastRefresh=Date.now();refreshBusy=true;
    try{
      const data=await refreshRhStaffFromServer();
      if(data?.activeOrders){
        document.dispatchEvent(new CustomEvent('ichef:premium:rh-synced'));
        schedulePing(250);
      }
    }finally{refreshBusy=false;}
  }
  function localDirectoryTick(){
    const next=fingerprint();if(localFingerprint===null){localFingerprint=next;return;}
    if(next!==localFingerprint){localFingerprint=next;signalDirectory();schedulePing(3000);}
  }
  function start(){
    if(!mount()){const t=setInterval(()=>{if(mount()){clearInterval(t);schedulePing(800);}},400);setTimeout(()=>clearInterval(t),15000);}
    else schedulePing(1000);
    localDirectoryTick();setInterval(localDirectoryTick,2500);
    // Les messages ne contiennent aucune donnée personnelle; l'API vérifie toujours la session et l'établissement.
    if(channel)channel.addEventListener('message',e=>{
      const d=e.data;if(!d||d.tenant!==tenant())return;
      if(d.type==='PLANNING_CHANGED'){setTimeout(()=>void refreshFromPlanning(),600);schedulePing(1400);}
    });
    document.addEventListener('visibilitychange',()=>{if(!document.hidden){void refreshFromPlanning();schedulePing(800);}});
    window.addEventListener('focus',()=>schedulePing(600));
    window.addEventListener('online',()=>schedulePing(600));
    document.addEventListener('ichef:premium:rh-synced',()=>schedulePing(800));
    // Actualisation depuis l'API centrale aussi sur les autres appareils (sans partage de cache local).
    setInterval(()=>{if(!document.hidden)void ping(false);},20000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
</script>

<!-- iCHEF RH V295 — Passage RH -> Planning Premium sans second écran PIN.
     Le serveur valide toujours le droit RH et délivre un jeton court, lié à l'établissement et à l'appareil. -->
<script id="ichef-rh-v295-navigation-planning-sso">
(function(){'use strict';
  const TENANT=/^[A-Za-z0-9_-]{2,80}$/;
  const KEY='ichef_planning_premium_auth_v1';
  const DEVICE='ichef_planning_device_v1';
  const BASE=(location.hostname==='localhost'||location.hostname==='127.0.0.1')
    ? 'http://localhost:10000' : 'https://tableau-system.onrender.com';
  let opening=false;
  function getTenant(){
    try{return String(new URLSearchParams(location.search).get('tenantID')||localStorage.getItem('ichef_tenant_id')||'').trim();}
    catch(_){return String(new URLSearchParams(location.search).get('tenantID')||'').trim();}
  }
  function getDevice(){
    let d='';try{d=localStorage.getItem(DEVICE)||'';}catch(_){}
    if(!d){d=typeof crypto.randomUUID==='function'?crypto.randomUUID():'rh_'+Date.now().toString(36);
      try{localStorage.setItem(DEVICE,d);}catch(_){}}
    return d;
  }
  function session(tenant,device){
    try{const row=JSON.parse(sessionStorage.getItem(KEY)||'null');
      if(row&&row.tenant===tenant&&row.device===device&&
        typeof row.token==='string'&&row.token.length>30&&Number(row.exp)>Date.now()+30000)
        return row;
    }catch(_){}return null;
  }
  function getPinInRhMemory(){
    try{return typeof getRhDirectionAuthPin==='function'?String(getRhDirectionAuthPin()||'').trim():'';}
    catch(_){return '';}
  }
  window.iChefOpenPlanningRH=async function(options){
    if(opening)return false;
    const t=getTenant();
    if(!TENANT.test(t)){
      alert('Établissement non identifié. Connectez-vous dans RH avant d’ouvrir le planning.');
      return false;
    }
    const jump=options&&typeof options==='object'&&options.jump===true;
    const destination='/planning-rh/?tenantID='+encodeURIComponent(t)+(jump?'&rhJump=1':'');
    const d=getDevice();
    // Même avec un jeton local, il faut être connecté à RH dans cet onglet.
    const pin=getPinInRhMemory();
    if(!/^\d{4,12}$/.test(pin)){
      alert('Votre session RH n’est plus disponible. Reconnectez-vous dans RH avant d’ouvrir le planning.');
      return false;
    }
    if(session(t,d)){
      location.assign(destination);return false;
    }
    // PIN déjà validé en RH ; aucun deuxième écran, PIN absent de l'URL.
    opening=true;
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetch(BASE+'/api/rh/planning/session',{
        method:'POST',credentials:'include',cache:'no-store',signal:controller.signal,
        headers:{'Content-Type':'application/json','Accept':'application/json',
          'X-iCHEF-Tenant':t,'X-iCHEF-Device':d},
        body:JSON.stringify({tenantID:t,pin,deviceId:d})
      });
      const data=await response.json().catch(()=>({}));
      if(!response.ok||data.success!==true||typeof data.accessToken!=='string'||
         data.accessToken.length<30){
        alert(data.error||'Accès Planning refusé : droits Direction/RH requis.');
        return false;
      }
      const seconds=Math.max(60,Math.min(7200,Number(data.expiresInSeconds)||7200));
      const entry={tenant:t,device:d,token:data.accessToken,
        actor:data.actor||null,exp:Date.now()+seconds*1000-15000};
      try{sessionStorage.setItem(KEY,JSON.stringify(entry));}
      catch(_){alert('Session locale indisponible. Autorisez le stockage du site, puis réessayez.');return false;}
      location.assign(destination);
    }catch(error){
      alert(error?.name==='AbortError'
        ? 'Serveur RH momentanément indisponible. Réessayez.'
        : 'Connexion sécurisée au planning impossible. Réessayez depuis RH.');
    }finally{clearTimeout(timer);opening=false;}
    return false;
  };
  // Lors d'une déconnexion RH, la session locale du planning est effacée.
  if(typeof window.fullLogout==='function'&&!window.fullLogout.__ichefV295Sso){
    const oldLogout=window.fullLogout;
    const secureLogout=function(...args){
      try{sessionStorage.removeItem(KEY);}catch(_){}
      return oldLogout.apply(this,args);
    };
    secureLogout.__ichefV295Sso=true;
    window.fullLogout=secureLogout;
  }
})();
</script>

<!-- iCHEF RH V316 : lien Équipe vers le répertoire actuel rh-v287-directory ; conservations des connexions et des droits. -->
<!-- iCHEF RH V313 : menu latéral visible dans toutes les sections RH + compteurs explicites.
     Extension UI uniquement : aucune modification des API, PIN, sessions, permissions ou sauvegardes. -->
<style id="ichef-rh-v313-sidebar-style">
/* Annuaire : 3 colonnes d'heures, jamais confondre planning avec pointage */
#rh-v287-directory .rh-v313-hours{display:flex;flex-wrap:wrap;gap:5px;min-width:210px;align-items:center}
#rh-v287-directory .rh-v313-hour{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:61px;padding:4px 6px;border:1px solid #dce5eb;border-radius:7px;background:#f7f9fa;color:#172a37}
#rh-v287-directory .rh-v313-hour small{font-size:9px;color:#587080;font-weight:750}
#rh-v287-directory .rh-v313-hour strong{font-size:11px;font-weight:900}
#rh-v287-directory .v287-row{grid-template-columns:minmax(130px,1.4fr) minmax(100px,.8fr) minmax(195px,1fr) auto auto!important}
@media(max-width:1450px){#rh-v287-directory .v287-row{grid-template-columns:minmax(130px,1fr) minmax(75px,.7fr) minmax(195px,1fr) auto auto!important}}
@media(max-width:1200px){#rh-v287-directory .v287-row{grid-template-columns:minmax(130px,1fr) minmax(190px,1fr) auto!important}#rh-v287-directory .v287-role{display:none!important}#rh-v287-directory .v287-state{display:none!important}}
@media(max-width:760px){#rh-v287-directory .v287-row{grid-template-columns:minmax(0,1fr) auto!important}#rh-v287-directory .rh-v313-hours{grid-column:1/-1;justify-content:flex-start}#rh-v287-directory .v287-row-actions{grid-column:1/-1!important}}
/* Un dock visuel du même menu, visible UNIQUEMENT hors tableau de bord. */
#rh-v313-navdock{display:none;position:fixed;top:0;left:0;bottom:0;width:260px;z-index:350;overflow:auto;overscroll-behavior:contain;background:#fff;border-right:1px solid #dce5e9;box-shadow:3px 0 12px #19273610;color:#101820;padding:22px 12px;box-sizing:border-box;font-family:Inter,system-ui,sans-serif}
body.rh-v313-section-open #rh-v313-navdock{display:block}
#rh-v313-navdock .rh-cockpit-brand{padding:8px 12px 22px;cursor:pointer}
#rh-v313-navdock .rh-cockpit-brand-main{font-size:31px;font-weight:950;letter-spacing:-1px;color:#101820}
#rh-v313-navdock .rh-cockpit-brand-main span{color:#f36a27}
#rh-v313-navdock .rh-cockpit-brand-sub{font-size:12px;font-weight:800;color:#25313c}
#rh-v313-navdock .rh-cockpit-nav{display:flex;flex-direction:column;gap:3px}
#rh-v313-navdock .rh-v224-nav-label{display:block;padding:11px 10px 4px;color:#27343c;letter-spacing:1.8px;font-size:11px;font-weight:950}
#rh-v313-navdock .rh-cockpit-nav button{display:grid;grid-template-columns:26px 1fr auto;align-items:center;gap:8px;width:100%;min-height:44px;text-align:left;border:0;border-radius:12px;background:transparent;color:#15202a;font-size:13px;font-weight:750;padding:9px 10px;cursor:pointer}
#rh-v313-navdock .rh-cockpit-nav button:hover{background:#edf2f5}
#rh-v313-navdock .rh-cockpit-nav button.active{background:#111820;color:#fff}
#rh-v313-navdock .rh-nav-ico{font-size:18px;text-align:center}
#rh-v313-navdock .rh-cockpit-side-footer{padding:14px 12px;margin-top:24px;background:#111820;border-radius:12px;color:#fff}
#rh-v313-navdock .rh-cockpit-side-footer strong{display:none}
#rh-v313-navdock .rh-cockpit-side-footer span{font-size:13px;font-weight:850}
body.rh-v313-section-open > .full-interface:not(#director-hub){margin-left:260px!important;width:calc(100% - 260px)!important;max-width:none!important;box-sizing:border-box!important}
body.rh-v313-section-open #rh-v313-navdock button:focus-visible{outline:3px solid #367caa;outline-offset:1px}
@media(max-width:850px){
 #rh-v313-navdock{width:240px;transform:translateX(-100%);transition:transform .18s}
 body.rh-v313-section-open.rh-v313-menu-open #rh-v313-navdock{transform:translateX(0)}
 body.rh-v313-section-open > .full-interface:not(#director-hub){margin-left:0!important;width:100%!important}
 #rh-v313-menu-toggle{display:flex!important}
}
#rh-v313-menu-toggle{display:none;position:fixed;left:10px;top:12px;z-index:351;min-width:50px;min-height:44px;align-items:center;justify-content:center;background:#111820;color:#fff;border:1px solid #cad7df;border-radius:10px;font-weight:900;cursor:pointer}
body:not(.rh-v313-section-open) #rh-v313-menu-toggle{display:none!important}
@media print{#rh-v313-navdock,#rh-v313-menu-toggle{display:none!important}body.rh-v313-section-open > .full-interface:not(#director-hub){margin-left:0!important;width:100%!important}}
</style>
<!-- V328 : ancien clone de navigation V313 supprimé ; le menu RH externe reste inchangé. -->


<!-- iCHEF RH V315 — même menu latéral blanc sur le tableau de bord et les écrans RH.
     Modification VISUELLE uniquement ; aucune route, auth, PIN, session, API ou action modifiée. -->
<style id="ichef-rh-v315-nav-white-buttons">
/* Même identité visuelle pour le menu d'origine et le menu permanent sur les autres vues. */
#director-hub > .rh-cockpit-sidebar,
#rh-v313-navdock{
  background:#fff!important;
  color:#111820!important;
  border-right:1px solid #dce3e8!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-brand,
#rh-v313-navdock .rh-cockpit-brand{
  background:#fff!important;
  color:#111820!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-brand-main,
#rh-v313-navdock .rh-cockpit-brand-main{color:#111820!important;}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-brand-main span,
#rh-v313-navdock .rh-cockpit-brand-main span{color:#fa6930!important;}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-brand-sub,
#rh-v313-navdock .rh-cockpit-brand-sub{color:#323e49!important;}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-nav,
#rh-v313-navdock .rh-cockpit-nav{
  display:flex!important;
  flex-direction:column!important;
  gap:5px!important;
}
#director-hub > .rh-cockpit-sidebar .rh-v224-nav-label,
#rh-v313-navdock .rh-v224-nav-label{
  display:block!important;
  color:#111820!important;
  font-size:12px!important;
  font-weight:900!important;
  letter-spacing:1.7px!important;
  padding:13px 10px 5px!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-nav > button,
#rh-v313-navdock .rh-cockpit-nav > button{
  display:grid!important;
  grid-template-columns:28px minmax(0,1fr) auto!important;
  align-items:center!important;
  gap:10px!important;
  width:100%!important;
  min-height:50px!important;
  padding:10px 12px!important;
  border:1.5px solid #161c22!important;
  border-radius:13px!important;
  background:#fff!important;
  color:#111820!important;
  box-shadow:none!important;
  font-size:13px!important;
  line-height:1.3!important;
  font-weight:800!important;
  text-align:left!important;
  cursor:pointer!important;
  transform:none!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-nav > button .rh-nav-ico,
#rh-v313-navdock .rh-cockpit-nav > button .rh-nav-ico{
  color:#111820!important;
  font-size:19px!important;
  width:25px!important;
  text-align:center!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-nav > button.active,
#rh-v313-navdock .rh-cockpit-nav > button.active{
  background:#f0f3f5!important;
  color:#111820!important;
  border-color:#161c22!important;
  box-shadow:inset 4px 0 #f36a27!important;
}
@media(hover:hover){
  #director-hub > .rh-cockpit-sidebar .rh-cockpit-nav > button:hover,
  #rh-v313-navdock .rh-cockpit-nav > button:hover{
    background:#f4f7f9!important;
  }
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-nav > button:focus-visible,
#rh-v313-navdock .rh-cockpit-nav > button:focus-visible{
  outline:3px solid #287eac!important;
  outline-offset:2px!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-side-footer,
#rh-v313-navdock .rh-cockpit-side-footer{
  background:#fff!important;
  border:1.5px solid #161c22!important;
  color:#111820!important;
  border-radius:13px!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-side-footer span,
#rh-v313-navdock .rh-cockpit-side-footer span{color:#111820!important;}
/* Le dock existant continue de suivre les pages RH sans changer leurs commandes. */
@media(max-width:850px){
  #rh-v313-navdock{background:#fff!important;}
}
@media print{
  #rh-v313-navdock{display:none!important;}
}
</style>


<!-- iCHEF RH V317 — navigation Équipe : reset du collaborateur sélectionné AVANT ouverture.
     Aucun changement d'API, authentification, session, droits ou données RH. -->
<script id="ichef-rh-v317-equipe-navigation">
(function(){
  'use strict';
  if(window.ichefOpenTeamDirectoryV317) return;
  window.ichefOpenTeamDirectoryV317=function(event){
    if(event?.preventDefault)event.preventDefault();
    try {
      if(typeof window.openInterface!=='function')throw new Error('Navigation RH non chargée (rh-core.js).');
      // Ne pas désactiver l'authentification : openInterface fait la navigation normale.
      window.__ICHEF_V239_SELECTED_STAFF_ID__='';
      window.openInterface('hr');
      const show=()=>{
        const hr=document.getElementById('hr-interface');
        if(!hr || getComputedStyle(hr).display==='none')return;
        hr.classList.remove('rh-v236-individual-mode');
        const directory=document.getElementById('rh-v287-directory');
        if(directory){
          directory.hidden=false;
          directory.style.removeProperty('display');
          const status=directory.querySelector('[data-v287-status]');
          if(status&&status.textContent.includes('Chargement'))status.textContent='Répertoire RH prêt';
          directory.scrollIntoView({block:'start',behavior:'auto'});
        }
      };
      requestAnimationFrame(show);setTimeout(show,150);setTimeout(show,500);
    }catch(err){
      console.error('[iCHEF RH V319] Équipe : navigation indisponible',err);
      const message=document.getElementById('rh-v319-nav-error');
      if(message){message.textContent='Impossible d’ouvrir Équipe : '+err.message;message.hidden=false;}
    }
    return false;
  };
})();
</script>


<!-- iCHEF RH V319 — correction ciblée navigation Équipe / ouverture des fiches -->
<style id="ichef-rh-v319-fiches-style">
#rh-v287-directory .v319-name-open{appearance:none;border:0;background:transparent;color:#172b3a;
  font:inherit;font-size:13px;font-weight:900;text-align:left;padding:6px 3px;cursor:pointer;
  text-decoration:underline;text-decoration-color:transparent;text-underline-offset:3px;}
#rh-v287-directory .v319-name-open:hover,#rh-v287-directory .v319-name-open:focus-visible{
  text-decoration-color:currentColor;color:#17628e;}
#rh-v287-directory .v319-name-open:focus-visible{outline:2px solid #17628e;outline-offset:2px;}
#rh-v287-directory .v319-name-open:disabled{opacity:.5;cursor:not-allowed;}
</style>
<div id="rh-v319-nav-error" role="alert" hidden style="position:fixed;bottom:12px;right:12px;z-index:10000;background:white;border:2px solid #ad3838;padding:12px;border-radius:8px;max-width:350px"></div>
<script id="ichef-rh-v319-ouverture-fiche">
(function(){'use strict';
  if(window.ichefV319OpenStaffFiche)return;
  window.ichefV319OpenStaffFiche=function(staffId){
    const id=String(staffId??'').trim();
    if(!id){console.warn('[iCHEF RH V319] Identifiant collaborateur manquant');return false;}
    // Ne pas utiliser un nom seul et ne jamais modifier les droits ou la session.
    try {
      // L'éditeur d'origine donne accès au contrat et aux renseignements personnels.
      if(typeof window.openStaffModal==='function'){
        return window.openStaffModal(id) !== false;
      }
      // Une autre version de RH utilise la sélection individuelle protégée.
      if(typeof window.openInterface==='function'&&typeof window.selectStaff==='function'){
        window.openInterface('hr');
        window.selectStaff(id);
        window.__ICHEF_V239_SELECTED_STAFF_ID__=id;
        window.ICHEF_RH_V236?.updateIndividual?.();
        return true;
      }
      console.error('[iCHEF RH V319] Editeur de fiche absent. Vérifier le chargement de rh-core.js / rh-modules.js.');
      return false;
    }catch(error){console.error('[iCHEF RH V319] Ouverture fiche impossible',error);return false;}
  };
})();
</script>

<!-- iCHEF RH V323 · Le menu central est masqué directement sur son élément source. -->
<!-- iCHEF RH V321 — suppression du menu central en double, menu latéral gauche conservé.
     Correction d'affichage uniquement : aucune modification des actions, sessions, PIN ou API. -->
<style id="ichef-rh-v321-single-sidebar">
/* Le menu central est le sidebar historique du cockpit. Le menu de gauche
   reste responsable de la navigation RH. Ne pas retirer le nœud du DOM :
   certains anciens modules peuvent encore y chercher leurs boutons. */
#director-hub > aside.rh-cockpit-sidebar { display:none !important; }
/* Le contenu libéré occupe tout l'espace du cockpit. */
#director-hub.rh-cockpit-shell { grid-template-columns: minmax(0,1fr) !important; }
#director-hub > main.rh-cockpit-main {
  grid-column:1 / -1 !important;
  min-width:0 !important;
  width:100% !important;
  max-width:none !important;
  flex:1 1 auto !important;
}
@media print { #director-hub > aside.rh-cockpit-sidebar { display:none !important; } }
</style>

<!-- iCHEF RH V322 — correction renforcée : une SEULE navigation à gauche. -->
<style id="ichef-rh-v322-remove-middle-nav">
/* L'aside historique, situé DANS le cockpit, est la barre centrale en double.
   Le menu blanc #rh-v313-navdock (frère du cockpit dans body) reste intact. */
#director-hub > aside.rh-cockpit-sidebar,
#director-hub > .rh-cockpit-sidebar,
#director-hub .rh-cockpit-sidebar:not(#rh-v313-navdock) {
  display:none !important;
  visibility:hidden !important;
  width:0 !important;
  max-width:0 !important;
  min-width:0 !important;
  flex:0 0 0 !important;
  overflow:hidden !important;
}
#director-hub.rh-cockpit-shell {
  grid-template-columns:minmax(0,1fr) !important;
  padding-left:0 !important;
}
#director-hub > .rh-cockpit-main {
  grid-column:1 / -1 !important;
  flex:1 1 auto !important;
  min-width:0 !important;
  width:100% !important;
  max-width:none !important;
  margin-left:0 !important;
}
/* Quand le cockpit est la vue visible et que le dock de gauche existe,
   ne pas réserver une seconde colonne pour le menu caché. */
body:has(#director-hub:not([style*="display: none"])) #director-hub .rh-cockpit-main { min-width:0 !important; }
</style>
<script id="ichef-rh-v322-remove-middle-nav-script">
(()=>{'use strict';
  if(window.__ichefRhV322MenuFix)return;
  window.__ichefRhV322MenuFix=true;
  const apply=()=>{
    const hub=document.getElementById('director-hub');
    const original=hub?.querySelector(':scope > aside.rh-cockpit-sidebar');
    if(!original)return;
    // Garder le DOM et les anciens handlers pour la compatibilité RH.
    // Force le style sur l'élément exact, même si une feuille CSS historique
    // tente de réafficher la seconde barre de navigation.
    original.style.setProperty('display','none','important');
    original.style.setProperty('visibility','hidden','important');
    original.setAttribute('aria-hidden','true');
    original.setAttribute('inert','');
    const main=hub.querySelector(':scope > main.rh-cockpit-main');
    if(main){
      main.style.setProperty('width','100%','important');
      main.style.setProperty('min-width','0','important');
      main.style.setProperty('max-width','none','important');
      main.style.setProperty('flex','1 1 auto','important');
      main.style.setProperty('grid-column','1 / -1','important');
    }
    hub.style.setProperty('grid-template-columns','minmax(0,1fr)','important');
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});
  else apply();
  // Le menu d'origine peut être redessiné lors d'un retour au tableau RH.
  // Observer uniquement le nœud de navigation, sans toucher au login/sockets.
  const observe=()=>{
    const hub=document.getElementById('director-hub');
    if(!hub)return;
    const mo=new MutationObserver(()=>{
      const original=hub.querySelector(':scope > aside.rh-cockpit-sidebar');
      if(original && original.style.getPropertyValue('display')!=='none')apply();
    });
    mo.observe(hub,{childList:true});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe,{once:true});
  else observe();
})();
</script>

<!-- iCHEF RH V328 — UN SEUL MENU : pas de dock interne dupliqué. -->
<style id="ichef-rh-v328-no-duplicate-nav">
/* Le menu blanc principal à gauche appartient à la coque de navigation RH.
   Les deux menus internes du cockpit ne doivent pas être affichés. */
#rh-v313-navdock, #rh-v313-menu-toggle,
#director-hub > aside.rh-cockpit-sidebar {display:none!important;visibility:hidden!important;pointer-events:none!important;}
#director-hub.rh-cockpit-shell {grid-template-columns:minmax(0,1fr)!important; min-width:0!important;}
#director-hub > main.rh-cockpit-main {grid-column:1/-1!important;min-width:0!important;max-width:none!important;width:100%!important;}
/* Supprime la colonne vide que V327 réservait pour le dock disparu. */
body.rh-v313-section-open > #director-hub.full-interface,
body.rh-v313-section-open > .full-interface:not(#director-hub) {
  margin-left:0!important;width:100%!important;max-width:none!important;
}
</style>

<!-- iCHEF RH V330 : design du menu RH identique au Planning RH Premium (fond bleu nuit). -->
<style id="ichef-rh-v330-planning-style-sidebar">
/* Seuls les menus RH existants sont restylés : aucune action, connexion ou session modifiée. */
@media screen and (min-width:851px) {
  #rh-v226-sidebar, #rh-v236-side {width:224px!important;min-width:224px!important;max-width:224px!important;}
  #rh-v226-shell {grid-template-columns:224px minmax(0,1fr)!important;}
  #rh-v236-individual-shell {grid-template-columns:224px minmax(0,1fr)!important;}
}
#rh-v226-sidebar, #rh-v236-side {
  background:#0e1a25!important;color:#d7e0e6!important;
  border-right:1px solid #263a49!important;
  box-shadow:none!important;
}
#rh-v226-sidebar [id*="brand"], #rh-v236-brand,
#rh-v226-sidebar [class*="brand"] {color:#fff!important;}
#rh-v226-sidebar [id*="brand"] *, #rh-v236-brand .main,
#rh-v236-brand .main b {color:#fff!important;}
#rh-v226-sidebar [class*="nav-label"], #rh-v236-side .rh-v236-nav-label,
#rh-v226-sidebar [class*="section-label"] {
  color:#92a3ae!important;letter-spacing:1.6px!important;
}
#rh-v226-sidebar button.rh-v226-nav-btn,
#rh-v226-sidebar button[data-v226-nav],
#rh-v236-side button.rh-v236-nav {
  color:#b4c3cc!important;background:transparent!important;
  border:0!important;border-radius:11px!important;box-shadow:none!important;
  font-weight:700!important;text-align:left!important;
}
#rh-v226-sidebar button.rh-v226-nav-btn:hover,
#rh-v226-sidebar button[data-v226-nav]:hover,
#rh-v236-side button.rh-v236-nav:hover {
  background:#1b2b39!important;color:#fff!important;
}
#rh-v226-sidebar button.rh-v226-nav-btn.active,
#rh-v226-sidebar button[data-v226-nav].active,
#rh-v226-sidebar button[aria-current="page"],
#rh-v236-side button.rh-v236-nav.active {
  color:#14212a!important;background:#f3f5f5!important;
  box-shadow:0 3px 18px rgba(0,0,0,.12)!important;
}
#rh-v226-sidebar button.rh-v226-nav-btn.active *,
#rh-v226-sidebar button[data-v226-nav].active *,
#rh-v236-side button.rh-v236-nav.active * {color:#14212a!important;}
#rh-v226-sidebar button:focus-visible,#rh-v236-side button:focus-visible {
 outline:3px solid #b7d6eb!important;outline-offset:2px!important;
}
#rh-v226-sidebar [id*="side-bottom"], #rh-v236-side-bottom,
#rh-v226-sidebar [class*="side-footer"] {
  background:#162d3c!important;border:1px solid #355061!important;
  border-radius:11px!important;color:#e7edf1!important;
}
#rh-v226-sidebar [id*="side-bottom"] *, #rh-v236-side-bottom * {color:#e7edf1!important;}
/* Empêche la réapparition de l'ancien menu interne en doublon. */
#director-hub > aside.rh-cockpit-sidebar, #rh-v313-navdock {display:none!important;}
@media(max-width:850px) {
  #rh-v226-sidebar, #rh-v236-side {max-width:none!important;}
}
</style>
</body>
</html>















<!DOCTYPE html>
<html lang="fr">
<head>
<!-- iCHEF RH V296 : fichiers uniques, rechargement des ressources versionnées ; authentification et scripts RH conservés. -->
<!-- iCHEF RH V265 · Contrôle des dépendances statiques uniquement ; aucun changement des PIN, API ou permissions. -->
<script id="ichef-rh-dependency-diagnostic-v266">
(()=>{
 'use strict';
 const failures=new Set();
 const required=['rh.css','rh-core.js','rh-modules.js'];
 window.addEventListener('error',e=>{
   const el=e.target;
   if(!(el instanceof HTMLScriptElement||el instanceof HTMLLinkElement)) return;
   const raw=el.src||el.href||'';
   if(required.some(p=>{try{return new URL(raw,location.href).pathname.endsWith('/'+p);}catch(_){return false;}}))failures.add(raw);
 },true);
 window.addEventListener('load',()=>{
   const essentials=[['API',typeof API!=='undefined'],['verifyPinWithServer',typeof verifyPinWithServer==='function'],['getRhSettings',typeof getRhSettings==='function'],['hydrateRhSettingsForm',typeof hydrateRhSettingsForm==='function']];
   const missing=essentials.filter(([n,ok])=>!ok).map(([n])=>n);
   const styleCheck=!!document.querySelector('.gateway-panel')&&getComputedStyle(document.documentElement).getPropertyValue('--ichef-rh-v266-css-loaded').trim()==='1';
   if(!failures.size&&!missing.length&&styleCheck)return;
   const panel=document.createElement('div');panel.setAttribute('role','alert');panel.id='ichef-rh-v266-assets-error';
   panel.style.cssText='position:fixed;z-index:2147483646;bottom:12px;left:12px;right:12px;max-width:800px;margin:auto;padding:16px;border:2px solid #e2b04a;border-radius:14px;background:#14202b;color:#fff;font:600 14px/1.5 system-ui,sans-serif;box-shadow:0 14px 50px #0009;';
   const h=document.createElement('strong');h.textContent='iCHEF RH : fichiers manquants ou non chargés';h.style.cssText='display:block;color:#fbd28d;font-size:17px;margin-bottom:8px;';panel.appendChild(h);
   const p=document.createElement('p');p.style.margin='0';p.textContent='Déployer ensemble rh.html, rh.css, rh-core.js et rh-modules.js à la racine de GitHub. Aucune connexion par PIN ne sera contournée.';panel.appendChild(p);
   if(failures.size){const e=document.createElement('p');e.textContent='Ressources en échec : '+[...failures].join(', ');panel.appendChild(e);}
   if(missing.length){const e=document.createElement('p');e.textContent='Fonctions indisponibles : '+missing.join(', ');panel.appendChild(e);}
   if(!styleCheck){const e=document.createElement('p');e.textContent='Feuille de style RH absente : vérifier rh.css (HTTP 200, text/css).';panel.appendChild(e);}
   document.body.appendChild(panel);
 },{once:true});
})();
</script>

<script id="ichef-rh-cache-scope-preserve">
;
/* RH V264 - preserved script #0 */

// V257 : aucun nettoyage global des caches iCHEF.
// Chaque service worker gère ses propres versions, sans toucher aux autres modules.


</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<meta http-equiv="Cache-Control" content="no-store, no-cache, must-revalidate, max-age=0">
<meta http-equiv="Pragma" content="no-cache">
<meta http-equiv="Expires" content="0">
<title>iCHEF RH · Legal Command Center · France / Suisse</title>
<meta name="ichef-build" content="RH-V330-NAV-BLEU-PLANNING">
<script>
;
/* RH V264 - preserved script #1 */
window.ICHEF_PLANNING_PREMIUM_ONLY=true;

</script>
<!-- RH V260 : les polices non critiques ne bloquent plus le premier affichage. -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;800;900&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<noscript><link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;800;900&display=swap" rel="stylesheet"></noscript>
<!-- Socket.IO est chargé juste avant rh-core, après le HTML : aucun blocage du premier écran. -->
<script>
;
/* RH V264 - preserved script #2 */
        // 🛡️ SÉCURITÉ ET IDENTIFICATION
        const ICHEF_LOCAL_PREVIEW = window.location.protocol === "file:";
        if (!ICHEF_LOCAL_PREVIEW && window.location.hostname !== "os.ichef.ch" && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
            document.documentElement.innerHTML = "<h1 style='color:red; text-align:center; margin-top:20%; font-family:sans-serif;'>VIOLATION DE LICENCE iCHEF OS</h1>";
            throw new Error("Exécution non autorisée.");
        }
        document.addEventListener('contextmenu', event => event.preventDefault());
        document.onkeydown = function(e) {
            if(e.keyCode == 123) return false;
            if(e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false;
            if(e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false;
            if(e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false;
        }
        const urlParams = new URLSearchParams(window.location.search);
        let tenantID = urlParams.get('tenantID') || localStorage.getItem('ichef_tenant_id');
        if(!tenantID) window.location.href = 'connexionpartenaire.html';
        const SERVER_URL = (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") ? "http://localhost:10000" : "https://tableau-system.onrender.com";

</script>
<!-- RH V263: styles RH complets embarqués, aucun fichier CSS RH externe nécessaire. -->
<!-- iCHEF RH V255 | CSS de secours embarque : evite ecran sans mise en forme si rh.css est absent/erreur cache. -->
<style id="ichef-rh-v266-minimum-gateway">
html{background:#080a0d}body{margin:0;background:#080a0d;color:#f2f3f4;font:500 15px/1.5 Inter,system-ui,Arial,sans-serif}button{font:inherit;cursor:pointer}
#landing-portal.official-gateway{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(140deg,#050608,#101923);text-align:center}
.official-gateway .gateway-panel{position:relative;width:min(600px,94%);margin:auto;padding:24px 24px 38px;display:flex;flex-direction:column;align-items:center;gap:14px}
.gateway-brand{font-size:52px;letter-spacing:.16em;font-weight:900}.gateway-os{font-size:12px;letter-spacing:.4em}.gateway-title{font-weight:850;font-size:17px;letter-spacing:.08em}.gateway-subtitle{font-size:12px;letter-spacing:.1em}
.gateway-keypad{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;width:min(440px,100%)}.gateway-key{min-height:55px;background:#17202a;border:1px solid #53606a;border-radius:13px;color:#fff;font-size:22px;font-weight:800}.gateway-key:focus-visible{outline:3px solid #e1b14a}
.gateway-pin-dots{display:flex;gap:12px;justify-content:center;margin:10px auto}.gateway-pin-dot{width:14px;height:14px;border-radius:50%;border:2px solid #c5c8cf}.gateway-submit,.gateway-validate{min-height:52px;border-radius:12px;background:#d6a739;border:0;color:#111;font-weight:900}
</style>
<link rel="stylesheet" href="./rh.css?v=331" id="ichef-rh-css-v266">

<meta id="ichef-rh-v252-thirteenth-style" data-rh-v264-style-externalized="true">
<!-- =========================================================
         iCHEF RH — RESPONSIVE UNIVERSEL
         Fiche employé + modales + interfaces
         ========================================================= -->

<meta id="ichef-rh-v226-dashboard-target-style" data-rh-v264-style-externalized="true">


<meta id="ichef-rh-v227-dashboard-bugfix-style" data-rh-v264-style-externalized="true">


<meta id="ichef-rh-v240-critical-shell-css" data-rh-v264-style-externalized="true">


<meta id="ichef-rh-v241-contact-style" data-rh-v264-style-externalized="true">


<meta id="ichef-rh-v242-active-menu-fix" data-rh-v264-style-externalized="true">


<meta id="ichef-rh-v243-online-badge-fix" data-rh-v264-style-externalized="true">

<!-- iCHEF RH — CORRECTIF VISUEL CIBLÉ DU MENU LATÉRAL (aucune modification JS/API) -->
<meta id="ichef-rh-sidebar-contrast-fix-v253" data-rh-v264-style-externalized="true">
<!-- RH V286 : code provisoire individuel généré en sécurité. -->
<style id="ichef-rh-v286-pin-style">
  .rh-v203-pin-row { flex-wrap:wrap; gap:7px; }
  #rh-v286-generate-pin { min-height:42px;white-space:nowrap; }
  #rh-v286-generate-pin[hidden] { display:none!important; }
  #staff-pin[readonly] { background:#f5f7f8;cursor:default; }
  @media (max-width:620px) {
    .rh-v203-pin-row { display:flex;flex-wrap:wrap; }
    .rh-v203-pin-row #staff-pin { flex:1 1 100%; }
    .rh-v203-pin-row .btn-outline { flex:1 1 140px;min-width:0; }
  }
</style>

<!-- iCHEF RH V288 : suppression visuelle du panneau redondant « PLANNING OFFICIEL · SOURCE UNIQUE ».
     Le planning RH Premium, l'annuaire par secteur et toutes les fonctions RH restent intacts. -->
<style id="ichef-rh-v288-hide-duplicate-planning-note">
#hr-interface > .rh-v259-entry,
#rh-v226-primary > .rh-v259-entry,
#rh-v236-individual-shell #rh-v236-content > .rh-v259-entry {
  display: none !important;
}
</style>
<!-- V290 : uniquement la lisibilite de l'annuaire. Aucun changement donnees, PIN, droits ni API. -->
<style id="ichef-rh-v290-annuaire-visible-style">
/* Un seul defilement : la page RH. Evite que la seconde liste soit cachee
   en bas par une barre flottante, ou piegee dans une zone a 56vh. */
#rh-v287-directory .v287-groups {
  display:grid!important;
  height:auto!important;
  max-height:none!important;
  overflow:visible!important;
  overscroll-behavior:auto!important;
  scrollbar-width:auto!important;
  padding:4px 2px 12px!important;
  gap:14px!important;
}
#hr-interface > #rh-v287-directory {
  height:auto!important;
  min-height:0!important;
  overflow:visible!important;
  padding-bottom:24px!important;
  margin-bottom:clamp(110px,16vh,170px)!important;
  scroll-margin-top:15px;
}
#rh-v287-directory .v287-row{min-height:69px!important;row-gap:7px!important;}
#rh-v287-directory .v287-identity-text strong{font-size:14px!important;line-height:1.3!important;}
#rh-v287-directory .v287-identity-text small{font-size:11px!important;color:#536b7b!important;}
#rh-v287-directory .v287-role{font-size:13px!important;color:#294252!important;}
#rh-v287-directory .v287-row-actions button{min-height:40px!important;}
#rh-v287-directory .v287-group-title{font-size:14px!important;padding:11px 15px!important;}
@media(max-width:950px){
  #rh-v287-directory .v287-row{grid-template-columns:minmax(0,1fr) minmax(105px,.7fr) auto;}
}
@media(max-width:650px){
  #hr-interface > #rh-v287-directory{padding:12px!important;margin-bottom:115px!important;}
  #rh-v287-directory .v287-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px!important;}
  #rh-v287-directory .v287-row-actions{grid-column:1/-1;justify-content:stretch;}
  #rh-v287-directory .v287-row-actions button{flex:1 1 125px;}
  #rh-v287-directory .v287-tools{gap:9px!important;}
  #rh-v287-directory .v287-group-title{padding:10px 12px!important;}
}
@media print{
  #hr-interface > #rh-v287-directory{margin-bottom:0!important;}
}
</style>
<style id="ichef-rh-v323-unique-sidebar-critical">
#director-hub > aside.rh-cockpit-sidebar{display:none!important;visibility:hidden!important;width:0!important;min-width:0!important;max-width:0!important;overflow:hidden!important}
#director-hub.rh-cockpit-shell{grid-template-columns:minmax(0,1fr)!important}
#director-hub > main.rh-cockpit-main{grid-column:1/-1!important;min-width:0!important;width:100%!important;max-width:none!important}
</style>

<!-- iCHEF RH V327 : garder le menu blanc à gauche, supprimer UNIQUEMENT le menu du centre.
     Le dock V313 reprend les commandes existantes ; aucune modification de sécurité ou API. -->
<style id="ichef-rh-v327-unique-left-navigation">
/* La navigation du milieu était l'aside interne au cockpit. Elle reste dans le DOM
   pour ses gestionnaires existants, mais ne peut plus être affichée. */
#director-hub > aside.rh-cockpit-sidebar {
  display:none!important;visibility:hidden!important;pointer-events:none!important;
  width:0!important;min-width:0!important;max-width:0!important;
  flex:0 0 0!important;overflow:hidden!important;
}
#director-hub.rh-cockpit-shell {grid-template-columns:minmax(0,1fr)!important;min-width:0!important;}
#director-hub > main.rh-cockpit-main {
  grid-column:1 / -1!important;min-width:0!important;width:100%!important;max-width:none!important;
}
/* Le menu de gauche V313 est présent dans toutes les vues RH autorisées,
   y compris le cockpit. Ne pas afficher de dock sur la page de connexion. */
@media (min-width:851px) {
  body.rh-v313-section-open > #director-hub.full-interface {
    margin-left:260px!important;width:calc(100% - 260px)!important;
    max-width:none!important;box-sizing:border-box!important;
  }
}
@media (max-width:850px) {
  body.rh-v313-section-open > #director-hub.full-interface {
    margin-left:0!important;width:100%!important;max-width:100%!important;
  }
}
@media print {body.rh-v313-section-open > #director-hub.full-interface{margin-left:0!important;width:100%!important}}
</style>
</head>
<body>
<div id="landing-portal" class="official-gateway">
<button class="gateway-fullscreen" id="btn-kiosk" type="button">PLEIN ÉCRAN</button>
<div class="gateway-panel" aria-label="Porte d'entrée officielle iCHEF OS">
<div class="gateway-brand"><span class="gateway-i">i</span>CHEF<sup>®</sup></div>
<div class="gateway-os">OPERATING SYSTEM</div>
<div class="gateway-separator"></div>
<div class="gateway-title">DIRECTION & PILOTAGE RH</div>
<div class="gateway-subtitle">CHEFS · RESPONSABLES · DIRECTION · RH</div>
<div id="official-pin-display" class="gateway-pin-dots" aria-label="Code PIN saisi">
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-dot"></span>
<span class="gateway-pin-overflow" id="official-pin-overflow"></span>
</div>
<div class="gateway-keypad" aria-label="Clavier numérique">
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(1)">1</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(2)">2</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(3)">3</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(4)">4</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(5)">5</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(6)">6</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(7)">7</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(8)">8</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(9)">9</button>
<button class="gateway-key action" type="button" onclick="clearOfficialGatewayPin()">EFFACER</button>
<button class="gateway-key" type="button" onclick="appendOfficialGatewayPin(0)">0</button>
<button class="gateway-key back" type="button" onclick="deleteOfficialGatewayPin()" aria-label="Effacer le dernier chiffre">⌫</button>
</div>
<button id="official-gateway-submit" class="gateway-submit" type="button" onclick="submitOfficialGatewayPin()">
<span>VALIDER LE PIN</span>
<span class="arrow">→</span>
</button>
<div id="official-gateway-status" class="gateway-status">
<span class="gateway-status-dot"></span>
<span id="official-gateway-status-text">ACCÈS RH AUTORISÉ · PIN SERVEUR REQUIS</span>
</div>
<button class="gateway-control" type="button" onclick="openOfficialAccessCenter()">CENTRE DE CONTRÔLE</button>
</div>
<div class="gateway-corner left">
        CUISINER<br>GÉRER<br>PERFORMER
</div>
<div class="gateway-corner right">
<strong>V1.1</strong><br>QU'UN LOGICIEL<br>UN SYSTÈME
</div>
<div id="official-access-center" class="gateway-access-center" aria-hidden="true">
<div class="gateway-access-card">
<div class="gateway-access-head">
<div>
<div class="kicker">iCHEF OS · CONTRÔLE D'ACCÈS · V77</div>
<h2>Modules RH synchronisés</h2>
</div>
<button class="gateway-access-close" type="button" onclick="closeOfficialAccessCenter()">FERMER</button>
</div>
<div class="gateway-access-grid">
<button class="gateway-access-option" type="button" onclick="openRhLinkedModule('portail-staff.html')">
<small>Espace collaborateur</small>
<strong>Portail Staff</strong>
<p>Planning personnel, heures, demandes, vacances et historique.</p>
</button>
<button class="gateway-access-option" type="button" onclick="openRhLinkedModule('pointeuse.html')">
<small>Temps de travail</small>
<strong>Pointeuse</strong>
<p>Entrées, sorties, pauses et pointages synchronisés avec le RH.</p>
</button>
</div>
<div class="gateway-access-admin">
<button type="button" onclick="openRhLinkedModule('admin.html')">Administration système</button>
</div>
</div>
</div>
</div>
<div class="modal" id="dept-modal">
<div class="modal-content">
<div class="modal-header">
<h3 style="color:var(--gold);">Département</h3>
<button class="btn-outline" style="border:none;" onclick="closeDeptSelection()">FERMER</button>
</div>
<div style="display:flex; flex-direction:column; gap:10px;">
<button class="pay-btn" onclick="showPinPad('admin')">DIRECTION / RESPONSABLE RH</button>
<div style="color:var(--text-muted);font-size:.72rem;line-height:1.5;text-align:center;padding:8px 6px;">
                    Les collaborateurs utilisent exclusivement portail-staff.html et pointeuse.html.
</div>
</div>
</div>
</div>
<div class="modal" id="pin-modal">
<div class="modal-content" style="background:var(--bg); border:1px solid var(--border); box-shadow:0 20px 50px rgba(0,0,0,0.8);">
<h3 id="pin-dept-title" style="color:var(--text-main); font-weight:300; letter-spacing:2px; text-transform:uppercase; margin-top:0;">CODE REQUIS</h3>
<div id="staff-select-container" style="display:none; margin-bottom: 20px;">
<label for="staff-login-select" style="display:block;color:var(--text-muted);font-size:.68rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px;">Nom / Prénom</label>
<select id="staff-login-select" class="input-full" style="text-align:center; font-size:1.1rem; color:var(--accent); border-color:var(--accent);"></select>
<div style="color:var(--text-muted);font-size:.66rem;margin-top:10px;text-align:center;">Sélectionnez votre profil puis saisissez votre PIN personnel.</div>
</div>
<div id="pin-display" class="pin-display"></div>
<div class="pin-pad">
<button class="pin-btn" onclick="appendPin(1)">1</button><button class="pin-btn" onclick="appendPin(2)">2</button><button class="pin-btn" onclick="appendPin(3)">3</button>
<button class="pin-btn" onclick="appendPin(4)">4</button><button class="pin-btn" onclick="appendPin(5)">5</button><button class="pin-btn" onclick="appendPin(6)">6</button>
<button class="pin-btn" onclick="appendPin(7)">7</button><button class="pin-btn" onclick="appendPin(8)">8</button><button class="pin-btn" onclick="appendPin(9)">9</button>
<button class="pin-btn" onclick="cancelPin()" style="color:var(--alert); border-color:var(--border);">X</button>
<button class="pin-btn" onclick="appendPin(0)">0</button>
<button class="pin-btn" onclick="submitPin()" style="color:var(--gold); border-color:var(--gold);">OK</button>
<button onclick="return iChefRhHardHome(event)"
                    style="width: 100%; margin-top: 25px; padding: 14px; background: rgba(212, 175, 55, 0.05); border: 1px solid var(--gold); color: var(--gold); border-radius: 12px; font-weight: 800; font-size: 0.9rem; cursor: pointer; text-transform: uppercase; letter-spacing: 1px; transition: 0.2s;"
                    onmouseover="this.style.background='rgba(212, 175, 55, 0.15)'"
                    onmouseout="this.style.background='rgba(212, 175, 55, 0.05)'">
                 RETOUR MENU RH
</button>
</div>
</div>
</div>
<div class="modal" id="punch-modal">
<div class="modal-content punch-terminal">
<div class="punch-terminal-head">
<div>
<div class="punch-terminal-brand">iCHEF RH</div>
<h3 class="punch-terminal-title">Pointeuse</h3>
</div>
<div style="display:flex;gap:8px;align-items:center;">
<button class="punch-exit-kiosk" id="punch-exit-kiosk" onclick="return iChefRhHardHome(event)">QUITTER LE MODE</button>
<button class="btn-outline punch-close-standard" onclick="cancelPunchClock()">FERMER</button>
</div>
</div>
<div class="punch-clock-now">
<div class="punch-clock-time" id="punch-clock-time">--:--</div>
<div class="punch-clock-date" id="punch-clock-date">--</div>
</div>
<div class="punch-terminal-grid">
<div class="punch-camera-panel">
<video id="punch-video" autoplay playsinline></video>
<canvas id="punch-canvas" style="display:none;"></canvas>
</div>
<div class="punch-code-panel">
<div class="punch-code-label">Souriez et entrez votre code PIN</div>
<div id="punch-display" class="pin-display"></div>
<div class="pin-pad">
<button class="pin-btn" onclick="appendPunchPin(1)">1</button>
<button class="pin-btn" onclick="appendPunchPin(2)">2</button>
<button class="pin-btn" onclick="appendPunchPin(3)">3</button>
<button class="pin-btn" onclick="appendPunchPin(4)">4</button>
<button class="pin-btn" onclick="appendPunchPin(5)">5</button>
<button class="pin-btn" onclick="appendPunchPin(6)">6</button>
<button class="pin-btn" onclick="appendPunchPin(7)">7</button>
<button class="pin-btn" onclick="appendPunchPin(8)">8</button>
<button class="pin-btn" onclick="appendPunchPin(9)">9</button>
<button class="pin-btn" style="color:var(--warning);border-color:var(--border-strong);" onclick="deleteLastPunchPin()">EFF</button>
<button class="pin-btn" onclick="appendPunchPin(0)">0</button>
<button class="pin-btn" style="color:var(--gold);border-color:var(--gold);" onclick="submitPunch()">OK</button>
</div>
</div>
</div>
<div id="punch-success-overlay" class="punch-success-overlay">
<h2 id="punch-success-title">POINTAGE ENREGISTRÉ</h2>
<div class="punch-success-name" id="punch-success-name"></div>
<div class="punch-success-time" id="punch-success-time"></div>
</div>
</div>
</div>
<div class="full-interface rh-cockpit-shell" id="director-hub">
<aside class="rh-cockpit-sidebar" style="display:none!important;visibility:hidden!important;max-width:0!important;min-width:0!important;width:0!important;overflow:hidden!important;" aria-hidden="true">
<div class="rh-cockpit-brand" onclick="return iChefRhHardHome(event)" title="Accueil RH">
<div class="rh-cockpit-brand-main"><span>i</span>CHEF</div>
<div class="rh-cockpit-brand-sub">OPERATING SYSTEM</div>
</div>
<nav class="rh-cockpit-nav" aria-label="Navigation RH">
<span class="rh-v224-nav-label">PILOTER</span>
<button class="active" type="button" onclick="renderRhCockpit();"><span class="rh-nav-ico">◈</span><span>Tableau de bord</span></button>
<button type="button" onclick="return iChefOpenPlanningRH()"><span class="rh-nav-ico">▦</span><span>Planning</span></button>
<button type="button" onclick="return ichefOpenTeamDirectoryV317(event)"><span class="rh-nav-ico">◎</span><span>Équipe</span></button>
<button type="button" id="rh-staff-invites-nav-v280" onclick="openRhStaffInvitesV280()"><span class="rh-nav-ico">✉</span><span>Invitations Staff</span></button>
<span class="rh-v224-nav-label">TEMPS</span>
<button type="button" onclick="openInterface('timesheets')"><span class="rh-nav-ico">◷</span><span>Heures & pointages</span></button>
<button type="button" onclick="openInterface('requests')"><span class="rh-nav-ico">▤</span><span>Demandes</span><b id="rh-side-request-badge">0</b></button>
<button type="button" onclick="openInterface('requests')"><span class="rh-nav-ico">◇</span><span>Congés & absences</span></button>
<span class="rh-v224-nav-label">ADMINISTRER</span>
<button type="button" onclick="openInterface('hr'); setTimeout(()=>openStaffModal(),180);"><span class="rh-nav-ico">▣</span><span>Contrats</span></button>
<button type="button" onclick="openInterface('logs')"><span class="rh-nav-ico">▥</span><span>Rapport pointeuse</span></button>
<span class="rh-v224-nav-label">INTELLIGENCE</span>
<button type="button" onclick="openPlanningAssistant()"><span class="rh-nav-ico">✦</span><span>Assistance planning</span></button>
<button type="button" onclick="openRhPlanningSettingsV103()"><span class="rh-nav-ico">⚙</span><span>Réglages IA RH</span></button>
<button type="button" onclick="openRhDocumentsCenterV103()"><span class="rh-nav-ico">▧</span><span>Documents salariés</span></button>
</nav>
<div class="rh-cockpit-side-spacer"></div>
<div class="rh-cockpit-side-footer">
<strong>CUISINER<br>GÉRER<br>PERFORMER</strong>
<span>iCHEF OS · RH</span>
</div>
</aside>
<main class="rh-cockpit-main">
<header class="rh-cockpit-topbar">
<div class="rh-cockpit-top-title">Ressources Humaines</div>
<label class="rh-cockpit-search">
<span>⌕</span>
<input id="rh-cockpit-search" type="search" placeholder="Rechercher un collaborateur..." oninput="renderRhCockpit(this.value)">
</label>
<div class="rh-cockpit-online"><i></i> EN LIGNE · SYNCHRONISÉ</div>
<button class="rh-cockpit-venue" type="button" onclick="backToHub()">
<span class="rh-venue-icon">▣</span>
<span><strong id="rh-venue-name">Établissement</strong><small>RH Direction · <b id="hub-dept-display">DIRECTION</b></small></span>
</button>
<button class="rh-cockpit-logout" type="button" onclick="fullLogout()" title="Déconnexion">↪</button>
</header>
<div class="rh-cockpit-content">
<section class="rh-cockpit-heading-row">
<div>
<h1>Ressources Humaines</h1>
<p>Présences, équilibre des heures et planning en temps réel</p>
</div>
<div class="rh-week-controls" title="Planning modifiable jusqu’à 6 mois dans le futur">
<button id="rh-cockpit-prev-week" type="button" onclick="rhCockpitMoveWeek(-1)" aria-label="Semaine précédente">‹</button>
<strong id="rh-cockpit-week-label">—</strong>
<button id="rh-cockpit-next-week" type="button" onclick="rhCockpitMoveWeek(1)" aria-label="Semaine suivante">›</button>
<button id="rh-cockpit-horizon-btn" type="button" onclick="rhCockpitGoToHorizon()" title="Aller à la dernière semaine planifiable">+6 MOIS</button>
</div>
</section>
<section class="rh-cockpit-kpis" aria-label="Indicateurs RH">
<article class="rh-kpi-card blue">
<div class="rh-kpi-icon">◎</div>
<div><small>COLLABORATEURS</small><strong><span id="stat-total-staff">0</span></strong><p><span id="stat-active-staff">0</span> en service aujourd’hui</p></div>
</article>
<article class="rh-kpi-card green">
<div class="rh-kpi-icon">◷</div>
<div><small>HEURES PLANIFIÉES</small><strong id="rh-cockpit-planned">0 h</strong><p>Cette semaine</p></div>
</article>
<article class="rh-kpi-card gold">
<div class="rh-kpi-icon">◎</div>
<div><small>OBJECTIF</small><strong id="rh-cockpit-target">0 h</strong><p id="rh-cockpit-percent">0% des contrats</p></div>
</article>
<article class="rh-kpi-card red rh-v225-alert-kpi">
<div class="rh-kpi-icon">△</div>
<div>
<small>ALERTES</small>
<strong id="rh-v225-alert-count">0</strong>
<p id="rh-v225-alert-summary">Aucune alerte prioritaire</p>
<span id="rh-cockpit-missing" hidden>0 h</span>
<span id="rh-cockpit-under" hidden>Équipe équilibrée</span>
</div>
</article>
<article class="rh-kpi-card amber clickable" onclick="openInterface('requests')">
<div class="rh-kpi-icon">▤</div>
<div><small>DEMANDES EN ATTENTE</small><strong id="req-badge">0</strong><p id="rh-cockpit-request-sub">À traiter</p></div><span class="rh-kpi-arrow">→</span>
</article>
</section>
<section class="rh-ops-overview" aria-label="Vue opérationnelle de l’équipe">
<article class="rh-cockpit-panel rh-live-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>●</span><strong>En service maintenant</strong><b id="rh-cockpit-live-count">0</b></div>
<button class="rh-text-link" type="button" onclick="openInterface('timesheets')">Pointages</button>
</div>
<div id="rh-cockpit-live-service" class="rh-live-list"></div>
</article>
<article class="rh-cockpit-panel rh-balance-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>±</span><strong>Équilibre heures</strong></div>
<span class="rh-panel-note">Planifié vs contrat · semaine</span>
</div>
<div id="rh-cockpit-balance" class="rh-balance-grid"></div>
</article>
<article class="rh-cockpit-panel rh-today-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>◷</span><strong>Planning aujourd’hui</strong></div>
<button class="rh-text-link" type="button" onclick="rhCockpitToday()">Voir la journée</button>
</div>
<div id="rh-cockpit-today-summary" class="rh-today-summary"></div>
</article>
</section>
<section class="rh-cockpit-panel rh-planning-panel">
<div class="rh-panel-head">
<div class="rh-panel-title"><span>▣</span><strong>Planning de la semaine</strong></div>
<div class="rh-panel-tabs" aria-label="Vue du planning">
<button type="button" data-rh-plan-view="day" onclick="rhCockpitSetPlanView('day')">Aujourd’hui</button>
<button class="active" type="button" data-rh-plan-view="week" onclick="rhCockpitSetPlanView('week')">Semaine</button>
<button type="button" data-rh-plan-view="month" onclick="rhCockpitSetPlanView('month')">Mois</button>
</div>
<div class="rh-panel-actions">
<button type="button" onclick="openInterface('hr')">Filtres</button>
<button class="publish" type="button" onclick="publishRhPlanningToStaff()">↗ Publier au staff</button>
</div>
</div>
<div class="rh-planning-table-wrap">
<table class="rh-planning-table">
<thead id="rh-cockpit-plan-head"></thead>
<tbody id="rh-cockpit-plan-body"></tbody>
</table>
</div>
<button class="rh-view-full-plan" type="button" onclick="return iChefOpenPlanningRH()">OUVRIR LE PLANNING COMPLET →</button>
</section>
<section class="rh-cockpit-bottom-grid">
<article class="rh-cockpit-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>▤</span><strong>À faire maintenant</strong><b id="rh-cockpit-todo-count">0</b></div>
<button class="rh-text-link" type="button" onclick="openInterface('requests')">Voir tout</button>
</div>
<div id="rh-cockpit-todo" class="rh-cockpit-list"></div>
</article>
<article class="rh-cockpit-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>▥</span><strong>Heures & productivité</strong></div>
<button class="rh-text-link" type="button" onclick="openInterface('timesheets')">Voir détails</button>
</div>
<div id="rh-cockpit-hours" class="rh-hours-summary"></div>
</article>
<article class="rh-cockpit-panel">
<div class="rh-panel-head compact">
<div class="rh-panel-title"><span>♢</span><strong>Alertes légales & opérationnelles</strong></div>
<button class="rh-text-link" type="button" onclick="openPlanningAssistant()">Analyser</button>
</div>
<div id="rh-cockpit-alerts" class="rh-cockpit-list"></div>
</article>
</section>
</div>
<footer class="rh-cockpit-footer">
<div><strong>iCHEF OS · RH</strong><span>V94 · Planning traçable 5 ans</span></div>
<div><i></i> Serveur en ligne <span id="rh-cockpit-sync-time">Dernière synchronisation : —</span></div>
<button type="button" onclick="return iChefRhHardHome(event)">⚙ Centre de contrôle</button>
</footer>
</main>
</div>
<div id="hr-interface" class="full-interface">
<!-- V320 : compatibilité des anciens contrôles de vue, sans bouton visible. -->
<button type="button" id="btn-toggle-view" hidden tabindex="-1" aria-hidden="true" style="display:none!important">VUE GLOBALE</button>

<header class="header rh-v216-header" style="padding: 20px 30px; margin:0;">
<div style="display:flex; align-items:center; gap:20px;">
<div class="rh-v194-titleblock"><div class="rh-v194-eyebrow">DIRECTION RH · HÔTELLERIE & RESTAURATION</div><h2>RH COMMAND CENTER</h2><div class="rh-v194-subtitle">Planning · Temps · Contrats · Droits · Paie · Audit France / Suisse</div></div>
<div id="rh-v216-main-month-nav" class="rh-v216-month-nav" style="display:flex; align-items:center; background:var(--panel); border:1px solid var(--border); border-radius:8px; padding:5px;">
<button class="month-nav-btn" onclick="changeMonth(-1)">◀</button>
<input type="month" id="month-selector" title="Planning disponible jusqu’à 6 mois dans le futur" style="background:transparent; border:none; color:var(--gold); font-size:1.1rem; font-weight:bold; outline:none; text-transform:uppercase; text-align:center;" onchange="handleMonthChange()">
<button class="month-nav-btn" onclick="changeMonth(1)">▶</button>
</div>
</div>
<!-- V314 : barre de gros boutons retirée de la page Équipe. Fonctions JS intactes. -->
</header>

<section id="rh-v194-command-strip" class="rh-v194-command-strip" aria-label="Pilotage RH légal">
  <div class="rh-v194-command-head">
    <div>
      <span class="rh-v194-command-kicker">LEGAL-FIRST WORKFORCE OS</span>
      <strong>Décider vite, sans mélanger opérationnel et conformité</strong>
    </div>
    <div class="rh-v194-command-actions">
      <button type="button" onclick="openRhLegalCommandCenterV194()">VOIR LE DOSSIER LÉGAL</button>
      <button type="button" class="muted" onclick="refreshRhLegalCommandCenterV194()">ACTUALISER</button>
    </div>
  </div>
  <div class="rh-v194-command-grid">
    <article><small>Référentiel actif</small><strong id="rh-v194-country">—</strong><span id="rh-v194-framework">Détection…</span></article>
    <article><small>Couverture dossiers</small><strong id="rh-v194-coverage">—</strong><span id="rh-v194-coverage-detail">contrats / classifications</span></article>
    <article><small>Blocages planning</small><strong id="rh-v194-blockers">—</strong><span>avant publication</span></article>
    <article><small>Avertissements</small><strong id="rh-v194-warnings">—</strong><span>à examiner</span></article>
    <article><small>Temps / preuves</small><strong id="rh-v194-timeproof">—</strong><span id="rh-v194-timeproof-detail">mois sélectionné</span></article>
    <article><small>Publication</small><strong id="rh-v194-publish">—</strong><span id="rh-v194-publish-detail">fail-closed</span></article>
  </div>
  <div class="rh-v194-command-foot">
    <span id="rh-v194-command-status" class="rh-v194-command-status checking">ANALYSE DU DOSSIER…</span>
    <span>Référentiel officiel vérifié le <b>29/09/2026</b> · les accords d’entreprise, dérogations et situations individuelles restent des données à renseigner.</span>
  </div>
</section>
<section id="planning-pro-summary" class="planning-pro-summary" aria-label="Pilotage planning">
<div class="planning-pro-top">
<div class="planning-pro-kpi"><small>Équipe active</small><strong id="pro-kpi-staff">0</strong><span>collaborateurs</span></div>
<div class="planning-pro-kpi"><small>Heures planifiées</small><strong id="pro-kpi-hours">0 h</strong><span id="pro-kpi-target">objectif 0 h</span></div>
<div class="planning-pro-kpi"><small>À compléter</small><strong id="pro-kpi-missing">0 h</strong><span id="pro-kpi-under">0 collaborateur</span></div>
<div class="planning-pro-kpi"><small>Demandes</small><strong id="pro-kpi-requests">0</strong><span>en attente de décision</span></div>
</div>
<div class="planning-pro-bottom">
<div class="planning-pro-alerts" id="planning-pro-alerts">
<span class="planning-pro-label">À traiter</span>
<span class="planning-pro-chip good">Planning à jour</span>
</div>
<button class="planning-pro-action" type="button" onclick="openPlanningAssistant()">Analyser le planning</button>
</div>
</section>
<div class="dashboard-stats" id="dashboard-stats-panel" style="display:none;">
<div class="stat-box box-req"><label>Contrat</label><span id="stat-expected">0h</span></div>
<div class="stat-box box-acc"><label>Accompli</label><span id="stat-actual">0h</span></div>
<div class="stat-box box-sup" id="sup-alert"><label>H. Sup.</label><span id="stat-sup">0h</span></div>
<div class="stat-box box-h-due"><label>H. Dues</label><span id="stat-h-due">0h</span></div>
<div class="stat-box box-rcr"><label>RCR (Banque)</label><span id="stat-recup">0h</span></div>
<div class="stat-box box-off-due"><label>Off Dus</label><span id="stat-off-due">0j</span></div>
<div class="stat-box box-cp-rest"><label>CP Restants</label><span id="stat-cp-rest">0j</span></div>
<div class="stat-box box-fer"><label>Fériés</label><span id="stat-ferie">0j</span></div>
<div class="stat-box box-vac"><label>Vacances</label><span id="stat-cp">0j</span></div>
<div class="stat-box box-mal"><label>Maladie</label><span id="stat-maladie">0j</span></div>
</div>
<div class="main-container">
<div class="staff-sidebar">
<div style="padding:20px; border-bottom:1px solid var(--border);">
<button class="pay-btn" style="margin:0; padding:12px; font-size:0.8rem; border-color:var(--hr); color:var(--hr);" onclick="openStaffModal()">+ NOUVEAU CONTRAT</button>
</div>
<div id="staff-list-render" style="flex:1; overflow-y:auto; padding:15px; display:flex; flex-direction:column; gap:10px;"></div>
</div>
<div class="month-view" id="month-view-container">
<div id="empty-state" class="empty-msg">
<span style="font-size:3rem; margin-bottom:15px; opacity:0.5;">👤</span>
<h3 style="font-weight:300; letter-spacing:1px; margin:0 0 10px 0;">SÉLECTIONNEZ UN COLLABORATEUR</h3>
<p style="font-size:0.85rem;">Ou basculez en vue Matrice Globale en haut à droite.</p>
</div>
<div id="individual-header-controls" style="display:none; background:transparent; border-bottom:1px solid var(--border); padding:15px 20px; justify-content:space-between; align-items:center;">
<div style="color:var(--text-main); font-weight:300; font-size:1.1rem; text-transform:uppercase; letter-spacing:1px;" id="individual-title"></div>
<button class="btn-nav" id="btn-annual-toggle" style="border-color:var(--cyan); color:var(--cyan);" onclick="toggleAnnualView()">📅 VUE ANNUELLE (CP)</button>
</div>
<div id="table-container-individual" class="table-container" style="display:none;">
<table class="table-detail">
<thead>
<tr>
<th>JOUR / DATE</th>
<th>STATUT RH</th>
<th style="color:var(--gold);">📍 POSTE ASSIGNÉ</th>
<th>MATIN (S1)</th>
<th>SOIR (S2)</th>
<th style="color:var(--warning);">PAUSE (M)</th>
<th style="color:var(--hr);">TOTAL NET</th>
<th>OBSERVATIONS</th>
</tr>
</thead>
<tbody id="timesheet-body"></tbody>
</table>
</div>
<div id="annual-view-container" class="table-container" style="display:none; padding:15px;">
<table class="global-table annual-table">
<thead id="annual-thead"></thead>
<tbody id="annual-tbody"></tbody>
</table>
</div>
<div id="global-view-container" class="table-container" style="display:none;">
<table class="global-table">
<thead id="global-thead"></thead>
<tbody id="global-tbody"></tbody>
</table>
</div>
</div>
</div>
</div>
<div id="logs-interface" class="full-interface rh-punch-report-page">
<header class="header rh-punch-report-header">
<div>
<div class="rh-punch-report-kicker">TEMPS DE TRAVAIL · PREUVES HORODATÉES</div>
<h2>RAPPORT POINTEUSE</h2>
<div class="rh-punch-report-sub">Lecture et contrôle uniquement — les pointages originaux ne sont jamais supprimés depuis cet écran.</div>
</div>
<div class="rh-punch-report-actions">
<button class="btn-nav" onclick="refreshRhStaffFromServer().then(renderLogs)">ACTUALISER</button>
<button class="btn-nav" onclick="printPunchReportV95()">IMPRIMER</button>
<button class="btn-nav" onclick="exportPunchReportCsvV95()">EXPORT CSV</button>
<button class="btn-nav" onclick="backToHub()">RETOUR HUB</button>
</div>
</header>
<div class="rh-punch-report-body">
<section class="rh-punch-report-filters" aria-label="Filtres du rapport pointeuse">
<div class="rh-punch-filter-field">
<label for="punch-report-from">DU</label>
<input type="date" id="punch-report-from" class="input-full" onchange="renderLogs()">
</div>
<div class="rh-punch-filter-field">
<label for="punch-report-to">AU</label>
<input type="date" id="punch-report-to" class="input-full" onchange="renderLogs()">
</div>
<div class="rh-punch-filter-field rh-punch-filter-staff">
<label for="punch-report-staff">COLLABORATEUR</label>
<select id="punch-report-staff" class="input-full" onchange="renderLogs()">
<option value="">Toute l'équipe</option>
</select>
</div>
<div class="rh-punch-filter-field">
<label for="punch-report-type">ACTION</label>
<select id="punch-report-type" class="input-full" onchange="renderLogs()">
<option value="">Toutes</option>
<option value="IN">Entrées</option>
<option value="OUT">Sorties</option>
</select>
</div>
<div class="rh-punch-quick-filters">
<button type="button" class="btn-outline" onclick="setPunchReportPeriodV95('today')">AUJOURD'HUI</button>
<button type="button" class="btn-outline" onclick="setPunchReportPeriodV95('week')">7 JOURS</button>
<button type="button" class="btn-outline" onclick="setPunchReportPeriodV95('month')">CE MOIS</button>
</div>
</section>
<section id="punch-report-summary" class="rh-punch-report-summary" aria-label="Résumé pointeuse"></section>
<section class="rh-punch-live-section">
<div class="rh-punch-section-head">
<div>
<div class="rh-punch-section-title">EN SERVICE MAINTENANT</div>
<div class="rh-punch-section-sub">Déterminé à partir du dernier pointage de chaque collaborateur.</div>
</div>
<span id="punch-live-count" class="rh-punch-live-count">0</span>
</div>
<div id="punch-live-list" class="rh-punch-live-list"></div>
</section>
<section class="rh-punch-report-table-card">
<div class="rh-punch-section-head">
<div>
<div class="rh-punch-section-title">PREUVES DE POINTAGE</div>
<div id="punch-report-period-label" class="rh-punch-section-sub">—</div>
</div>
<div id="punch-report-result-count" class="rh-punch-result-count">0 résultat</div>
</div>
<div class="rh-punch-report-table-wrap">
<table class="data-table rh-punch-report-table">
<thead>
<tr>
<th>PHOTO</th>
<th>COLLABORATEUR</th>
<th>ACTION</th>
<th>DATE</th>
<th>HEURE EXACTE</th>
<th>PREUVE</th>
</tr>
</thead>
<tbody id="logs-body"></tbody>
</table>
</div>
</section>
</div>
</div>
<div id="timesheets-interface" class="full-interface">
<header class="header" style="padding:20px 30px;margin:0;">
<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
<h2 style="color:var(--gold);margin:0;font-weight:300;letter-spacing:1px;text-transform:uppercase;">
                    FEUILLES D'HEURES
</h2>
<input type="month"
                       id="real-timesheet-month"
                       class="input-full"
                       style="width:180px;"
                       onchange="renderRealTimesheets()">
</div>
<div style="display:flex;gap:10px;flex-wrap:wrap;">
<button class="btn-nav" onclick="refreshRhStaffFromServer().then(renderRealTimesheets)">ACTUALISER</button>
<button class="btn-nav" onclick="exportPayrollCsv()">EXPORT PAIE CSV</button>
<button class="btn-nav" style="border-color:#ef4444;color:#fca5a5;" onclick="resetAllRhHoursCountersV99()">REMETTRE LES COMPTEURS À 0</button>
<button class="btn-nav" style="border-color:var(--warning);color:var(--warning);" onclick="lockRealTimesheetMonth()">CLÔTURER LE MOIS</button>
<button class="btn-nav" onclick="backToHub()">RETOUR HUB</button>
</div>
</header>
<div style="padding:20px;display:flex;flex-direction:column;gap:16px;overflow:auto;flex:1;">
<div id="real-timesheet-summary" class="rh-detail-grid"></div>
<div id="rh-hours-reset-banner-v99" style="display:none;border:1px solid rgba(239,68,68,.28);background:rgba(239,68,68,.05);border-radius:10px;padding:10px 12px;color:#fca5a5;font-size:.72rem;line-height:1.45;"></div>
<div class="rh-section">
<div class="rh-section-title">POINTAGE RÉEL → FEUILLE D'HEURES</div>
<div style="color:var(--text-muted);font-size:.72rem;line-height:1.5;margin-bottom:12px;">
                    Chaque ENTRÉE / SORTIE est retranscrite automatiquement. Une entrée sans sortie, une sortie sans entrée ou une durée anormale reste À VÉRIFIER et n'est jamais inventée par iCHEF.
</div>
<div style="overflow:auto;max-height:62vh;">
<table class="data-table">
<thead>
<tr>
<th>COLLABORATEUR</th>
<th>CONTRAT</th>
<th>OBJECTIF AJUSTÉ</th>
<th>PLANIFIÉ</th>
<th>EFFECTUÉ</th>
<th>SOLDE RÉEL</th>
<th>ANOMALIES</th>
<th>STATUT</th>
<th>ACTIONS</th>
</tr>
</thead>
<tbody id="real-timesheet-body"></tbody>
</table>
</div>
</div>
</div>
</div>
<div id="requests-interface" class="full-interface">
<header class="header" style="padding: 20px 30px; margin:0;">
<h2 style="color:var(--purple); margin:0; font-weight:300; letter-spacing:1px; text-transform:uppercase;">DEMANDES D'ABSENCES & CONGÉS</h2>
<button class="btn-nav" onclick="backToHub()">RETOUR HUB</button>
</header>
<div style="background:var(--panel); border:1px solid var(--border); border-radius:12px; padding:0; flex:1; overflow-y:auto; margin: 20px;">
<table class="data-table">
<thead>
<tr>
<th>DATE DE DEMANDE</th>
<th>EMPLOYÉ</th>
<th>TYPE</th>
<th>PÉRIODE</th>
<th>MOTIF / COMMENTAIRE</th>
<th>STATUT</th>
<th style="text-align:center;">ACTIONS</th>
</tr>
</thead>
<tbody id="requests-dir-body"></tbody>
</table>
</div>
</div>
<div id="employee-portal" class="full-interface" style="overflow-y: auto;">
<header class="header" style="position: sticky; top: 0; z-index: 100; padding: 20px 30px; margin:0; background: rgba(5,5,5,0.9); backdrop-filter: var(--blur);">
<div style="display:flex; align-items:center; gap:20px;">
<h2 style="color:var(--purple); font-weight:300; letter-spacing:1px; margin:0; text-transform:uppercase;">ESPACE PERSONNEL : <span id="emp-name-display" style="color:var(--text-main); font-weight:bold;"></span></h2>
<span class="rh-sync-v68">RH ↔ STAFF</span>
</div>
<div style="display:flex; gap:10px;">
<button class="btn-nav" style="border-color:var(--bar); color:var(--bar);" onclick="fullLogout()">ACCUEIL RH</button>
<button class="btn-nav" onclick="fullLogout()">DÉCONNEXION</button>
</div>
</header>
<div style="padding:25px; max-width:1400px; margin:0 auto; width:100%; box-sizing:border-box; display:flex; flex-direction:column; gap:25px;">
<div style="background:var(--panel); border:1px solid var(--border); border-radius:12px; padding:20px; box-shadow:0 10px 30px rgba(0,0,0,0.3);">
<h3 style="color:var(--text-main); font-weight:300; letter-spacing:1px; margin:0; border-bottom:1px solid var(--border); padding-bottom:10px; margin-bottom:15px;">MES COMPTEURS (CE MOIS)</h3>
<div class="dashboard-stats" style="border:none; padding:0; background:transparent; margin:0;">
<div class="stat-box box-req"><label>Contrat / cible</label><span id="emp-stat-expected">0h</span></div>
<div class="stat-box box-acc"><label>Retenu RH</label><span id="emp-stat-actual">0h</span></div>
<div class="stat-box box-acc"><label>Pointé</label><span id="emp-stat-pointed">0h</span></div>
<div class="stat-box box-sup"><label>Heures Sup.</label><span id="emp-stat-sup">0h</span></div>
<div class="stat-box box-h-due"><label>À récupérer / dues</label><span id="emp-stat-h-due">0h</span></div>
<div class="stat-box box-req"><label>Statut RH</label><span id="emp-stat-rh-status">À vérifier</span></div>
<div class="stat-box box-fer"><label>Fériés Posés</label><span id="emp-stat-ferie">0j</span></div>
<div class="stat-box box-vac"><label>CP Posés</label><span id="emp-stat-cp">0j</span></div>
<div class="stat-box box-cp-rest"><label>CP Restants</label><span id="emp-stat-cp-rest">0j</span></div>
</div>
</div>
<div class="rh-six-card">
<div class="rh-six-head">
<h3>MES HEURES · 6 DERNIERS MOIS</h3>
<span class="rh-sync-v68">Synchronisé RH</span>
</div>
<div class="rh-six-table-wrap">
<table class="rh-six-table">
<thead>
<tr>
<th>Mois</th>
<th>Cible</th>
<th>Planning</th>
<th>Pointé</th>
<th>Retenu RH</th>
<th>Heures sup.</th>
<th>Dues / récup.</th>
<th>Statut</th>
</tr>
</thead>
<tbody id="emp-six-month-body">
<tr><td colspan="8">Synchronisation RH…</td></tr>
</tbody>
</table>
</div>
</div>
<div style="display:flex; gap:25px; align-items:flex-start; flex-wrap:wrap;">
<div style="flex:1.5; min-width:400px; background:var(--panel); border:1px solid var(--border); border-radius:12px; display:flex; flex-direction:column; box-shadow:0 10px 30px rgba(0,0,0,0.3); overflow:hidden;">
<div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:16px 20px; border-bottom:1px solid var(--border); background:rgba(0,0,0,0.5); flex-wrap:wrap;">
<h3 style="color:var(--text-main); font-weight:300; letter-spacing:1px; margin:0;">📅 MON PLANNING</h3>
<input type="month" id="emp-month-selector"
                               style="background:#090909; border:1px solid var(--border-strong); color:var(--gold); padding:8px 10px; border-radius:7px; font-weight:800;"
                               onchange="renderEmployeePortal()">
</div>
<div style="max-height:500px; overflow-y:auto;">
<table class="table-detail">
<thead>
<tr>
<th>DATE</th>
<th>STATUT</th>
<th>HORAIRES</th>
<th>TOTAL</th>
</tr>
</thead>
<tbody id="emp-planning-body"></tbody>
</table>
</div>
</div>
<div style="flex:1; min-width:350px; display:flex; flex-direction:column; gap:25px;">
<div style="background:var(--panel); border:1px solid var(--border); border-radius:12px; padding:25px; box-shadow:0 10px 30px rgba(0,0,0,0.3);">
<h3 style="color:var(--text-main); font-weight:300; letter-spacing:1px; margin:0; border-bottom:1px solid var(--border); padding-bottom:15px; margin-bottom:20px;">NOUVELLE DEMANDE</h3>
<div class="input-group">
<label>Type de demande</label>
<select id="emp-req-type" class="input-full" style="color:var(--purple);">
<option value="conge">Congés payés / Vacances</option>
<option value="recup">Récupération / Repos compensateur</option>
<option value="maladie">Maladie</option>
<option value="accident_travail">Accident du travail</option>
<option value="maternite">Congé maternité</option>
<option value="paternite">Congé paternité / accueil enfant</option>
<option value="parental">Congé parental</option>
<option value="enfant_malade">Enfant malade / proche aidé</option>
<option value="evenement_familial">Événement familial</option>
<option value="deces">Décès / deuil</option>
<option value="formation">Formation</option>
<option value="sans_solde">Congé sans solde</option>
<option value="absence_autorisee">Absence autorisée</option>
</select>
</div>
<div style="display:flex; gap:15px;">
<div class="input-group" style="flex:1;">
<label>Date début</label>
<input type="date" id="emp-req-start" class="input-full">
</div>
<div class="input-group" style="flex:1;">
<label>Date fin (incluse)</label>
<input type="date" id="emp-req-end" class="input-full">
</div>
</div>
<div class="input-group">
<label>Commentaire / Motif <span style="color:var(--alert);">*Obligatoire</span></label>
<textarea id="emp-req-comment" class="input-full" style="height:80px; resize:none;" placeholder="Précisez obligatoirement le motif..."></textarea>
</div>
<button class="pay-btn" style="border-color:var(--purple); color:var(--purple); background:rgba(168, 85, 247, 0.05); margin:0;" onclick="submitEmployeeRequest()">ENVOYER À LA DIRECTION</button>
</div>
<div style="background:var(--panel); border:1px solid var(--border); border-radius:12px; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.3);">
<h3 style="color:var(--text-main); font-weight:300; letter-spacing:1px; margin:0; padding:20px; border-bottom:1px solid var(--border); background:rgba(0,0,0,0.5);">MES DEMANDES</h3>
<div style="max-height:250px; overflow-y:auto;">
<table class="data-table" style="border:none;">
<thead style="background:transparent;">
<tr>
<th>SOUMIS LE</th>
<th>TYPE / DATES</th>
<th>STATUT</th>
<th>PREUVE</th>
</tr>
</thead>
<tbody id="emp-requests-body"></tbody>
</table>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="modal" id="rh-request-proof-modal">
<div class="modal-content" style="width:min(720px,95vw);">
<div class="modal-header">
<h3>PREUVE DE DEMANDE RH</h3>
<button class="btn-outline" style="border:none;" onclick="closeRhRequestProof()">FERMER</button>
</div>
<div id="rh-request-proof-body">
<div style="color:var(--text-muted);">Aucune demande sélectionnée.</div>
</div>
</div>
</div>
<div class="modal" id="staff-modal">
<div class="modal-content">
<div class="header" style="padding-bottom:15px; margin-bottom:20px;">
<h3 style="margin:0; font-size:1.4rem;">Fiche Employé</h3>
<button class="btn-outline" style="border:none;" onclick="closeModals()">FERMER</button>
</div>
<div class="staff-pro-form">
<input type="hidden" id="staff-edit-original-id">
<input type="hidden" id="staff-edit-original-pin">
<input type="hidden" id="staff-leave-days" value="25">

<div class="staff-pro-legalbar">
  <div>
    <span id="staff-legal-country-badge" class="staff-pro-country">PAYS…</span>
    <strong id="staff-legal-framework">Référentiel RH en cours de détection</strong>
    <small id="staff-legal-reference">Référentiel vérifié · 29/09/2026</small>
  </div>
  <span id="staff-legal-status-pill" class="staff-pro-status checking">CONTRÔLE…</span>
</div>

<section class="staff-pro-section">
  <div class="staff-pro-section-head">
    <div><span>01</span><strong>IDENTITÉ & CONTRAT</strong></div>
    <small>Informations nécessaires au planning, à la paie et aux contrôles légaux.</small>
  </div>

  <div class="grid-2">
    <div class="input-group">
      <label>Prénom / Nom</label>
      <input type="text" id="staff-name" class="input-full" placeholder="Ex: Jean Dupont">
    </div>
    <div class="input-group">
      <label>Poste / Fonction</label>
      <input type="text" id="staff-title" class="input-full" placeholder="Ex: Chef de partie">
    </div>
  </div>

  <div class="grid-2 staff-contact-v241">
    <div class="input-group">
      <label>Email · récupération PIN</label>
      <input
        type="email"
        id="staff-email"
        class="input-full"
        maxlength="180"
        autocomplete="email"
        placeholder="prenom.nom@exemple.com">
      <small class="staff-pro-help">
        Utilisé uniquement pour les communications Staff prévues, notamment le lien « PIN oublié ».
      </small>
    </div>

    <div class="input-group">
      <label>WhatsApp · sécurité appareil</label>
      <input
        type="tel"
        id="staff-whatsapp-phone"
        class="input-full"
        maxlength="24"
        autocomplete="tel"
        placeholder="+33612345678 / +41791234567">
      <small class="staff-pro-help">
        Format international obligatoire. Utilisé pour vérifier un nouvel appareil ou un appareil révoqué.
      </small>
    </div>
  </div>

  <div class="rh-v280-from-staff">
  <button type="button" class="btn-outline" onclick="openRhStaffInvitesV280()">✉ INVITER SUR ICHEF STAFF</button>
  <small>Enregistrez la fiche RH avant d’envoyer une nouvelle invitation. L’e-mail est envoyé uniquement à l’adresse enregistrée sur le serveur.</small>
</div>

<div class="staff-contact-status-v241">
    <strong>Connexion iCHEF Staff</strong>
    <span>Email = récupération du PIN · WhatsApp = vérification d’identité de l’appareil.</span>
  </div>

  <div class="grid-2">
    <div class="input-group">
      <label>Département / Droits</label>
      <select id="staff-role" class="input-full">
        <option value="cuisine">Cuisine / Production</option>
        <option value="salle">Salle / Caisse</option>
        <option value="bar">Bar / Comptoir</option>
        <option value="admin">Direction / Manager</option>
      </select>
    </div>
    <div class="input-group">
      <label>Type de contrat</label>
      <select id="staff-contract-type" class="input-full">
        <option value="">À renseigner</option>
        <option value="CDI">CDI</option>
        <option value="CDD">CDD</option>
        <option value="SAISONNIER">Saisonnier</option>
        <option value="APPRENTISSAGE">Apprentissage</option>
        <option value="EXTRA">Extra / auxiliaire</option>
        <option value="AUTRE">Autre</option>
      </select>
    </div>
  </div>

  <div class="grid-2">
    <div class="input-group">
      <label>Date d’entrée</label>
      <input type="date" id="staff-start-date" class="input-full">
    </div>
    <div class="input-group">
      <label>Date de fin <span class="staff-pro-optional">si applicable</span></label>
      <input type="date" id="staff-end-date" class="input-full">
    </div>
  </div>

  <div class="grid-2">
    <div class="input-group">
      <label>Date de naissance <span class="staff-pro-optional">utile pour protections légales / apprentis</span></label>
      <input type="date" id="staff-birth-date" class="input-full">
    </div>
    <div class="input-group">
      <label>Heures contractuelles / semaine</label>
      <div class="staff-pro-inline-input">
        <input type="number" id="staff-contract" class="input-full" min="1" max="80" step="0.5" value="39" placeholder="Ex: 35 ou 39">
        <span>h/sem.</span>
      </div>
    </div>
  </div>

  <div class="input-group">
    <label>Code PIN · accès collaborateur</label>
    <div class="rh-v203-pin-row">
      <input type="password" id="staff-pin" class="input-full" placeholder="Code provisoire automatique" autocomplete="new-password" inputmode="numeric" pattern="[0-9]*" minlength="4" maxlength="12" readonly aria-label="Code d'accès individuel, généré de manière sécurisée">
      <button type="button" id="rh-v286-generate-pin" class="btn-outline" onclick="generateStaffPinV286()">NOUVEAU CODE</button>
      <button type="button" id="rh-v203-test-pin" class="btn-outline" onclick="testStaffPinV203()">TESTER LE PIN</button>
      <button type="button" id="rh-v222-activate-pin" class="btn-outline" onclick="activateStaffPinV222()">ACTIVER LE PIN</button>
    </div>
    <div id="rh-v203-pin-status" class="rh-v203-pin-status neutral">PIN non testé</div>
    <small class="staff-pro-help">Un code provisoire unique est créé automatiquement pour chaque nouvel employé. Il peut être régénéré avant activation. Le collaborateur définit ensuite son code personnel dans iCHEF Staff. Un code déjà activé n'est jamais modifié lors d'une édition RH.</small>
  </div>
</section>

<section class="staff-pro-section">
  <div class="staff-pro-section-head">
    <div><span>02</span><strong>DROITS & SOLDES</strong></div>
    <small>Vacances, jours fériés, repos et récupération sont volontairement séparés.</small>
  </div>

  <div class="staff-rights-grid">
    <article class="staff-right-card vacation">
      <div class="staff-right-kicker">VACANCES / CONGÉS PAYÉS</div>
      <strong id="staff-right-leave-title">5 semaines / an</strong>
      <p id="staff-right-leave-detail">Calcul selon le pays et la convention.</p>
      <div class="staff-right-metrics">
        <span><small>Utilisés année</small><b id="staff-right-leave-used">—</b></span>
        <span><small>Solde indicatif</small><b id="staff-right-leave-remaining">—</b></span>
      </div>
      <div class="input-group staff-right-input">
        <label>Report antérieur</label>
        <div class="staff-pro-inline-input compact">
          <input type="number" id="staff-leave-carryover" class="input-full" min="0" max="90" step="0.5" value="0">
          <span>j</span>
        </div>
      </div>
    </article>

    <article class="staff-right-card holiday">
      <div class="staff-right-kicker">JOURS FÉRIÉS</div>
      <strong id="staff-right-holiday-title">Selon référentiel</strong>
      <p id="staff-right-holiday-detail">Séparés des vacances et des jours OFF.</p>
      <div class="staff-right-metrics">
        <span><small>Enregistrés année</small><b id="staff-right-holiday-used">—</b></span>
        <span><small>Règle</small><b id="staff-right-holiday-rule">—</b></span>
      </div>
    </article>

    <article class="staff-right-card rest">
      <div class="staff-right-kicker">REPOS / OFF</div>
      <strong id="staff-right-off-title">Repos hebdomadaire</strong>
      <p id="staff-right-off-detail">Un OFF n’est ni une vacance ni un jour férié.</p>
      <div class="staff-right-metrics">
        <span><small>Repos quotidien mini</small><b id="staff-right-rest-min">11 h</b></span>
        <span><small>Jours consécutifs</small><b id="staff-right-max-days">6 max.</b></span>
      </div>
    </article>

    <article class="staff-right-card recovery">
      <div class="staff-right-kicker">RÉCUPÉRATION</div>
      <strong>Banque d’heures</strong>
      <p>Compteur distinct, alimenté et utilisé selon les règles de l’établissement.</p>
      <div class="input-group staff-right-input">
        <label>Disponible</label>
        <div class="staff-pro-inline-input compact">
          <input type="number" id="staff-recovery-balance" class="input-full" min="0" max="1000" step="0.25" value="0">
          <span>h</span>
        </div>
      </div>
    </article>
  </div>

  <div class="staff-pro-rights-note">
    <span>ⓘ</span>
    <div id="staff-rights-legal-note">Les droits affichés sont adaptés automatiquement au référentiel du client.</div>
  </div>
</section>

<section class="staff-pro-section">
  <div class="staff-pro-section-head">
    <div><span>03</span><strong>RÉMUNÉRATION</strong></div>
    <small>Saisie simple, calculs automatiques et 13e salaire clairement identifié.</small>
  </div>

  <div class="staff-pay-card">
    <div class="staff-pay-head">
      <div>
        <div class="staff-pay-kicker">Rémunération contractuelle</div>
        <div class="staff-pay-title">Salaire brut & taux horaire</div>
        <div class="staff-pay-sub">Vous saisissez le salaire brut mensuel. iCHEF calcule le taux horaire de référence.</div>
      </div>
      <button type="button" class="staff-salary-info-btn" id="staff-salary-info-btn" aria-label="Comprendre les calculs de rémunération" aria-expanded="false" onclick="toggleStaffSalaryInfo(event)">i</button>
    </div>

    <div class="grid-2 staff-pay-grid">
      <div class="input-group staff-pay-field">
        <label><span>Salaire brut mensuel · hors 13e</span><span class="staff-pay-badge manual">À saisir</span></label>
        <div class="staff-pay-input-wrap">
          <input type="number" id="staff-gross-salary" class="input-full" min="0" max="1000000" step="0.01" value="0" placeholder="Ex: 5000">
          <span class="staff-pay-unit" id="staff-gross-currency-label">CHF</span>
        </div>
        <small class="staff-pay-help">Salaire brut de base exclusivement : le 13e est calculé séparément.</small>
      </div>
      <div class="input-group staff-pay-field">
        <label><span>Taux horaire brut</span><span class="staff-pay-badge auto">Calculé</span></label>
        <div class="staff-pay-input-wrap">
          <input type="number" id="staff-hourly-cost" class="input-full" min="0" max="5000" step="0.01" value="0" readonly aria-readonly="true" style="cursor:default;opacity:.9;" title="Calcul automatique à partir du salaire brut et des heures contractuelles">
          <span class="staff-pay-unit"><span id="staff-hourly-currency-label">CHF</span>/h</span>
        </div>
        <small class="staff-pay-help">Salaire mensuel ÷ moyenne mensuelle des heures contractuelles. Hors charges employeur.</small>
      </div>
    </div>

    <fieldset id="staff-13th-mode-block" class="staff-13th-mode-block">
      <legend>13e salaire · mode de versement</legend>
      <p class="staff-13th-lead">Choisissez comment verser le 13e salaire, indépendamment du salaire brut de base.</p>
      <div class="staff-13th-choices" role="radiogroup" aria-label="Mode de versement du 13e salaire">
        <label class="staff-13th-option">
          <input type="radio" name="staff-13th-mode" value="annual" checked>
          <span><b>ANNUEL</b><small>Un versement annuel, hors salaire brut mensuel.</small></span>
        </label>
        <label class="staff-13th-option">
          <input type="radio" name="staff-13th-mode" value="monthly">
          <span><b>MENSUEL</b><small>1/12 du 13e salaire ajouté séparément chaque mois.</small></span>
        </label>
      </div>
      <output id="staff-13th-estimate" class="staff-13th-estimate" aria-live="polite">Saisissez un salaire pour afficher le calcul.</output>
      <p class="staff-13th-legal">Le droit au 13e salaire dépend du contrat et des règles applicables. En France, il faut aussi définir sa source dans le profil de paie. Les absences, les entrées/sorties et les sommes déjà payées nécessitent un calcul de paie validé.</p>
    </fieldset>
    <div class="staff-pro-thirteenth">
      <div>
        <small>13e SALAIRE / 13e MOIS</small>
        <strong id="staff-right-13th-title">Détection…</strong>
        <span id="staff-right-13th-detail">La règle dépend du pays et du référentiel applicable.</span>
      </div>
      <span id="staff-right-13th-badge" class="staff-pay-badge auto">AUTO</span>
    </div>

    <div class="staff-pay-month">
      <div class="staff-pay-month-head">
        <div><span>Activité du mois affiché</span><strong id="staff-pay-month-label">Mois en cours</strong></div>
        <span class="staff-pay-badge auto">Pointage</span>
      </div>
      <div class="grid-2 staff-pay-grid">
        <div class="input-group staff-pay-field">
          <label><span>Heures pointées</span><span class="staff-pay-badge auto">Automatique</span></label>
          <div class="staff-pay-input-wrap">
            <input type="number" id="staff-actual-hours-month" class="input-full" min="0" step="0.01" value="0" readonly aria-readonly="true" style="cursor:default;opacity:.9;">
            <span class="staff-pay-unit">h</span>
          </div>
          <small class="staff-pay-help">Heures réellement enregistrées ou corrigées pour ce mois.</small>
        </div>
        <div class="input-group staff-pay-field">
          <label><span>Valorisation brute des heures</span><span class="staff-pay-badge auto">Indicateur RH</span></label>
          <div class="staff-pay-input-wrap">
            <input type="number" id="staff-actual-cost-month" class="input-full" min="0" max="10000000" step="0.01" value="0" readonly aria-readonly="true" style="cursor:default;opacity:.9;">
            <span class="staff-pay-unit" id="staff-actual-cost-currency-label">CHF</span>
          </div>
          <small class="staff-pay-help">Indicateur de pilotage. Ce n’est pas le bulletin de paie final.</small>
        </div>
      </div>
      <div id="staff-hourly-auto-help" class="staff-pay-summary">Renseignez le salaire brut et les heures du contrat : iCHEF calcule le taux automatiquement.</div>
    </div>

    <div id="staff-salary-info" class="staff-salary-info-panel" role="note" aria-live="polite" style="display:none;">
      <strong>Comment lire cette partie ?</strong>
      <ul class="staff-salary-info-list">
        <li><b>Salaire brut mensuel</b> : valeur contractuelle de référence.</li>
        <li><b>Taux horaire brut</b> : salaire brut ÷ moyenne mensuelle des heures contractuelles.</li>
        <li><b>Heures pointées</b> : heures réellement enregistrées pour le mois affiché.</li>
        <li><b>Valorisation brute</b> : indicateur RH, pas un bulletin de paie.</li>
        <li>Les <b>OFF, vacances et jours fériés</b> sont des notions différentes et ne servent pas à diviser arbitrairement le salaire mensuel.</li>
      </ul>
      <div id="staff-salary-info-dynamic" class="staff-salary-info-current">iCHEF affichera ici le calcul correspondant à cette fiche.</div>
    </div>
  </div>
</section>

<section class="staff-pro-section">
  <div class="staff-pro-section-head">
    <div><span>04</span><strong>COMPÉTENCES & DISPONIBILITÉS</strong></div>
    <small>Données utilisées par l’assistant de planning pour proposer les bonnes personnes au bon moment.</small>
  </div>

  <div class="input-group">
    <label>Niveau / autonomie</label>
    <select id="staff-skill-level" class="input-full">
      <option value="debutant">Débutant</option>
      <option value="autonome" selected>Autonome</option>
      <option value="referent">Référent</option>
      <option value="manager">Manager</option>
    </select>
  </div>
  <div class="input-group">
    <label>Compétences <span class="staff-pro-optional">séparées par des virgules</span></label>
    <input type="text" id="staff-skills" class="input-full" placeholder="Ex: caisse, bar, chef de rang, ouverture, fermeture">
  </div>
  <div class="input-group">
    <label>Disponibilités / contraintes permanentes</label>
    <textarea id="staff-availability" class="input-full" style="height:68px;resize:vertical;" placeholder="Ex: indisponible mardi soir, disponible uniquement le midi le mercredi…"></textarea>
  </div>
</section>

<section class="staff-pro-section legal-guard">
  <div class="staff-pro-section-head">
    <div><span>05</span><strong>GARDE-FOUS RH</strong></div>
    <small>Une règle interne peut être plus protectrice, jamais moins protectrice que le minimum légal configuré.</small>
  </div>

  <div class="grid-2">
    <div class="input-group">
      <label>Repos minimum interne</label>
      <div class="staff-pro-inline-input">
        <input type="number" id="staff-min-rest" class="input-full" min="0" max="48" step="0.5" value="11">
        <span>h</span>
      </div>
      <small class="staff-pro-help">Le moteur légal peut imposer davantage selon l’âge ou la situation du collaborateur.</small>
    </div>
    <div class="input-group">
      <label>Jours consécutifs max · règle interne</label>
      <div class="staff-pro-inline-input">
        <input type="number" id="staff-max-consecutive" class="input-full" min="1" max="31" step="1" value="6">
        <span>j</span>
      </div>
      <small class="staff-pro-help">iCHEF applique aussi les limites légales/conventionnelles avant publication.</small>
    </div>
  </div>

  <div id="staff-legal-checklist" class="staff-pro-checklist">
    <div class="staff-pro-check"><i></i><span>Référentiel pays / convention</span><b>À vérifier</b></div>
    <div class="staff-pro-check"><i></i><span>Données contrat indispensables</span><b>À vérifier</b></div>
    <div class="staff-pro-check"><i></i><span>Droits vacances / fériés séparés</span><b>À vérifier</b></div>
    <div class="staff-pro-check"><i></i><span>Repos interne ≥ minimum légal</span><b>À vérifier</b></div>
  </div>

  <div class="staff-pro-legal-disclaimer">
    <strong>Important</strong>
    <span>Le contrôle iCHEF est une assistance opérationnelle fondée sur le référentiel configuré. Il ne remplace pas la qualification juridique d’un accord d’entreprise, d’une clause contractuelle, d’une dérogation ou d’une situation individuelle non renseignée.</span>
  </div>
</section>

<div class="toggle-row staff-pro-active">
  <div>
    <strong style="color:#fff;font-size:.9rem;">Collaborateur actif</strong>
    <div style="font-size:.75rem;color:var(--text-muted);">Décochez lorsque le collaborateur ne doit plus être planifié. L’historique RH reste conservé.</div>
  </div>
  <label class="switch"><input type="checkbox" id="staff-active" checked><span class="slider"></span></label>
</div>
</div>
<div style="display:flex; justify-content:space-between; margin-top:20px; padding-top:15px; border-top:1px solid var(--border);">
<button class="btn-outline" style="border-color: var(--danger); color: var(--danger);" onclick="deleteStaff()">Supprimer</button>
<div style="display:flex; gap:10px;">
<button class="btn-outline" onclick="closeModals()">Annuler</button>
<button class="btn-save-green" onclick="saveStaff()">ENREGISTRER</button>
</div>
</div>
</div>
</div>
<div class="modal" id="ia-predictions-modal">
<div class="modal-content" style="max-width: 1380px; width: 97%; max-height:94vh; overflow-y:auto;">
<div class="header" style="padding-bottom:15px; margin-bottom:20px;">
<div>
<h3 style="color:var(--gold);margin:0;text-transform:uppercase;letter-spacing:1px;">
                        ASSISTANCE PLANNING INTELLIGENTE
</h3>
<div id="assistant-month-title" style="color:var(--text-muted);font-size:0.8rem;margin-top:6px;"></div>
</div>
<button class="btn-outline" style="border:none;" onclick="closeModals()">FERMER</button>
</div>
<div style="background:rgba(212,175,55,.04);border:1px solid var(--gold);border-radius:12px;padding:16px;margin-bottom:18px;">
<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
<div>
<div style="color:var(--gold);font-weight:900;letter-spacing:1px;">PLANIFICATION AUTOMATIQUE iCHEF</div>
<div style="color:var(--text-muted);font-size:.73rem;margin-top:5px;line-height:1.5;">
                            Contrats + compétences + disponibilités + congés + récupération + repos + affluence + réservations + Anti-Rush + coûts + équité des services.
</div>
</div>
<div style="display:flex;gap:8px;flex-wrap:wrap;">
<button id="assistant-analyse-btn" class="btn-outline" onclick="generateIAPrediction()">1. ANALYSER</button>
<button id="assistant-off-btn" class="btn-outline" style="border-color:#c49a52;color:#e6c47a;" onclick="generateAssistantDayOffSuggestions()">IA · PROPOSER JOURS OFF</button>
<button id="assistant-generate-btn" class="btn-save-green" onclick="generateAutomaticPlanning()">2. GÉNÉRER LE PLANNING</button>
<button id="assistant-apply-btn" class="btn-outline" style="border-color:var(--success);color:var(--success);" onclick="applyAutomaticPlanning()" disabled>3. APPLIQUER LE PLANNING</button>
</div>
</div>
<div style="color:var(--text-muted);font-size:.68rem;line-height:1.45;margin-top:10px;">
                    Le planning officiel n'est jamais modifié pendant l'analyse. Seul le bouton APPLIQUER valide la proposition dans la matrice.
</div>
</div>
<div style="display:grid;grid-template-columns:1.08fr 1fr;gap:18px;">
<div style="display:flex;flex-direction:column;gap:18px;">
<div style="background:rgba(0,0,0,0.45);border:1px solid var(--border);border-radius:12px;padding:18px;">
<div style="color:var(--text-main);font-weight:900;letter-spacing:1px;">ÉQUILIBRE DES CONTRATS</div>
<div style="color:var(--text-muted);font-size:0.75rem;margin-top:5px;">
                            Objectif calculé à partir du contrat et ajusté selon les indisponibilités / absences enregistrées.
</div>
<div id="assistant-global-summary" style="display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:10px;margin-top:16px;"></div>
</div>
<div class="rh-section v160-params-section">
<div class="rh-section-title">PARAMÈTRES DE PLANIFICATION</div>
<div class="v160-hero">
<div class="v160-hero-icon">⚙</div>
<div class="v160-hero-copy">
<strong>ÉQUILIBRE &amp; PARAMÈTRES DE PLANIFICATION</strong>
<span>Configurez ici tous les critères utilisés par iCHEF pour générer un planning équilibré et réaliste.</span>
</div>
<button class="v160-recommended" type="button"
            onclick="if(typeof refreshRhServiceStrategyAdvice==='function'){refreshRhServiceStrategyAdvice();} if(typeof showToast==='function'){showToast('Recommandations iCHEF actualisées');}">
      VALEURS RECOMMANDÉES
</button>
</div>
<div class="v160-grid">
<!-- 1. ACTIVITÉ, QUALITÉ & BUDGET -->
<section class="v160-card v160-card-activity v170-activity-card">
<div class="v160-card-head">
<span class="v160-number">1</span>
<div>
<strong>ACTIVITÉ, QUALITÉ &amp; BUDGET</strong>
<small>La caisse alimente iCHEF avec l’activité réelle avant toute optimisation RH.</small>
</div>
</div>
<div class="v170-cash-head">
<div>
<strong>ACTIVITÉ CAISSE iCHEF</strong>
<small id="rh-cash-period-v170">Mois sélectionné</small>
</div>
<span id="rh-cash-status-v170" class="v170-cash-status" data-state="waiting">
          CAISSE EN ATTENTE
</span>
</div>
<div class="v170-cash-metrics">
<div class="v170-metric">
<span>CA encaissé</span>
<strong id="rh-cash-ca-v170">—</strong>
</div>
<div class="v170-metric">
<span>Prévision iCHEF</span>
<strong id="rh-cash-forecast-v170">—</strong>
</div>
<div class="v170-metric">
<span>Tickets</span>
<strong id="rh-cash-tickets-v170">—</strong>
</div>
<div class="v170-metric">
<span>Couverts</span>
<strong id="rh-cash-covers-v170">—</strong>
</div>
<div class="v170-metric">
<span>Ticket moyen</span>
<strong id="rh-cash-average-v170">—</strong>
</div>
<div class="v170-metric">
<span>Pic horaire</span>
<strong id="rh-cash-peak-v170">—</strong>
</div>
</div>
<div class="v160-fields v170-economic-fields">
<div class="input-group">
<label>Budget main-d'œuvre cible (% CA)</label>
<input id="rh-setting-labor-budget" class="input-full" type="number" min="0" max="100" step="0.5" value="25">
</div>
<div class="input-group">
<label>Niveau de service souhaité</label>
<select id="rh-setting-service-level" class="input-full">
<option value="standard">Standard</option>
<option value="reinforced">Renforcé</option>
<option value="premium">Premium</option>
<option value="excellence">Excellence</option>
</select>
</div>
<div class="input-group">
<label>Priorité de planification</label>
<select id="rh-setting-planning-priority" class="input-full">
<option value="balanced">Équilibre qualité / coût</option>
<option value="quality">Qualité prioritaire</option>
<option value="coverage">Couverture maximale</option>
<option value="cost">Coût RH maîtrisé</option>
</select>
</div>
<div class="input-group">
<label>Devise</label>
<select id="rh-setting-currency" class="input-full">
<option value="CHF">CHF</option>
<option value="EUR">€</option>
</select>
</div>
</div>
<div class="v170-budget-line">
<div>
<span>Budget RH cible calculé</span>
<small>Prévision CA × pourcentage main-d’œuvre</small>
</div>
<strong id="rh-cash-budget-v170">—</strong>
</div>
<label class="v171-forecast-switch">
<span>
<strong>Utiliser les prévisions iCHEF</strong>
<small>Historique caisse, saisonnalité et activité réelle pour anticiper les besoins.</small>
</span>
<input id="rh-setting-use-cash-forecast" type="checkbox" checked>
</label>
<div class="v160-note">
        iCHEF ne choisit jamais simplement la personne la moins chère : compétences, niveau de responsabilité, qualité de service, charge individuelle, contrats et règles légales restent prioritaires.
</div>
</section>
<!-- 2. COUVERTURE -->
<section class="v160-card v160-card-team v169-team-card">
<div class="v160-card-head">
<span class="v160-number">2</span>
<div>
<strong>PROFIL &amp; BRIGADE DE L’ÉTABLISSEMENT</strong>
<small>Du kiosque au palace : iCHEF charge la brigade adaptée à votre activité.</small>
</div>
</div>
<div class="v160-fields">
<div class="v171-profile-picker">
<div class="v171-profile-picker-head">
<div>
<strong>TYPE D’ÉTABLISSEMENT</strong>
<small>Sélectionnez le profil le plus proche. La brigade reste entièrement personnalisable.</small>
</div>
<button id="v169-apply-profile" type="button" class="v169-apply-profile">
              APPLIQUER LA BRIGADE
</button>
</div>
<div id="v171-profile-strip" class="v171-profile-strip"></div>
<select id="rh-setting-establishment-profile"
                  class="v171-hidden-select"
                  aria-label="Catégorie d’établissement"
                  aria-hidden="true"
                  tabindex="-1"
                  hidden>
<option value="kiosk">Kiosque / petite vente</option>
<option value="snack">Snack / petite restauration</option>
<option value="cafe_bar">Café / bar</option>
<option value="small_restaurant">Petit restaurant</option>
<option value="restaurant">Restaurant classique</option>
<option value="high_capacity_restaurant">Restaurant haute capacité</option>
<option value="large_brasserie">Grande brasserie</option>
<option value="gastronomic">Restaurant gastronomique</option>
<option value="hotel_no_restaurant">Hôtel sans restaurant</option>
<option value="hotel_restaurant">Hôtel avec restaurant</option>
<option value="hotel_4_5">Hôtel 4★ / 5★</option>
<option value="palace">Palace / très grande brigade</option>
<option value="custom">Personnalisé</option>
</select>
</div>
<div class="v169-profile-actions v171-profile-summary-row">
<div id="v169-profile-summary" class="v169-profile-summary">
            Sélectionnez la catégorie correspondant à l’établissement.
</div>
</div>
<div class="v171-brigade-title-row">
<strong id="v171-brigade-title">BRIGADE SUGGÉRÉE</strong>
<span>Activez les métiers présents et indiquez l’effectif de référence.</span>
</div>
<div id="v169-brigade-container" class="v169-brigade-container"></div>
<details class="v169-ratios">
<summary>RATIOS PAR DÉFAUT · SECOURS</summary>
<div class="v179-ratio-default-note">
            Chaque métier actif possède maintenant son propre ratio directement dans sa brigade.
            Ces valeurs restent uniquement comme secours. Apprenti et Extra n’ont volontairement aucun ratio.
</div>
<div class="v169-ratio-grid">
<div class="input-group">
<label>1 serveur / X couverts</label>
<input id="rh-setting-server-ratio" class="input-full" type="number" min="1" max="200" step="1" value="25">
</div>
<div class="input-group">
<label>1 cuisine / X couverts</label>
<input id="rh-setting-kitchen-ratio" class="input-full" type="number" min="1" max="300" step="1" value="35">
</div>
<div class="input-group">
<label>1 bar / X couverts</label>
<input id="rh-setting-bar-ratio" class="input-full" type="number" min="1" max="300" step="1" value="50">
</div>
<div class="input-group">
<label>Minimum cuisine qualifiée</label>
<input id="rh-setting-kitchen-min" class="input-full" type="number" min="1" max="20" step="1" value="1">
</div>
</div>
</details>
</div>
<div class="v160-note">
        La catégorie charge une brigade recommandée. Chaque métier reste activable ou désactivable par la Direction. iCHEF utilise ensuite les métiers actifs, les compétences et les contrats pour contrôler la couverture.
</div>
</section>
<!-- 3. HORAIRES -->
<section class="v160-card v160-card-service">
<div class="v160-card-head">
<span class="v160-number">3</span>
<div>
<strong>HORAIRES &amp; SERVICES</strong>
<small>Plages horaires et organisation des services.</small>
</div>
</div>
<div class="v160-fields">
<div class="v166-work-row">
<label>Travail · midi</label>
<input id="rh-setting-lunch-work-start" class="input-full" type="time" value="10:00" aria-label="Début du travail midi">
<span>→</span>
<input id="rh-setting-lunch-work-end" class="input-full" type="time" value="14:45" aria-label="Fin du travail midi">
</div>
<div class="v160-time-row">
<label>Service · midi</label>
<input id="rh-setting-lunch-start" class="input-full" type="time" value="10:00" aria-label="Début du service midi">
<span>→</span>
<input id="rh-setting-lunch-end" class="input-full" type="time" value="14:45" aria-label="Fin du service midi">
</div>
<div class="v166-work-row">
<label>Travail · soir</label>
<input id="rh-setting-dinner-work-start" class="input-full" type="time" value="18:00" aria-label="Début du travail soir">
<span>→</span>
<input id="rh-setting-dinner-work-end" class="input-full" type="time" value="22:45" aria-label="Fin du travail soir">
</div>
<div class="v160-time-row">
<label>Service · soir</label>
<input id="rh-setting-dinner-start" class="input-full" type="time" value="18:00" aria-label="Début du service soir">
<span>→</span>
<input id="rh-setting-dinner-end" class="input-full" type="time" value="22:45" aria-label="Fin du service soir">
</div>
<div class="v168-service-days">
<div class="v168-service-days-title">SERVICES OUVERTS PAR JOUR</div>
<div class="v168-service-week-grid">
<div class="v168-week-label"></div>
<div class="v168-day-head">LUN</div>
<div class="v168-day-head">MAR</div>
<div class="v168-day-head">MER</div>
<div class="v168-day-head">JEU</div>
<div class="v168-day-head">VEN</div>
<div class="v168-day-head">SAM</div>
<div class="v168-day-head">DIM</div>
<div class="v168-week-label">MIDI</div>
<label><input type="checkbox" data-v168-service-day="1" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="2" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="3" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="4" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="5" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="6" data-v168-service="lunch" checked></label>
<label><input type="checkbox" data-v168-service-day="0" data-v168-service="lunch" checked></label>
<div class="v168-week-label">SOIR</div>
<label><input type="checkbox" data-v168-service-day="1" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="2" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="3" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="4" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="5" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="6" data-v168-service="dinner" checked></label>
<label><input type="checkbox" data-v168-service-day="0" data-v168-service="dinner" checked></label>
</div>
<div class="v168-service-days-help">
            Choisissez MIDI et/ou SOIR pour chaque jour. Si les deux sont décochés, aucun service n’est planifié ce jour-là.
</div>
</div>
<div class="input-group">
<label>Pause journée complète (min)</label>
<input id="rh-setting-full-pause" class="input-full" type="number" min="0" max="240" step="5" value="30">
</div>
<label class="v160-toggle-row">
<span>Service continu</span>
<input id="rh-setting-service-continuous" type="checkbox" checked>
</label>
<label class="v160-toggle-row">
<span>Service coupé</span>
<input id="rh-setting-service-split" type="checkbox" checked>
</label>
</div>
<div class="v171-load-panel">
<div class="v171-load-head">
<div>
<strong>CHARGE PRÉVUE</strong>
<small>Profil moyen par jour calculé à partir de l’activité caisse.</small>
</div>
<span id="v171-load-source">CAISSE iCHEF</span>
</div>
<div id="v171-week-load-bars" class="v171-week-load-bars">
<div data-day="1"><span class="v171-bar-value">—</span><i></i><b>LUN</b></div>
<div data-day="2"><span class="v171-bar-value">—</span><i></i><b>MAR</b></div>
<div data-day="3"><span class="v171-bar-value">—</span><i></i><b>MER</b></div>
<div data-day="4"><span class="v171-bar-value">—</span><i></i><b>JEU</b></div>
<div data-day="5"><span class="v171-bar-value">—</span><i></i><b>VEN</b></div>
<div data-day="6"><span class="v171-bar-value">—</span><i></i><b>SAM</b></div>
<div data-day="0"><span class="v171-bar-value">—</span><i></i><b>DIM</b></div>
</div>
</div>
<div class="v160-note">
        Les heures de travail correspondent à la prise et à la fin de poste réelles du collaborateur. Les heures de service correspondent uniquement à la période de service aux clients. iCHEF calcule les heures planifiées et les repos avec le début et la fin du travail.
</div>
</section>
<!-- 4. AUTOMATISATION -->
<section class="v160-card v160-card-auto">
<div class="v160-card-head">
<span class="v160-number">4</span>
<div>
<strong>PUBLICATION &amp; AUTOMATISATION</strong>
<small>Validation et publication du planning.</small>
</div>
</div>
<div class="v160-fields">
<div class="input-group">
<label>État du planning</label>
<select id="rh-setting-planning-status" class="input-full">
<option value="draft">Brouillon</option>
<option value="published">Publié</option>
<option value="locked">Clôturé / verrouillé</option>
</select>
</div>
<div class="input-group">
<label>Relève iCHEF automatique</label>
<select id="rh-setting-ai-takeover" class="input-full">
<option value="true">Activée · publication automatique</option>
<option value="false">Désactivée</option>
</select>
</div>
<div class="input-group">
<label>Délai avant relève (heures)</label>
<input id="rh-setting-ai-takeover-hours" class="input-full" type="number" min="6" max="168" step="1" value="48">
</div>
<label class="v160-toggle-row">
<span>Respecter les horaires déjà saisis</span>
<input id="rh-setting-preserve-existing" type="checkbox" checked>
</label>
<label class="v160-toggle-row">
<span>Ne jamais modifier les jours passés</span>
<input id="rh-setting-preserve-past" type="checkbox" checked>
</label>
</div>
<div class="v160-note">
        Le planning reste une proposition jusqu’à sa validation ou sa publication selon vos réglages.
</div>
</section>
<!-- 5. FERMETURES & IMPRÉVUS -->
<section class="v160-card v160-card-operations">
<div class="v160-card-head">
<span class="v160-number">5</span>
<div>
<strong>FERMETURES &amp; IMPRÉVUS</strong>
<small>Jours fermés et gestion des situations de dernière minute.</small>
</div>
</div>
<div class="v135-closure-box">
<div class="v135-closure-head">
<div>
<strong>JOURS FERMÉS RÉGULIERS</strong>
<small>Jour fermé = aucun service et aucun staff planifié.</small>
</div>
</div>
<div class="v135-weekdays">
<label><input type="checkbox" data-v135-closed-weekday="1"><span>LUN</span></label>
<label><input type="checkbox" data-v135-closed-weekday="2"><span>MAR</span></label>
<label><input type="checkbox" data-v135-closed-weekday="3"><span>MER</span></label>
<label><input type="checkbox" data-v135-closed-weekday="4"><span>JEU</span></label>
<label><input type="checkbox" data-v135-closed-weekday="5"><span>VEN</span></label>
<label><input type="checkbox" data-v135-closed-weekday="6"><span>SAM</span></label>
<label><input type="checkbox" data-v135-closed-weekday="0"><span>DIM</span></label>
</div>
<div class="v135-exception-row">
<div>
<strong>Fermetures exceptionnelles</strong>
<small>Dates séparées par une virgule.</small>
</div>
<input id="rh-setting-exceptional-closures" class="input-full" type="text" placeholder="2026-12-24, 2026-12-25">
</div>
</div>
<div class="input-group v160-events">
<label>Événements / contexte du mois</label>
<textarea id="rh-setting-events" class="input-full" placeholder="Ex: mariage, festival local, terrasse ouverte..."></textarea>
</div>
<label class="v160-toggle-row">
<span>Cuisine obligatoire si service ouvert</span>
<input id="rh-setting-kitchen-critical" type="checkbox" checked>
</label>
<label class="v160-toggle-row">
<span>Optimiser le choix du staff</span>
<input id="rh-setting-optimize-staff" type="checkbox" checked>
</label>
<label class="v160-toggle-row">
<span>Conseil manager automatique</span>
<input id="rh-setting-manager-advisor" type="checkbox" checked>
</label>
<!-- Ancre conservée pour les fonctions V132/V134 -->
<div class="v132-service-mode-box v160-system-anchor">
<div id="v132-manager-advice" class="v132-manager-advice">
<div class="v132-manager-advice-head">
<div>
<strong>CONSEIL iCHEF AU MANAGER</strong>
<small id="v132-advice-basis">Analyse des données disponibles…</small>
</div>
<button id="v132-refresh-advice" type="button">ACTUALISER</button>
</div>
<div id="v132-advice-summary" class="v132-advice-summary"></div>
<div id="v132-advice-weekdays" class="v132-advice-weekdays"></div>
</div>
</div>
</section>
<!-- 6. DROIT DU TRAVAIL -->
<section class="v160-card v160-card-legal">
<div class="v160-card-head">
<span class="v160-number">6</span>
<div>
<strong>DROIT DU TRAVAIL &amp; CONFORMITÉ</strong>
<small>Règles légales et conventions collectives applicables.</small>
</div>
</div>
<div class="v160-fields">
<div class="input-group v185-auto-country-row">
<label>Pays / droit applicable · automatique</label>
<div class="v185-country-control">
<select id="rh-setting-legal-country" class="input-full" disabled aria-disabled="true">
<option value="CH">Suisse · CCNT + Loi sur le travail</option>
<option value="FR">France · HCR + Code du travail</option>
</select>
<span id="v185-country-auto-badge" class="v185-country-auto-badge">DÉTECTION CLIENT…</span>
</div>
</div>
<div class="input-group">
<label>Type d'établissement</label>
<select id="rh-setting-legal-establishment" class="input-full"></select>
</div>
<div id="v185-legal-sources" class="v185-legal-sources">
<div class="v185-legal-sources-head">
<div>
<b>RÉFÉRENCES JURIDIQUES UTILISÉES PAR iCHEF</b>
<span id="v185-legal-source-country">Détection du pays client…</span>
</div>
<span id="v185-legal-source-date">Référentiel · 28/09/2026</span>
</div>
<div id="v185-legal-source-list" class="v185-legal-source-list"></div>
<div id="v185-legal-detection-source" class="v185-legal-detection-source"></div>
</div>
<div class="v160-legal-status-row">
<span id="v142-legal-status" class="v142-legal-badge">SUISSE · CCNT + LTr + OLT 1/2</span>
<span class="v160-strict">CONTRÔLES LÉGAUX BLOQUANTS AVANT PUBLICATION</span>
<input id="rh-setting-legal-enforcement" type="checkbox" checked disabled hidden>
</div>
<div id="v142-legal-rules" class="v142-legal-rules v144-rule-grid"></div>
<div class="v193-legal-assurance-note">
  <div class="v193-legal-assurance-icon">✓</div>
  <div>
    <strong>ASSISTANCE DE CONFORMITÉ iCHEF</strong>
    <span>iCHEF applique les règles légales et conventionnelles configurées avant l’optimisation et la publication. Les accords d’entreprise, clauses individuelles, dérogations et situations particulières doivent être renseignés pour que le contrôle soit pertinent.</span>
  </div>
  <span class="v193-legal-refdate">Référentiel vérifié · 29/09/2026</span>
</div>
<div id="v180-swiss-legal-options" class="v180-swiss-legal-options">
<label class="v180-legal-option">
<span>
<b>RÉGIME EXCEPTIONNEL 7 JOURS</b>
<small>Autoriser uniquement si 9 h/jour max., repos de 83 h immédiatement après le 7e jour et moyenne de 50 h max. sur 2 semaines.</small>
</span>
<input id="rh-setting-ch-seven-day-exception" type="checkbox">
</label>
<div class="v180-legal-reference">
            Référence moteur : <strong>CH · CCNT 2026 + LTr + OLT 1/2</strong>
<span>Contrôles automatiques appliqués avant publication.</span>
</div>
</div>
<div id="v181-france-legal-options" class="v181-france-legal-options" hidden>
<div class="input-group">
<label>Organisation du temps de travail</label>
<select id="rh-setting-fr-worktime-mode" class="input-full">
<option value="weekly">Hebdomadaire HCR · 39 h</option>
<option value="annualized">Aménagement &gt; 4 semaines · référence 1 607 h</option>
</select>
</div>
<label class="v181-legal-option">
<span>
<b>ACCORD / PÉRIODE DE RÉFÉRENCE VALIDÉS</b>
<small>À confirmer si l’établissement aménage le temps de travail sur une période supérieure à 4 semaines.</small>
</span>
<input id="rh-setting-fr-annualization-validated" type="checkbox">
</label>
<label class="v181-legal-option">
<span>
<b>PRÉVENANCE DU PLANNING VALIDÉE</b>
<small>En aménagement HCR : horaire prévisionnel communiqué 15 jours à l’avance ; modification normalement au moins 8 jours à l’avance, sauf circonstance exceptionnelle documentée.</small>
</span>
<input id="rh-setting-fr-notice-validated" type="checkbox">
</label>
<div class="v181-legal-reference">
            Référence moteur : <strong>FR · HCR IDCC 1979 + Code du travail · 2026</strong>
<span>Contrôles automatiques avant optimisation et publication.</span>
</div>
</div>
<div id="v180-swiss-status-rules" class="v146-status-rules v180-status-rules">
<div class="v146-rule-card">
<b>2 JOURS DE REPOS / SEMAINE</b>
<span>Au moins 1 jour entier. Les 7 jours consécutifs ne sont admis que sous les conditions légales contrôlées.</span>
</div>
<div class="v146-rule-card">
<b>REPOS QUOTIDIEN</b>
<span>11 h consécutives par défaut. Les jeunes travailleurs bénéficient d’au moins 12 h.</span>
</div>
<div class="v146-rule-card">
<b>PAUSES LTr</b>
<span>15 min après plus de 5,5 h · 30 min après plus de 7 h · 60 min après plus de 9 h.</span>
</div>
<div class="v146-rule-card">
<b>OFF ≠ VACANCES ≠ FÉRIÉ</b>
<span>Les différents avoirs restent séparés et ne sont jamais débités deux fois.</span>
</div>
<div class="v146-rule-card">
<b>VACANCES CCNT</b>
<span>5 semaines / an, soit 35 jours civils · 2,92 jours par mois.</span>
</div>
<div class="v146-rule-card">
<b>JOURS FÉRIÉS CCNT</b>
<span>6 jours payés par an · 0,5 jour par mois.</span>
</div>
<div class="v146-rule-card">
<b>POINTAGE & CONTRÔLE</b>
<span>Temps de travail et jours de repos enregistrés ; validation au moins mensuelle.</span>
</div>
<div class="v146-rule-card">
<b>PROTECTIONS SPÉCIALES</b>
<span>Jeunes, apprentis, grossesse, maternité/allaitement et travail de nuit contrôlés séparément.</span>
</div>
</div>
<div id="v181-france-status-rules" class="v146-status-rules v180-status-rules" hidden>
<div class="v146-rule-card"><b>35 H LÉGALES · 39 H HCR</b><span>Les heures au-delà de 35 h sont supplémentaires. Référence HCR habituelle : 39 h.</span></div>
<div class="v146-rule-card"><b>HEURES SUPPLÉMENTAIRES HCR</b><span>36e–39e : +10 % · 40e–43e : +20 % · 44e et suivantes : +50 %.</span></div>
<div class="v146-rule-card"><b>MAXIMUM HEBDOMADAIRE</b><span>48 h sur une semaine · 46 h de moyenne sur 12 semaines dans le régime HCR applicable.</span></div>
<div class="v146-rule-card"><b>MAXIMUM JOURNALIER HCR</b><span>Admin hors site 10 h · cuisine 11 h · autre personnel 11 h 30 · réception / veilleur 12 h.</span></div>
<div class="v146-rule-card"><b>REPOS QUOTIDIEN</b><span>11 h consécutives pour un adulte. Jeune : 12 h minimum, 14 h s’il a moins de 16 ans.</span></div>
<div class="v146-rule-card"><b>REPOS HEBDOMADAIRE HCR</b><span>2 jours de repos. Jamais plus de 6 jours de travail dans la semaine. Un jour de repos isolé représente au moins 35 h consécutives.</span></div>
<div class="v146-rule-card"><b>PAUSE</b><span>20 minutes consécutives dès que le temps de travail quotidien atteint 6 h.</span></div>
<div class="v146-rule-card"><b>TRAVAIL DE NUIT HCR</b><span>Plage 22 h–07 h. Travailleurs de nuit : moyenne 44 h / 12 semaines et contreparties à suivre.</span></div>
<div class="v146-rule-card"><b>CONGÉS PAYÉS</b><span>2,5 jours ouvrables / mois, jusqu’à 30 jours. Maladie non professionnelle : acquisition légale spécifique à suivre.</span></div>
<div class="v146-rule-card"><b>JOURS FÉRIÉS HCR</b><span>Après 1 an d’ancienneté : régime HCR de 10 jours fériés en plus du 1er Mai, dont 6 garantis, sous conditions conventionnelles.</span></div>
<div class="v146-rule-card"><b>JEUNES & APPRENTIS</b><span>Moins de 18 ans : 8 h/j · 35 h/sem. Nuit interdite sauf dérogation HCR documentée pour certains 16–17 ans.</span></div>
<div class="v146-rule-card"><b>MATERNITÉ / ALLAITEMENT</b><span>6 semaines après l’accouchement : emploi interdit. Grossesse + nuit : affectation de jour selon demande / avis médical. Allaitement : temps dédié.</span></div>
<div class="v146-rule-card"><b>POINTAGE HCR</b><span>Début, fin, pauses et durée suivis. Les décomptes de temps restent disponibles pour contrôle.</span></div>
<div class="v146-rule-card"><b>AMÉNAGEMENT DU TEMPS</b><span>Mode supérieur à 4 semaines : période de référence et prévenance doivent être validées avant publication.</span></div>
</div>
</div>
<div class="v160-note">
        Les contrôles juridiques sont appliqués avant l’optimisation et avant la publication du planning. Une règle de coût ou de productivité ne peut jamais contourner un blocage légal.
</div>
</section>
</div>
<div class="v160-footer">
<div class="v160-footer-left">
<button class="btn-outline" type="button"
              onclick="if(typeof hydrateRhSettingsForm==='function'){hydrateRhSettingsForm();} if(typeof refreshRhServiceStrategyAdvice==='function'){refreshRhServiceStrategyAdvice();}">
        RÉINITIALISER
</button>
<button class="btn-outline" type="button" onclick="exportPayrollCsv()">EXPORT PAIE CSV</button>
</div>
<button class="v160-save" type="button" onclick="saveRhPlanningSettings()">
      ENREGISTRER LES PARAMÈTRES
</button>
</div>
</div>
<div style="background:rgba(0,0,0,0.45);border:1px solid var(--border);border-radius:12px;padding:18px;">
<div style="color:var(--text-main);font-weight:900;letter-spacing:1px;margin-bottom:12px;">COLLABORATEURS</div>
<div id="pred-staff-list" style="display:flex;flex-direction:column;gap:10px;max-height:450px;overflow-y:auto;"></div>
</div>
</div>
<div style="display:flex;flex-direction:column;gap:18px;">
<div style="background:rgba(56,189,248,0.04);border:1px solid var(--cyan);border-radius:12px;padding:18px;">
<div style="color:var(--cyan);font-weight:900;letter-spacing:1px;margin-bottom:10px;">INFLUENCE DU RESTAURANT</div>
<div id="assistant-restaurant-influence" style="color:var(--text-main);font-size:0.88rem;line-height:1.55;">
                            L'assistance croise contrats, réservations, couverts, historique, événements et Anti-Rush.
</div>
</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
<div style="background:rgba(212,175,55,0.04);border:1px solid var(--gold);border-radius:12px;padding:16px;">
<div style="color:var(--gold);font-weight:900;font-size:0.82rem;letter-spacing:1px;margin-bottom:9px;">JOURS À RENFORCER</div>
<ul id="ia-rush-periods" style="color:var(--text-main);font-size:0.82rem;line-height:1.55;margin:0;padding-left:18px;"><li>En attente d'analyse.</li></ul>
</div>
<div style="background:rgba(16,185,129,0.04);border:1px solid var(--success);border-radius:12px;padding:16px;">
<div style="color:var(--success);font-weight:900;font-size:0.82rem;letter-spacing:1px;margin-bottom:9px;">JOURS PLUS CALMES</div>
<ul id="ia-dead-periods" style="color:var(--text-main);font-size:0.82rem;line-height:1.55;margin:0;padding-left:18px;"><li>En attente d'analyse.</li></ul>
</div>
</div>
<div id="assistant-day-off-panel" style="background:#121619;border:1px solid #3f4a50;border-radius:12px;padding:16px;">
<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
<div>
<div style="color:#e6c47a;font-weight:900;font-size:0.82rem;letter-spacing:1px;">JOURS OFF RECOMMANDÉS PAR iCHEF</div>
<div style="color:var(--text-muted);font-size:.70rem;line-height:1.45;margin-top:5px;">
                                    Suggestions calculées selon l'activité, le contrat, les jours consécutifs et la couverture de l'équipe. Aucune modification sans validation Direction.
</div>
</div>
<button class="btn-outline" style="border-color:#6f7c82;color:#d7dde0;" onclick="generateAssistantDayOffSuggestions()">ACTUALISER</button>
</div>
<div id="assistant-day-off-summary" style="color:#aeb8bd;font-size:.72rem;margin-top:12px;">Cliquez sur « IA · PROPOSER JOURS OFF ».</div>
<div id="assistant-day-off-list" style="display:flex;flex-direction:column;gap:8px;margin-top:12px;"></div>
</div>
<div style="background:rgba(168,85,247,0.04);border:1px solid var(--purple);border-radius:12px;padding:16px;">
<div style="color:var(--purple);font-weight:900;font-size:0.82rem;letter-spacing:1px;margin-bottom:9px;">CONGÉS, ABSENCES ET RÉCUPÉRATION</div>
<div id="ia-vacations" style="color:var(--text-main);font-size:0.86rem;line-height:1.55;">Les congés et absences enregistrés seront intégrés à l'analyse.</div>
</div>
<div style="background:rgba(239,68,68,0.04);border:1px solid var(--alert);border-radius:12px;padding:16px;">
<div style="color:var(--alert);font-weight:900;font-size:0.82rem;letter-spacing:1px;margin-bottom:9px;">ALERTES ET RECOMMANDATIONS</div>
<div id="ia-hiring" style="color:var(--text-main);font-size:0.86rem;line-height:1.55;white-space:pre-line;">Aucune alerte pour le moment.</div>
</div>
<div class="rh-section">
<div class="rh-section-title">PROPOSITION DE PLANNING</div>
<div id="ia-planning-draft-summary" class="rh-detail-grid" style="margin-bottom:12px;"></div>
<div id="ia-planning-draft-warnings" style="color:var(--text-muted);font-size:.72rem;line-height:1.5;margin-bottom:10px;">Cliquez sur GÉNÉRER LE PLANNING.</div>
<div id="ia-planning-preview" style="overflow:auto;max-height:420px;border:1px solid var(--border);border-radius:8px;"></div>
</div>
<div style="color:var(--text-muted);font-size:0.7rem;line-height:1.45;">
                        La proposition tient compte des paramètres enregistrés. L'établissement reste décisionnaire et doit vérifier les obligations légales / conventionnelles applicables avant publication.
</div>
</div>
</div>
</div>
</div>
<div class="modal" id="staff-detail-modal">
<div class="modal-content" style="max-width:1280px;width:96%;max-height:92vh;overflow-y:auto;">
<div class="header" style="padding-bottom:14px;margin-bottom:16px;">
<div>
<h3 id="staff-detail-title" style="margin:0;color:var(--gold);text-transform:uppercase;">COLLABORATEUR</h3>
<div id="staff-detail-subtitle" style="color:var(--text-muted);font-size:.75rem;margin-top:5px;"></div>
</div>
<button class="btn-outline" style="border:none;" onclick="closeModals()">FERMER</button>
</div>
<div id="staff-detail-stats" class="rh-detail-grid"></div>
<div style="display:grid;grid-template-columns:1.35fr .65fr;gap:14px;margin-top:14px;">
<div class="rh-section">
<div class="rh-section-title">PLANNING DU MOIS — PLANIFIÉ / EFFECTUÉ</div>
<div style="max-height:390px;overflow:auto;">
<table class="rh-mini-table">
<thead>
<tr>
<th>Jour</th>
<th>Statut</th>
<th>Planning</th>
<th>Planifié</th>
<th>Pointé</th>
<th>Photos</th>
<th>Écart</th>
<th>Contrôle</th>
</tr>
</thead>
<tbody id="staff-detail-planning-body"></tbody>
</table>
</div>
</div>
<div style="display:flex;flex-direction:column;gap:14px;">
<div class="rh-section">
<div class="rh-section-title">PROFIL & COMPÉTENCES</div>
<div id="staff-detail-profile" style="color:var(--text-main);font-size:.8rem;line-height:1.6;"></div>
</div>
<div class="rh-section">
<div class="rh-section-title">CONGÉS / ABSENCES</div>
<div id="staff-detail-leaves" style="color:var(--text-main);font-size:.8rem;line-height:1.6;"></div>
</div>
<div class="rh-section">
<div class="rh-section-title">DERNIÈRES MODIFICATIONS</div>
<div id="staff-detail-history" style="color:var(--text-main);font-size:.76rem;line-height:1.55;max-height:170px;overflow:auto;"></div>
</div>
</div>
</div>
<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:15px;">
<button class="btn-outline" id="staff-detail-edit-btn">ÉDITER LA FICHE</button>
<button class="btn-save-green" id="staff-detail-planning-btn">OUVRIR LE PLANNING DÉTAILLÉ</button>
</div>
</div>
</div>
<div class="modal" id="timesheet-correction-modal-v97">
<div class="modal-content" style="max-width:720px;width:96%;">
<div class="header" style="padding-bottom:12px;margin-bottom:14px;">
<div>
<h3 id="timesheet-correction-title-v97" style="margin:0;color:var(--gold);">CORRECTION DU POINTAGE</h3>
<div id="timesheet-correction-subtitle-v97" style="color:var(--text-muted);font-size:.72rem;margin-top:4px;"></div>
</div>
<button type="button" class="btn-outline" style="border:none;" onclick="closeTimesheetCorrectionV97()">FERMER</button>
</div>
<div id="timesheet-correction-lock-v97" class="rh-correct-v97-warning" style="display:none;margin-bottom:11px;">
                Cette feuille était clôturée. La correction Direction la repassera automatiquement « À vérifier » afin de conserver une trace contrôlable.
</div>
<div class="rh-correct-v97-grid">
<div class="rh-detail-stat">
<div class="lbl">Planning prévu</div>
<div class="val" id="timesheet-correction-planned-v97">-</div>
</div>
<div class="rh-detail-stat">
<div class="lbl">Pointé / valeur actuelle</div>
<div class="val" id="timesheet-correction-current-v97">0.0 h</div>
</div>
</div>
<div class="input-group" style="margin-top:12px;">
<label>PREUVES PHOTO DE LA JOURNÉE</label>
<div id="timesheet-correction-photos-v97" class="rh-correct-v97-proof"></div>
</div>
<div class="input-group">
<label for="timesheet-correction-hours-v97">HEURES RÉELLEMENT TRAVAILLÉES</label>
<input id="timesheet-correction-hours-v97" class="input-full" type="number" min="0" max="24" step="0.01" inputmode="decimal">
<div style="display:flex;align-items:center;justify-content:space-between;gap:9px;flex-wrap:wrap;margin-top:7px;">
<span id="timesheet-correction-diff-v98" style="color:var(--text-muted);font-size:.66rem;font-weight:800;">Écart après correction : 0.00 h</span>
<button type="button" class="btn-outline" style="border-color:rgba(16,185,129,.38);color:#8fd5b9;padding:7px 10px;font-size:.62rem;" onclick="alignTimesheetCorrectionToPlanningV98()">ALIGNER AU PLANNING · ÉCART 0</button>
</div>
</div>
<div class="input-group">
<label for="timesheet-correction-reason-v97">MOTIF DE LA CORRECTION · OBLIGATOIRE</label>
<textarea id="timesheet-correction-reason-v97" class="input-full" maxlength="250" rows="3" placeholder="Ex. oubli de sortie, erreur de pointage, correction validée par le responsable…"></textarea>
<div style="display:flex;justify-content:space-between;gap:8px;color:var(--text-muted);font-size:.62rem;">
<span>Le motif sera conservé dans l’historique RH.</span>
<span id="timesheet-correction-count-v97">0 / 250</span>
</div>
</div>
<div style="display:flex;justify-content:flex-end;gap:9px;flex-wrap:wrap;margin-top:14px;">
<button type="button" class="btn-outline" onclick="closeTimesheetCorrectionV97()">ANNULER</button>
<button type="button" class="btn-save-green" id="timesheet-correction-save-v97" onclick="saveTimesheetCorrectionV97()">ENREGISTRER LA CORRECTION</button>
</div>
</div>
</div>
<div class="modal" id="staff-balance-modal">
<div class="modal-content" style="max-width:470px;width:94%;">
<div class="header" style="padding-bottom:12px;margin-bottom:10px;">
<div>
<h3 id="staff-balance-title" style="margin:0;color:var(--gold);">SOLDE HEURES</h3>
<div id="staff-balance-period" style="color:var(--text-muted);font-size:.72rem;margin-top:4px;"></div>
</div>
<button class="btn-outline" style="border:none;" onclick="closeModals()">FERMER</button>
</div>
<div id="staff-balance-value" class="rh-quick-balance">0.0 h</div>
<div id="staff-balance-label" style="text-align:center;color:var(--text-muted);font-size:.74rem;margin-bottom:15px;"></div>
<div id="staff-balance-grid" class="rh-detail-grid" style="grid-template-columns:1fr 1fr;"></div>
<div style="color:var(--text-muted);font-size:.68rem;line-height:1.45;margin-top:14px;">
                EFFECTUÉ provient de la pointeuse. PLANIFIÉ provient du planning. Le solde présenté est une aide de gestion et doit être validé avant export paie.
</div>
</div>
</div>
<div id="toast" class="toast" style="display:none;">Action Confirmée</div>
<!-- iCHEF RH V263 : le moteur RH complet est embarqué pour une restauration sûre. -->
<!-- Socket.IO n'est pas nécessaire pour afficher le clavier PIN ni pour vérifier les droits HTTP. -->
<script async src="https://cdn.socket.io/4.7.2/socket.io.min.js" id="ichef-rh-socket-client-v261"></script>
<script id="ichef-rh-core-v261-integre" src="./rh-core.js?v=320"></script>
<script id="ichef-rh-core-v261-diagnostic"></script>

<!-- =========================================================
     iCHEF RH & PAIE — FRANCE / SUISSE
     Extension premium 2026 : préparation paie, conformité,
     exports comptables et pré-connecteurs DSN / Swissdec.
     Les transmissions réglementaires restent désactivées tant
     qu'un connecteur/certification officiel n'est pas configuré.
     ========================================================= -->

<div id="payroll-interface" class="full-interface ichef-payroll-shell">
<div class="payroll-wrap">
<header class="header" style="position:sticky;top:0;background:rgba(5,5,5,.94);backdrop-filter:blur(14px);z-index:25;padding-top:8px;">
<div>
<div style="color:var(--gold);font-size:.6rem;font-weight:900;letter-spacing:1.8px;text-transform:uppercase;">iCHEF RH & PAIE</div>
<h2 style="margin:4px 0 0;font-size:1.25rem;letter-spacing:.5px;">CENTRE PAIE & CONFORMITÉ</h2>
</div>
<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
<button class="btn-nav" onclick="openPayrollSettings()">PARAMÈTRES</button>
<button class="btn-nav" onclick="renderPayrollCenter()">ACTUALISER</button>
<button class="btn-nav" onclick="closePayrollCenter()">RETOUR RH</button>
</div>
</header>
<div class="payroll-topbar">
<div class="payroll-segment" id="payroll-country-segment">
<button data-country="FR" onclick="setPayrollCountry('FR')">FRANCE</button>
<button data-country="CH" onclick="setPayrollCountry('CH')">SUISSE</button>
</div>
<input type="month" id="payroll-month" class="input-full" style="width:180px;" onchange="renderPayrollCenter()">
<span class="payroll-chip">Mode <strong id="payroll-mode-label">Préparation</strong></span>
<span class="payroll-chip">Moteur <strong id="payroll-engine-version">2026.1</strong></span>
<span class="payroll-chip" id="payroll-cert-chip">Transmission officielle : non connectée</span>
</div>
<div id="payroll-kpis" class="payroll-kpis"></div>
<div class="payroll-tabs">
<button class="payroll-tab active" data-tab="run" onclick="switchPayrollTab('run')">Paie du mois</button>
<button class="payroll-tab" data-tab="compliance" onclick="switchPayrollTab('compliance')">Conformité</button>
<button class="payroll-tab" data-tab="exports" onclick="switchPayrollTab('exports')">Exports & comptabilité</button>
</div>
<section id="payroll-tab-run" class="payroll-panel active">
<div class="payroll-danger-note">
                iCHEF prépare les variables de paie à partir du planning, du pointage réel, des absences et des paramètres employeur. France : les montants « net » et charges restent estimatifs tant qu’un moteur réglementaire exact n’est pas connecté. Suisse : AVS/AI/APG/AC, valeurs nourriture/logement et part salarié FAK Valais 2026 sont automatisés ; LPP dispose d’un contrôle minimum CCNT mais le plan réel, LAA, IJM/KTG, FAK employeur et impôt à la source exigent les paramètres de l’institution/caisse/assureur/canton. Les exports DSN / Swissdec ci-dessous sont des fichiers de préparation, jamais des transmissions officielles.
</div>
<div class="payroll-card">
<div style="display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
<div>
<h3 style="margin-bottom:4px;">Collaborateurs & préparation de paie</h3>
<div style="color:#666;font-size:.68rem;">Du pointage à la paie, sans ressaisie.</div>
</div>
<div style="display:flex;gap:8px;flex-wrap:wrap;">
<button class="btn-outline" onclick="openPayrollSettings()">RÈGLES DE PAIE</button>
<button class="btn-save-green" onclick="lockPayrollPeriod()">CLÔTURER LA PRÉPARATION</button>
</div>
</div>
<div class="payroll-table-wrap">
<table class="payroll-table">
<thead><tr>
<th>Collaborateur</th><th>Profil paie</th><th>Heures réelles</th><th>H. sup.</th><th>Variables</th><th>Brut préparé</th><th>Net estimé</th><th>Coût employeur</th><th>État</th><th>Actions</th>
</tr></thead>
<tbody id="payroll-body"></tbody>
</table>
</div>
</div>
</section>
<section id="payroll-tab-compliance" class="payroll-panel">
<div class="compliance-grid">
<div class="payroll-card"><h3 id="payroll-compliance-title">Checklist conformité</h3><div id="payroll-compliance-list"></div></div>
<div>
<div class="payroll-card"><h3>Contrôle avant paie</h3><div id="payroll-anomaly-list"></div></div>
<div class="payroll-card"><h3>Chaîne de validation</h3><div style="color:#777;font-size:.72rem;line-height:1.7;">1. Pointage réel<br>2. Corrections motivées<br>3. Validation feuille d'heures<br>4. Variables de paie<br>5. Contrôle manager<br>6. Export paie / comptabilité<br>7. Transmission via connecteur certifié</div></div>
</div>
</div>
</section>
<section id="payroll-tab-exports" class="payroll-panel">
<div class="payroll-export-grid">
<div class="payroll-export"><div><div class="ex-kicker">PAIE</div><h4>Export paie complet</h4><p>Heures, soldes, absences, variables, brut préparé, coût employeur et statut de validation.</p></div><button onclick="exportPayrollCsvPremium()">TÉLÉCHARGER CSV</button></div>
<div class="payroll-export"><div><div class="ex-kicker">COMPTABILITÉ</div><h4>Journal comptable</h4><p>Prépare les lignes de salaires, charges employeur et dettes salariales avec comptes configurables.</p></div><button onclick="exportPayrollAccountingCsv()">EXPORTER LE JOURNAL</button></div>
<div class="payroll-export" id="payroll-regulatory-export"><div><div class="ex-kicker">RÉGLEMENTAIRE</div><h4 id="payroll-reg-title">Préparation réglementaire</h4><p id="payroll-reg-desc"></p></div><button id="payroll-reg-btn" onclick="exportPayrollRegulatoryPrep()">GÉNÉRER LE FICHIER</button></div>
<div class="payroll-export"><div><div class="ex-kicker">AUDIT</div><h4>Dossier de contrôle</h4><p>Exporte les anomalies, corrections, validations et paramètres ayant servi à la préparation du mois.</p></div><button onclick="exportPayrollAuditJson()">EXPORTER JSON</button></div>
<div class="payroll-export"><div><div class="ex-kicker">BANQUE</div><h4>Préparation des virements</h4><p>Produit un CSV des nets estimés. Les coordonnées bancaires sensibles doivent provenir d'un coffre-fort backend sécurisé.</p></div><button onclick="exportPayrollPaymentPrep()">EXPORTER CSV</button></div>
<div class="payroll-export"><div><div class="ex-kicker">ARCHIVE</div><h4>Résumé mensuel</h4><p>Instantané de la préparation de paie avec version des règles et horodatage de clôture.</p></div><button onclick="exportPayrollSnapshot()">ARCHIVER LE MOIS</button></div>
</div>
</section>
</div>
</div>
<div class="modal" id="payroll-settings-modal">
<div class="payroll-modal-content">
<div class="modal-header"><h3>PARAMÈTRES PAIE & CONFORMITÉ</h3><button class="btn-outline" onclick="closePayrollModal('payroll-settings-modal')">FERMER</button></div>
<div class="payroll-form-grid">
<div class="input-group"><label>Pays moteur de paie</label><select id="ps-country" class="input-full"><option value="FR">France</option><option value="CH">Suisse</option></select></div>
<div class="input-group"><label>Devise</label><select id="ps-currency" class="input-full"><option value="EUR">€</option><option value="CHF">CHF</option></select></div>
<div class="input-group payroll-form-wide"><label>Établissement / raison sociale</label><input id="ps-company" class="input-full" placeholder="Nom de l'établissement"></div>
<div class="input-group"><label>Taux retenues salarié fallback / simulation (%)</label><input id="ps-employee-rate" type="number" class="input-full" min="0" max="80" step="0.01"></div>
<div class="input-group"><label>Charges employeur fallback / simulation (%)</label><input id="ps-employer-rate" type="number" class="input-full" min="0" max="100" step="0.01"></div>
<div class="input-group"><label>Majoration heures sup. (%)</label><input id="ps-overtime" type="number" class="input-full" min="0" max="200" step="0.01"></div>
<div class="input-group"><label>Compte salaires</label><input id="ps-account-wages" class="input-full" placeholder="Ex: 641 / 5000"></div>
<div class="input-group"><label>Compte charges employeur</label><input id="ps-account-charges" class="input-full" placeholder="Ex: 645 / 5700"></div>
<div class="input-group"><label>Compte salaires à payer</label><input id="ps-account-payable" class="input-full" placeholder="Ex: 421 / 2000"></div>
<div class="input-group payroll-form-wide"><label>Convention / régime applicable</label><input id="ps-agreement" class="input-full" placeholder="France : convention collective / Suisse : CCNT ou régime applicable"></div>
<div class="input-group fr-setting"><label>SIRET</label><input id="ps-siret" class="input-full" placeholder="14 chiffres"></div>
<div class="input-group fr-setting"><label>Régime France</label><select id="ps-fr-regime" class="input-full"><option value="HCR">HCR · IDCC 1979</option><option value="GENERAL">Régime général / autre convention</option></select></div>
<div class="input-group fr-setting"><label>Référentiel cotisations salarié</label><select id="ps-fr-social-mode" class="input-full"><option value="standard2026">France privé 2026 · taux nationaux standard</option><option value="external">Moteur externe / taux dérogatoires</option></select></div>
<div class="input-group fr-setting payroll-form-wide"><label>Moteur paie France / cotisations exactes</label><input id="ps-fr-payroll-engine" class="input-full" placeholder="Connecteur moteur de paie validé / Publicodes / éditeur paie"></div>
<div class="input-group fr-setting payroll-form-wide"><label>Connecteur DSN</label><input id="ps-dsn-provider" class="input-full" placeholder="Connecteur déclaratif / Net-entreprises"></div>
<div class="input-group ch-setting"><label>Régime Suisse</label><select id="ps-ch-regime" class="input-full"><option value="LGAV">CCNT hôtels, restaurants & cafés (L-GAV)</option><option value="GENERAL">Autre régime / convention</option></select></div>
<div class="input-group ch-setting"><label>Type d’établissement CCNT</label><select id="ps-ch-establishment-type" class="input-full"><option value="STANDARD">Établissement ordinaire · 42 h</option><option value="SEASONAL">Établissement saisonnier · 43,5 h</option><option value="SMALL">Petit établissement · 45 h</option></select></div>
<div class="input-group ch-setting"><label>Statut établissement CCNT vérifié</label><select id="ps-ch-establishment-confirmed" class="input-full"><option value="no">Non / à contrôler</option><option value="yes">Oui · justificatif conservé</option></select></div>
<div class="input-group ch-setting"><label>Canton</label><input id="ps-canton" class="input-full" placeholder="VD, GE, VS..."></div>
<div class="input-group ch-setting"><label>IDE / UID entreprise</label><input id="ps-ch-uid" class="input-full" placeholder="CHE-123.456.789"></div>
<div class="input-group ch-setting"><label>Caisse AVS</label><input id="ps-avs-fund" class="input-full" placeholder="Nom / identifiant"></div>
<div class="input-group ch-setting"><label>Institution LPP</label><input id="ps-lpp" class="input-full" placeholder="Institution de prévoyance"></div>
<div class="input-group ch-setting"><label>Assurance LAA / UVG</label><input id="ps-laa" class="input-full" placeholder="Assureur"></div>
<div class="input-group ch-setting"><label>Taux LAA pro employeur (%)</label><input id="ps-ch-laa-bu-rate" type="number" min="0" max="20" step="0.0001" class="input-full" placeholder="Selon assureur"></div>
<div class="input-group ch-setting"><label>Taux LAA non-pro salarié (%)</label><input id="ps-ch-laa-nbu-rate" type="number" min="0" max="20" step="0.0001" class="input-full" placeholder="Selon assureur"></div>
<div class="input-group ch-setting"><label>Assurance IJM / KTG</label><input id="ps-ch-ktg-provider" class="input-full" placeholder="Assureur · couverture CCNT"></div>
<div class="input-group ch-setting"><label>Taux IJM / KTG total (%)</label><input id="ps-ch-ktg-total-rate" type="number" min="0" max="20" step="0.0001" class="input-full" placeholder="Prime totale, partagée 50/50"></div>
<div class="input-group ch-setting"><label>Taux allocations familiales employeur (%)</label><input id="ps-ch-fak-rate" type="number" min="0" max="20" step="0.0001" class="input-full" placeholder="Selon caisse/canton"></div>
<div class="input-group ch-setting"><label>Part salarié allocations familiales</label><select id="ps-ch-fak-employee-mode" class="input-full"><option value="auto">Automatique par canton · VS 0,13 % / autres 0 %</option><option value="manual">Taux manuel / règle particulière</option></select></div>
<div class="input-group ch-setting"><label>Taux salarié allocations familiales manuel (%)</label><input id="ps-ch-fak-employee-rate" type="number" min="0" max="5" step="0.0001" class="input-full" placeholder="Utilisé seulement en mode manuel"></div>
<div class="input-group ch-setting"><label>Frais administration caisse AVS (% des cotisations AVS/AI/APG)</label><input id="ps-ch-avs-admin-rate" type="number" min="0" max="10" step="0.0001" class="input-full" placeholder="Selon caisse de compensation"></div>
<div class="input-group ch-setting"><label>Moteur impôt à la source 2026</label><input id="ps-ch-qst-provider" class="input-full" placeholder="Barèmes AFC / connecteur QST"></div>
<div class="input-group ch-setting"><label>Certificat de salaire</label><input id="ps-ch-salary-certificate-provider" class="input-full" placeholder="Moteur / export validé"></div>
<div class="input-group ch-setting payroll-form-wide"><label>Connecteur Swissdec / moteur certifié ELM 6.0</label><input id="ps-swissdec-provider" class="input-full" placeholder="Connecteur certifié Swissdec"></div>
</div>
<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:18px;"><button class="btn-outline" onclick="closePayrollModal('payroll-settings-modal')">ANNULER</button><button class="btn-save-green" onclick="savePayrollSettingsFromModal()">ENREGISTRER</button></div>
</div>
</div>
<div class="modal" id="payroll-profile-modal">
<div class="payroll-modal-content">
<div class="modal-header"><h3>PROFIL PAIE COLLABORATEUR</h3><button class="btn-outline" onclick="closePayrollModal('payroll-profile-modal')">FERMER</button></div>
<input type="hidden" id="pp-staff-id">
<div id="pp-staff-name" style="font-size:1.15rem;font-weight:900;color:var(--gold);margin-bottom:14px;"></div>
<div class="payroll-form-grid">
<div class="input-group"><label>Mode de rémunération</label><select id="pp-mode" class="input-full"><option value="monthly">Salaire mensuel</option><option value="hourly">Salaire horaire</option></select></div>
<div class="input-group"><label>Matricule paie</label><input id="pp-payroll-id" class="input-full" placeholder="Interne"></div>
<div class="input-group"><label>Salaire mensuel brut</label><input id="pp-monthly" type="number" class="input-full" min="0" step="0.01"></div>
<div class="input-group"><label>Taux horaire brut</label><input id="pp-hourly" type="number" class="input-full" min="0" step="0.01"></div>
<div class="input-group"><label>Date d'entrée</label><input id="pp-start-date" type="date" class="input-full"></div>
<div class="input-group"><label>Date de sortie</label><input id="pp-end-date" type="date" class="input-full"></div>
<div class="input-group"><label>Date de naissance · contrôles légaux / LPP</label><input id="pp-birth-date" type="date" class="input-full"></div>
<div class="input-group"><label>Type de contrat</label><input id="pp-contract-type" class="input-full" placeholder="CDI, CDD, saisonnier, horaire..."></div>
<div class="input-group"><label>Régime temps de travail</label><select id="pp-work-scheme" class="input-full"><option value="weekly">Décompte hebdomadaire</option><option value="annualized">Annualisation / modulation</option></select></div>
<div class="input-group fr-profile-setting">
<label>France · protection spéciale</label>
<select id="pp-fr-protection-status" class="input-full">
<option value="none">Aucune protection spéciale déclarée</option>
<option value="pregnant">Grossesse médicalement constatée</option>
<option value="pregnant_night_day_request">Grossesse · affectation de jour demandée</option>
<option value="pregnant_night_medical">Grossesse · nuit incompatible selon médecine du travail</option>
<option value="postpartum_lt6w">Après accouchement · moins de 6 semaines</option>
<option value="breastfeeding">Allaitement · première année de l’enfant</option>
</select>
</div>
<div class="input-group fr-profile-setting"><label>Jeune 16–17 ans · dérogation nuit HCR</label><select id="pp-fr-young-night-authorization" class="input-full"><option value="no">Non / non documentée</option><option value="yes">Oui · autorisation documentée</option></select></div>
<div class="input-group fr-profile-setting"><label>Travailleur de nuit HCR</label><select id="pp-fr-night-worker-status" class="input-full"><option value="auto">Détection automatique</option><option value="yes">Oui</option><option value="no">Non</option></select></div>
<div class="input-group fr-profile-setting"><label>Repos compensateur nuit suivi</label><select id="pp-fr-night-compensation-tracked" class="input-full"><option value="no">Non / non documenté</option><option value="yes">Oui</option></select></div>
<div class="input-group fr-profile-setting"><label>Obligations familiales incompatibles avec la nuit</label><select id="pp-fr-family-night-conflict" class="input-full"><option value="no">Non / non déclaré</option><option value="yes">Oui</option></select></div>
<div class="input-group fr-profile-setting"><label>Apprentissage HCR · année du contrat</label><select id="pp-fr-apprenticeship-year" class="input-full"><option value="">Non applicable</option><option value="1">1re année</option><option value="2">2e année</option><option value="3">3e année</option></select></div>
<div class="input-group fr-profile-setting"><label>HCR · Niveau</label><select id="pp-hcr-level" class="input-full"><option value="">Non renseigné</option><option>I</option><option>II</option><option>III</option><option>IV</option><option>V</option></select></div>
<div class="input-group fr-profile-setting"><label>HCR · Échelon</label><select id="pp-hcr-echelon" class="input-full"><option value="">Non renseigné</option><option value="1">1</option><option value="2">2</option><option value="3">3</option></select></div>
<div class="input-group fr-profile-setting"><label>Salaire mensuel inclut les HS structurelles</label><select id="pp-structural-ot" class="input-full"><option value="yes">Oui (ex. HCR 39 h)</option><option value="no">Non</option></select></div>
<div class="input-group fr-profile-setting"><label>Avantage nourriture HCR</label><select id="pp-meal-enabled" class="input-full"><option value="no">Non</option><option value="yes">Oui</option></select></div>
<div class="input-group fr-profile-setting"><label>Repas / jour travaillé</label><select id="pp-meals-day" class="input-full"><option value="0">0</option><option value="1">1</option><option value="2">2</option></select></div>
<div class="input-group fr-profile-setting"><label>Statut retraite complémentaire</label><select id="pp-fr-cadre" class="input-full"><option value="noncadre">Non-cadre</option><option value="cadre">Cadre · APEC applicable</option></select></div>
<div class="input-group fr-profile-setting"><label>Régime Alsace-Moselle</label><select id="pp-fr-alsace" class="input-full"><option value="no">Non</option><option value="yes">Oui · cotisation maladie locale 1,30 %</option></select></div>
<div class="input-group fr-profile-setting"><label>Plafond SS mensuel à utiliser (€)</label><input id="pp-fr-pss-override" type="number" min="0" step="0.01" class="input-full" placeholder="0 = calcul iCHEF / PMSS 2026"></div>
<div class="input-group fr-profile-setting"><label>Mutuelle obligatoire</label><select id="pp-fr-mutuelle-status" class="input-full"><option value="applicable">Applicable</option><option value="exempt">Dispense documentée</option></select></div>
<div class="input-group fr-profile-setting"><label>Mutuelle · part salarié / mois (€)</label><input id="pp-fr-mutuelle-employee" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-profile-setting"><label>Mutuelle · part employeur / mois (€)</label><input id="pp-fr-mutuelle-employer" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-profile-setting"><label>Prévoyance · part salarié / mois (€)</label><input id="pp-fr-prevoyance-employee" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-profile-setting"><label>Prévoyance · part employeur / mois (€)</label><input id="pp-fr-prevoyance-employer" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-profile-setting"><label>Prélèvement à la source</label><select id="pp-fr-pas-subject" class="input-full"><option value="yes">Oui · taux DGFiP</option><option value="no">Non / taux nul justifié</option></select></div>
<div class="input-group fr-profile-setting"><label>Taux PAS DGFiP (%)</label><input id="pp-fr-pas-rate" type="number" min="0" max="60" step="0.01" class="input-full" placeholder="Taux transmis par la DGFiP"></div>
<div class="input-group fr-profile-setting">
<label>13e mois / prime annuelle · France</label>
<select id="pp-fr-13th-source" class="input-full">
<option value="none">Non prévu / aucun droit identifié</option>
<option value="contract">Oui · prévu au contrat de travail</option>
<option value="agreement">Oui · accord collectif / accord d’entreprise</option>
<option value="usage">Oui · usage d’entreprise</option>
<option value="employer">Oui · engagement unilatéral de l’employeur</option>
</select>
</div>
<div class="input-group fr-profile-setting">
<label>Mode de versement du 13e mois</label>
<select id="pp-fr-13th-mode" class="input-full">
<option value="annual">Versement annuel / selon échéance prévue</option>
<option value="monthly">Mensualisé · provision 8,33 % si 100 %</option>
</select>
</div>
<div class="input-group fr-profile-setting">
<label>Montant annuel du 13e mois (% d’un salaire mensuel)</label>
<input id="pp-fr-13th-pct" type="number" min="0" max="300" step="0.01" class="input-full" value="100">
</div>
<div class="fr-profile-setting payroll-form-wide" style="border:1px solid rgba(212,175,55,.22);background:rgba(212,175,55,.035);border-radius:9px;padding:10px 12px;color:#aaa;font-size:.67rem;line-height:1.5;">
<strong style="color:var(--gold)">ⓘ France</strong> · iCHEF n’active pas un 13e mois uniquement parce que l’établissement relève des HCR. Le droit est enregistré avec sa source : contrat, accord collectif/d’entreprise, usage ou engagement de l’employeur. Une fois identifié, le calcul et le suivi sont automatiques.
</div>
<div class="input-group ch-profile-setting">
<label>Protection spéciale Suisse</label>
<select id="pp-ch-protection-status" class="input-full">
<option value="none">Aucune protection spéciale déclarée</option>
<option value="pregnant">Grossesse</option>
<option value="pregnant_standing_4plus">Grossesse · activité principalement debout · dès 4e mois</option>
<option value="pregnant_standing_6plus">Grossesse · activité principalement debout · dès 6e mois</option>
<option value="pregnant_8plus">Grossesse · dès 8e mois</option>
<option value="postpartum_lt8w">Après accouchement · moins de 8 semaines</option>
<option value="postpartum_8_16w">Après accouchement · 8 à 16 semaines</option>
<option value="breastfeeding">Allaitement · 1re année de l’enfant</option>
</select>
</div>
<div class="input-group ch-profile-setting">
<label>Consentement reprise 8–16 semaines après accouchement</label>
<select id="pp-ch-postpartum-consent" class="input-full">
<option value="no">Non / non documenté</option>
<option value="yes">Oui · consentement documenté</option>
</select>
</div>
<div class="input-group ch-profile-setting">
<label>Obligations familiales · contrôle dimanches</label>
<select id="pp-ch-family-obligations" class="input-full">
<option value="no">Non / non déclaré</option>
<option value="yes">Oui</option>
</select>
</div>
<div class="input-group ch-profile-setting"><label>CCNT Suisse · catégorie salariale</label><select id="pp-ch-lgav-category" class="input-full"><option value="">Non renseignée</option><option value="IA">I a · sans apprentissage</option><option value="IB">I b · Progresso</option><option value="II">II · AFP</option><option value="IIIA">III a · CFC</option><option value="IIIB">III b · CFC + 6 jours formation</option><option value="IV">IV · examen professionnel fédéral</option></select></div>
<div class="input-group ch-profile-setting"><label>Statut AVS / AC</label><select id="pp-ch-avs-status" class="input-full"><option value="standard">Standard · AVS/AI/APG + AC</option><option value="not_yet_liable">Jeune · pas encore soumis (justificatif)</option><option value="reference_franchise">Âge de référence · franchise AVS appliquée</option><option value="reference_no_franchise">Âge de référence · renonciation à la franchise</option><option value="special">Assujettissement spécial / détachement</option></select></div>
<div class="input-group ch-profile-setting"><label>Période d’introduction -8 %</label><select id="pp-ch-intro-reduction" class="input-full"><option value="no">Non</option><option value="yes">Oui · éligibilité documentée</option></select></div>
<div class="input-group ch-profile-setting"><label>Fin période d’introduction</label><input id="pp-ch-intro-until" type="date" class="input-full"></div>
<div class="input-group ch-profile-setting"><label>Éligibilité introduction confirmée</label><select id="pp-ch-intro-confirmed" class="input-full"><option value="no">Non</option><option value="yes">Oui · justificatif contrôlé</option></select></div>
<div class="input-group ch-profile-setting"><label>Base juridique période d’introduction</label><select id="pp-ch-intro-rule" class="input-full"><option value="">Non applicable</option><option value="IA12">Cat. I a · premier emploi CCNT · max 12 mois</option><option value="IA3">Cat. I a · autre cas admissible · max 3 mois</option><option value="II3">Cat. II · premier emploi CCNT après qualification · max 3 mois</option><option value="IIIA3">Cat. III a · premier emploi CCNT après qualification · max 3 mois</option></select></div>
<div class="input-group ch-profile-setting"><label>Accord écrit réduction -8 %</label><select id="pp-ch-intro-written" class="input-full"><option value="no">Non</option><option value="yes">Oui · contrat/avenant signé</option></select></div>
<div class="input-group ch-profile-setting"><label>Vacances salaire horaire</label><select id="pp-ch-hourly-vacation-mode" class="input-full"><option value="accrual">Provision / vacances payées lors de la prise</option><option value="percentage">Indemnité 10,65 % séparée · emploi irrégulier/court uniquement</option></select></div>
<div class="input-group ch-profile-setting"><label>Emploi horaire irrégulier / courte durée confirmé</label><select id="pp-ch-hourly-irregular" class="input-full"><option value="no">Non</option><option value="yes">Oui · situation documentée</option></select></div>
<div class="input-group ch-profile-setting"><label>13e salaire CCNT</label><select id="pp-ch-13th-mode" class="input-full"><option value="annual">Provisionné · versé au plus tard en décembre / sortie</option><option value="monthly">Versé mensuellement · 8,33 %</option></select></div>
<div class="input-group ch-profile-setting"><label>Heures supplémentaires</label><select id="pp-ch-ot-mode" class="input-full"><option value="balance">Compensation en temps</option><option value="paid100">Payées à 100 % · conditions art. 15 confirmées</option><option value="paid125">Payées à 125 %</option></select></div>
<div class="input-group ch-profile-setting"><label>LPP / 2e pilier</label><select id="pp-ch-lpp-status" class="input-full"><option value="">À déterminer</option><option value="applicable">Assujetti</option><option value="exempt">Exempté / non assujetti documenté</option></select></div>
<div class="input-group ch-profile-setting"><label>Calcul LPP</label><select id="pp-ch-lpp-calc-mode" class="input-full"><option value="minimum_ccnt">Minimum automatique CCNT · contrôle légal</option><option value="plan">Montants exacts du plan de prévoyance</option></select></div>
<div class="input-group ch-profile-setting"><label>Salaire annuel assuré LPP (CHF)</label><input id="pp-ch-lpp-annual-insured" type="number" min="0" step="0.01" class="input-full" placeholder="Selon institution ; 0 = projection iCHEF"></div>
<div class="input-group ch-profile-setting"><label>LPP salarié / mois · plan réel (CHF)</label><input id="pp-ch-lpp-employee" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group ch-profile-setting"><label>LPP employeur / mois · plan réel (CHF)</label><input id="pp-ch-lpp-employer" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group ch-profile-setting"><label>Nourriture / logement CCNT</label><select id="pp-ch-board-mode" class="input-full"><option value="official">Déduire les valeurs officielles sur prestations réellement consommées</option><option value="custom">Déduction personnalisée · différence ajoutée au salaire AVS</option><option value="none">Aucune retenue cash · avantage ajouté au salaire AVS</option></select></div>
<div class="input-group ch-profile-setting"><label>Soumis à l’impôt à la source</label><select id="pp-ch-qst-subject" class="input-full"><option value="no">Non</option><option value="yes">Oui</option></select></div>
<div class="input-group ch-profile-setting"><label>Code tarif impôt à la source</label><input id="pp-ch-qst-tariff" class="input-full" placeholder="Ex. A0N, B1Y, C0N..."></div>
<div class="input-group ch-profile-setting"><label>Contribution CCNT exécution</label><select id="pp-ch-lgav-contrib-exempt" class="input-full"><option value="no">Due</option><option value="yes">Exempté · justificatif</option></select></div>
<div class="input-group" style="display:none" aria-hidden="true"><label>Ancienne prime annuelle (%) · compatibilité</label><input id="pp-annual-bonus" type="number" class="input-full" min="0" max="100" step="0.01"></div>
<div class="input-group payroll-form-wide"><label>Note paie</label>
<textarea id="pp-note" class="input-full" style="height:70px;resize:vertical" placeholder="Informations non sensibles utiles à la préparation"></textarea>
</div>
</div>
<div class="payroll-danger-note" style="margin-top:14px;">Les identifiants sociaux, fiscaux et bancaires ne sont volontairement pas stockés ici en localStorage. Pour une mise en production paie, ils doivent être chiffrés côté serveur avec contrôle d'accès et journal d'audit.</div>
<div style="display:flex;justify-content:flex-end;gap:8px;"><button class="btn-outline" onclick="closePayrollModal('payroll-profile-modal')">ANNULER</button><button class="btn-save-green" onclick="savePayrollProfile()">ENREGISTRER</button></div>
</div>
</div>
<div class="modal" id="payroll-variable-modal">
<div class="payroll-modal-content" style="max-width:590px;">
<div class="modal-header"><h3>VARIABLES DU MOIS</h3><button class="btn-outline" onclick="closePayrollModal('payroll-variable-modal')">FERMER</button></div>
<input type="hidden" id="pv-staff-id"><div id="pv-staff-name" style="font-weight:900;color:var(--gold);margin-bottom:14px;"></div>
<div class="payroll-form-grid">
<div class="input-group"><label>Primes</label><input id="pv-bonus" type="number" class="input-full" step="0.01"></div>
<div class="input-group"><label>Indemnités / allocations</label><input id="pv-allowances" type="number" class="input-full" step="0.01"></div>
<div class="input-group"><label>Retenues / corrections brut</label><input id="pv-deductions" type="number" class="input-full" step="0.01"></div>
<div class="input-group"><label>Retenue fiscale / impôt manuel</label><input id="pv-withholding" type="number" class="input-full" step="0.01"></div>
<div class="input-group fr-variable-setting"><label>PAS · montant imposé par régularisation (€)</label><input id="pv-fr-pas-override" type="number" min="0" step="0.01" class="input-full" placeholder="0 = calcul taux DGFiP"></div>
<div class="input-group fr-variable-setting"><label>Mutuelle salarié · supplément du mois (€)</label><input id="pv-fr-mutuelle-extra" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-variable-setting"><label>Prévoyance salarié · supplément du mois (€)</label><input id="pv-fr-prevoyance-extra" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-variable-setting"><label>Réintégration fiscale employeur complémentaire (€)</label><input id="pv-fr-taxable-employer-reintegration" type="number" min="0" step="0.01" class="input-full" placeholder="Prévoyance/santé taxable hors part mutuelle déjà gérée"></div>
<div class="input-group fr-variable-setting"><label>HS/HC exonérées d’IR · net fiscal validé (€)</label><input id="pv-fr-overtime-tax-exempt" type="number" min="0" step="0.01" class="input-full" placeholder="Plafond annuel à suivre"></div>
<div class="input-group fr-variable-setting"><label>Acompte déjà versé (€)</label><input id="pv-fr-advance" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-variable-setting"><label>Saisie / retenue exécutoire (€)</label><input id="pv-fr-garnishment" type="number" min="0" step="0.01" class="input-full" placeholder="Montant légal calculé hors iCHEF"></div>
<div class="input-group fr-variable-setting"><label>Autre retenue sur net (€)</label><input id="pv-fr-other-net-deduction" type="number" min="0" step="0.01" class="input-full"></div>
<div class="input-group fr-variable-setting">
<label>13e mois / prime annuelle à verser ce mois (€)</label>
<input id="pv-fr-13th-payout" type="number" min="0" step="0.01" class="input-full" placeholder="0 hors mois de versement">
</div>
<div class="input-group ch-variable-setting"><label>Feuille d’heures signée / validée ce mois</label><select id="pv-ch-timesheet-signed" class="input-full"><option value="no">Non</option><option value="yes">Oui</option></select></div>
<div class="input-group ch-variable-setting"><label>Solde heures sup. communiqué par écrit</label><select id="pv-ch-ot-balance-communicated" class="input-full"><option value="no">Non</option><option value="yes">Oui</option></select></div>
<div class="input-group ch-variable-setting"><label>Paiement HS au plus tard avec dernier salaire</label><select id="pv-ch-ot-paid-on-time" class="input-full"><option value="no">Non / à confirmer</option><option value="yes">Oui</option></select></div>
<div class="input-group ch-variable-setting"><label>13e salaire annuel à verser ce mois (CHF)</label><input id="pv-ch-13th-payout" type="number" min="0" step="0.01" class="input-full" placeholder="0 hors décembre/sortie"></div>
<div class="input-group ch-variable-setting"><label>Contribution CCNT exécution prélevée ce mois (CHF)</label><input id="pv-ch-lgav-exec-deduction" type="number" min="0" step="0.01" class="input-full" placeholder="0 / 49.50 / 99.00 selon situation"></div>
<div class="input-group ch-variable-setting"><label>Petits-déjeuners réellement pris</label><input id="pv-ch-breakfast-count" type="number" min="0" max="62" step="1" class="input-full" value="0"></div>
<div class="input-group ch-variable-setting"><label>Repas de midi réellement pris</label><input id="pv-ch-lunch-count" type="number" min="0" max="62" step="1" class="input-full" value="0"></div>
<div class="input-group ch-variable-setting"><label>Repas du soir réellement pris</label><input id="pv-ch-dinner-count" type="number" min="0" max="62" step="1" class="input-full" value="0"></div>
<div class="input-group ch-variable-setting"><label>Jours de logement fournis</label><input id="pv-ch-lodging-days" type="number" min="0" max="31" step="1" class="input-full" value="0"></div>
<div class="input-group ch-variable-setting payroll-form-wide"><label>Déduction nourriture/logement personnalisée (CHF)</label><input id="pv-ch-board-custom-charge" type="number" min="0" step="0.01" class="input-full" placeholder="Utilisé seulement si le profil est en mode personnalisé"></div>
<div class="input-group payroll-form-wide"><label>Commentaire / justificatif</label>
<textarea id="pv-note" class="input-full" style="height:70px;resize:vertical"></textarea>
</div>
</div>
<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;"><button class="btn-outline" onclick="closePayrollModal('payroll-variable-modal')">ANNULER</button><button class="btn-save-green" onclick="savePayrollVariables()">ENREGISTRER</button></div>
</div>
</div>
<div class="modal" id="payroll-preview-modal">
<div class="payroll-modal-content" style="max-width:760px;">
<div class="modal-header"><h3>APERÇU DE PAIE</h3><button class="btn-outline" onclick="closePayrollModal('payroll-preview-modal')">FERMER</button></div>
<div id="payroll-preview-content"></div>
<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;"><button class="btn-outline" onclick="printPayrollPreview()">IMPRIMER / PDF</button><button class="btn-save-green" onclick="closePayrollModal('payroll-preview-modal')">TERMINER</button></div>
</div>
</div>
<!-- V266: rh-payroll.js reçu était en réalité un Service Worker, non chargé comme moteur de paie. Fonctions RH intégrées inchangées; moteur externe authentique nécessaire pour activer d’éventuelles fonctions spécifiques. -->
<script id="ichef-rh-hard-home-v3" type="application/json" data-merged="rh-modules-v266"></script>
<!-- RH V260 : ancien update() global de tous les Service Workers retiré. -->
<script id="ichef-rh-cockpit-v74-js"></script>

<script id="ichef-rh-auto-engine"></script>
<!-- =========================================================
     iCHEF RH — MODE HORS LIGNE / SYNCHRONISATION SÉCURISÉE
     2026-09-17
     ========================================================= -->

<div id="rh-offline-status" title="Cliquer pour relancer la synchronisation"><span class="dot"></span><span class="txt">EN LIGNE</span></div>
<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-offline-script"></script>
<!-- =========================================================
     🔘 BOUTON ACCUEIL UNIVERSEL iCHEF (À coller juste après <body>)
     ========================================================= -->
<a href="#" onclick="return iChefRhHardHome(event)" id="ichef-universal-home-btn" aria-label="Retour à l'accueil">
<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
<polyline points="9 22 9 12 15 12 15 22"></polyline>
</svg>
<span>ACCUEIL</span>
</a>

<!-- ========================================================= -->
<script type="application/json" data-merged="rh-modules-v266" id="ichef-official-gateway-v70-js"></script>
<script id="ichef-rh-v83-quick-entry-script"></script>
<script id="ichef-rh-v84-planning-fix-marker"></script>

<script id="ichef-rh-v88-cockpit-edit-script"></script>

<script id="ichef-rh-v90-marker"></script>
<script id="ichef-rh-v87-legacy-marker"></script>

<script id="ichef-rh-v91-status-controls-script"></script>
<script id="ichef-rh-v91-marker"></script>

<script id="ichef-rh-v92-marker"></script>

<script id="ichef-rh-v93-planning-master-edit-script"></script>

<script id="ichef-rh-v94-planning-audit-script"></script>

<script id="ichef-rh-v100-staff-documents-script"></script>

<script id="ichef-rh-v102-planning-policy-script"></script>

<script id="ichef-rh-v103-ai-settings-docs-script"></script>

<script id="ichef-rh-v109-simple-settings"></script>


<div id="rh-v111-help-modal" aria-hidden="true">
<div class="rh-v111-help-panel" role="dialog" aria-modal="true" aria-labelledby="rh-v111-help-title">
<div class="rh-v111-help-head">
<h3 id="rh-v111-help-title">Comprendre l’IA Planning</h3>
<button type="button" class="rh-v111-close" onclick="closeRhAiHelpV111()" aria-label="Fermer">×</button>
</div>
<div class="rh-v111-help-body">
<div class="rh-v111-intro"><b>L’IA prépare le planning, le responsable garde la décision finale.</b><br>Elle utilise les règles RH et les besoins opérationnels disponibles dans iCHEF pour proposer une organisation cohérente avant publication.</div>
<h4>Choisir la priorité du planning</h4>
<div class="rh-v111-mode-card"><b>Équilibré — recommandé</b><p>Cherche le meilleur compromis entre besoins du service, heures des collaborateurs, jours OFF, équité de répartition et coûts.</p></div>
<div class="rh-v111-mode-card"><b>Renforcer le service</b><p>Donne la priorité à la couverture des périodes importantes. L’IA cherche à avoir suffisamment de personnel lorsque l’activité augmente, ce qui peut générer davantage d’heures.</p></div>
<div class="rh-v111-mode-card"><b>Réduire les coûts</b><p>Donne la priorité à la maîtrise de la masse salariale. L’IA limite autant que possible le sureffectif et les heures supplémentaires tout en respectant les contraintes obligatoires.</p></div>
<h4>Comment l’IA construit le planning ?</h4>
<ol class="rh-v111-steps">
<li>Vérifie les contrats, heures prévues et disponibilités.</li>
<li>Prend en compte les absences, congés validés et indisponibilités.</li>
<li>Analyse les besoins du service, l’affluence, les réservations et Anti-Rush lorsque ces données sont disponibles.</li>
<li>Répartit les collaborateurs selon les postes et contraintes enregistrés.</li>
<li>Propose les jours OFF et équilibre leur répartition.</li>
<li>Contrôle les heures supplémentaires et les heures à récupérer.</li>
<li>Détecte les conflits et les besoins non couverts avant publication.</li>
</ol>
<div class="rh-v111-decision"><b>L’IA propose, vous décidez.</b><br>Un planning généré n’est pas publié automatiquement. Le responsable peut modifier les horaires, déplacer ou refuser un OFF, corriger une affectation et vérifier les alertes avant de valider et publier.</div>
<h4>Pourquoi l’IA propose un OFF ou un horaire ?</h4>
<div class="rh-v111-example"><b>Exemple :</b> « OFF proposé mardi : couverture suffisante du service, respect des heures contractuelles et meilleure répartition des repos. »<br><br>Les propositions doivent être comprises comme une aide à la décision et non comme une obligation.</div>
</div>
</div>
</div>
<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v111-ai-help"></script>

<script id="ichef-rh-v113-real-draft"></script>

<script id="ichef-rh-v114-speed"></script>

<div id="v116-legend-modal" aria-hidden="true">
<div id="v116-legend-panel" role="dialog" aria-modal="true" aria-labelledby="v116-title">
<div class="v116-head"><h3 id="v116-title">Légende du planning</h3><button class="v116-close" type="button" onclick="closePlanningLegendV116()">×</button></div>
<div class="v116-body">
<div class="v116-note"><b>Horaires configurables par établissement.</b><br>Les sigles restent visibles en plus des couleurs. iCHEF tient compte des services très tôt, tardifs et des horaires qui traversent minuit.</div>
<div class="v116-list">
<div class="v116-item"><span class="v116-code v116-c-pdj">PDJ</span><span class="v116-txt"><b>Petit-déjeuner</b><small>Ex. 05:30–13:30</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-m">M</span><span class="v116-txt"><b>Matin</b><small>Service du matin</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-s">S</span><span class="v116-txt"><b>Soir</b><small>Service du soir</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-bar">BAR</span><span class="v116-txt"><b>Bar de nuit</b><small>Peut se terminer après minuit</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-rs">RS</span><span class="v116-txt"><b>Room service</b><small>Jour ou nuit selon configuration</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-n">N</span><span class="v116-txt"><b>Nuit</b><small>Service nocturne</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-off">OFF</span><span class="v116-txt"><b>Repos</b><small>Jour OFF validé ou proposé</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-abs">ABS</span><span class="v116-txt"><b>Absence</b><small>Absence enregistrée</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-cp">CP</span><span class="v116-txt"><b>Congé</b><small>Congé validé</small></span></div>
<div class="v116-item"><span class="v116-code v116-c-ind">IND</span><span class="v116-txt"><b>Indisponible</b><small>Créneau non disponible</small></span></div>
</div>
<div class="v116-note" style="margin-top:14px;margin-bottom:0"><b>Repos entre services :</b> lorsqu’un service se termine après minuit, iCHEF rattache correctement la fin du service au jour suivant et doit respecter les règles de repos configurées avant une nouvelle prise de poste.</div>
</div>
</div>
</div>
<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v116-services"></script>


<script id="ichef-rh-v124-ui"></script>

<script id="ichef-rh-v125-sync"></script>

<script id="ichef-rh-v127-marker"></script>

<script id="ichef-rh-v128-period-actions-together-js"></script>
<script id="ichef-rh-v128-marker"></script>

<script id="ichef-rh-v129-flow-info-js"></script>
<script id="ichef-rh-v129-marker"></script>

<script id="ichef-rh-v130-marker"></script>

<script id="ichef-rh-v131-settings-button-js"></script>
<script id="ichef-rh-v131-marker"></script>

<script id="ichef-rh-v132-service-strategy-js"></script>
<script id="ichef-rh-v132-marker"></script>

<script id="ichef-rh-v133-critical-kitchen-js"></script>
<script id="ichef-rh-v133-marker"></script>

<script id="ichef-rh-v134-last-minute-js"></script>
<script id="ichef-rh-v134-marker"></script>

<script id="ichef-rh-v135-closures-js"></script>
<script id="ichef-rh-v135-marker"></script>

<script id="ichef-rh-v136-marker"></script>

<script id="ichef-rh-v137-today-horizon-js"></script>
<script id="ichef-rh-v137-marker"></script>
<script id="ichef-rh-v138-history-script"></script>
<script id="ichef-rh-v138-marker"></script>
<script id="ichef-rh-v139-payroll-history-script"></script>
<script id="ichef-rh-v139-marker"></script>
<script id="ichef-rh-v140-freeze-fix-marker"></script>
<script id="ichef-rh-v141-fer-repair"></script>
<script id="ichef-rh-v141-marker"></script>
<script id="ichef-rh-v142-legal-script"></script>
<script id="ichef-rh-v142-marker"></script>
<script id="ichef-rh-v143-marker"></script>
<script id="ichef-rh-v144-marker"></script>
<script id="ichef-rh-v145-strict-legal-script"></script>
<script id="ichef-rh-v145-marker"></script>
<script id="ichef-rh-v146-off-vacation-script"></script>
<script id="ichef-rh-v146-marker"></script>
<script id="ichef-rh-v148-optimization-marker"></script>
<script id="ichef-rh-v149-marker"></script>
<script id="ichef-rh-v153-planning-nav-script"></script>
<script id="ichef-rh-v153-marker"></script>
<script id="ichef-rh-v154-toolbar-normalizer"></script>
<script id="ichef-rh-v154-marker"></script>


<script id="ichef-rh-v161-global-sync"></script>
<script id="ichef-rh-v161-marker"></script>

<script id="ichef-rh-v162-marker"></script>

<script id="ichef-rh-v163-marker"></script>

<script id="ichef-rh-v164-marker"></script>

<script id="ichef-rh-v165-marker"></script>

<script id="ichef-rh-v166-marker"></script>

<script id="ichef-rh-v167-marker"></script>

<script id="ichef-rh-v168-marker"></script>

<script id="ichef-rh-v169-brigade-ui"></script>
<script id="ichef-rh-v169-marker"></script>

<script id="ichef-rh-v170-cash-ui"></script>
<script id="ichef-rh-v170-marker"></script>

<script id="ichef-rh-v171-ui"></script>
<script id="ichef-rh-v171-marker"></script>

<script id="ichef-rh-v172-symbiose-adapter"></script>
<script id="ichef-rh-v172-marker"></script>

<script id="ichef-rh-v173-marker"></script>

<script id="ichef-rh-v174-marker"></script>

<script id="ichef-rh-v175-close-escape"></script>
<script id="ichef-rh-v175-marker"></script>

<script id="ichef-rh-v176-marker"></script>

<script id="ichef-rh-v177-marker"></script>

<script id="ichef-rh-v178-marker"></script>

<script id="ichef-rh-v179-marker"></script>

<script id="ichef-rh-v180-swiss-legal-engine"></script>
<script id="ichef-rh-v180-marker"></script>

<script id="ichef-rh-v181-france-legal-engine"></script>
<script id="ichef-rh-v181-marker"></script>

<script id="ichef-rh-v182-marker"></script>

<script id="ichef-rh-v183-marker"></script>

<script id="ichef-rh-v184-marker"></script>

<script id="ichef-rh-v185-auto-country-legal-sources"></script>
<script id="ichef-rh-v185-marker"></script>

<div class="modal" id="rh-v194-legal-modal" aria-hidden="true">
  <div class="modal-content rh-v194-legal-modal-content">
    <div class="rh-v194-legal-modal-head">
      <div>
        <div class="rh-v194-command-kicker">DOSSIER LÉGAL RH · FRANCE / SUISSE</div>
        <h3>Contrôles, sources et données manquantes</h3>
        <p>Le système distingue les règles automatiques des éléments qui exigent un paramétrage établissement ou une validation humaine.</p>
      </div>
      <button type="button" class="btn-outline" onclick="closeRhLegalCommandCenterV194()">FERMER</button>
    </div>
    <div class="rh-v194-legal-summary">
      <article><small>Pays / cadre</small><strong id="rh-v194-modal-framework">—</strong></article>
      <article><small>Mois contrôlé</small><strong id="rh-v194-modal-month">—</strong></article>
      <article><small>Empreinte règles</small><strong id="rh-v194-modal-hash">—</strong></article>
      <article><small>État publication</small><strong id="rh-v194-modal-gate">—</strong></article>
    </div>
    <div class="rh-v194-tabbar" role="tablist">
      <button class="active" data-v194-tab="overview" onclick="setRhLegalTabV194('overview',this)">VUE D’ENSEMBLE</button>
      <button data-v194-tab="people" onclick="setRhLegalTabV194('people',this)">DOSSIERS COLLABORATEURS</button>
      <button data-v194-tab="rules" onclick="setRhLegalTabV194('rules',this)">RÈGLES & DROITS</button>
      <button data-v194-tab="sources" onclick="setRhLegalTabV194('sources',this)">SOURCES OFFICIELLES</button>
    </div>
    <div id="rh-v194-tab-overview" class="rh-v194-tab active"></div>
    <div id="rh-v194-tab-people" class="rh-v194-tab"></div>
    <div id="rh-v194-tab-rules" class="rh-v194-tab"></div>
    <div id="rh-v194-tab-sources" class="rh-v194-tab"></div>
    <div class="rh-v194-legal-footer">
      <div><strong>Principe iCHEF :</strong> aucune optimisation IA ne doit contourner un blocage légal détecté.</div>
      <button type="button" class="btn-outline" onclick="openRhPlanningSettingsV103();closeRhLegalCommandCenterV194()">COMPLÉTER LE PROFIL ÉTABLISSEMENT</button>
    </div>
  </div>
</div>



<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v194-legal-command-center"></script>
<!-- iCHEF RH V257 - liaison sûre du Planning Premium PWA, aucune logique RH remplacée. -->
<script id="ichef-rh-planning-premium-handoff-v257"></script>

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v101-marker"></script>
<!-- =========================================================
     iCHEF RH V186 — DEVISE + CONVENTION AUTOMATIQUES
     France / zone EUR prise en charge par le moteur FR -> € + HCR
     Suisse -> CHF + CCNT (L-GAV)
     Le pays reste piloté par la détection client V185.
     ========================================================= -->
<script id="ichef-rh-v186-auto-currency-agreement"></script>
<script id="ichef-rh-v186-marker"></script>
<!-- =========================================================
     iCHEF RH V187 — BRIGADE CONNECTÉE EN TEMPS RÉEL
     Checkbox métier + effectif + ratio -> RH_SETTINGS + serveur
     + bus iCHEF + assistant planning + vues RH synchronisées.
     ========================================================= -->
<script id="ichef-rh-v187-brigade-live-sync"></script>
<script id="ichef-rh-v187-marker"></script>
<!-- =========================================================
     iCHEF RH V188 — SALAIRE BRUT + COÛT HORAIRE BRUT AUTO
     Saisie du brut mensuel, calcul automatique du brut horaire,
     devise automatique € / CHF et synchronisation avec la paie.
     ========================================================= -->
<script id="ichef-rh-v188-gross-salary-hourly-auto"></script>
<script id="ichef-rh-v188-marker"></script>

<script id="ichef-rh-v192-marker"></script>


<script id="ichef-rh-v193-professional-legal-ui"></script>



<!-- V193 · SOURCES OFFICIELLES DE RÉFÉRENCE (vérifiées 29/09/2026)
FR : Code du travail numérique / Service-public · congés payés
     https://code.travail.gouv.fr/fiche-service-public/conges-payes
FR : Légifrance · Convention HCR IDCC 1979
     https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000005670080
FR : Légifrance · Avenant n°6 · jours fériés HCR
     https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000022070668/
CH : CCNT · art. 17 Vacances
     https://l-gav.ch/fr/convention-actuelle/iv-duree-du-travail-et-repos/art-17-vacances
CH : CCNT · art. 18 Jours fériés
     https://l-gav.ch/fr/convention-actuelle/iv-duree-du-travail-et-repos/art-18-jours-feries
CH : CCNT · art. 12 13e salaire
     https://l-gav.ch/fr/convention-actuelle/iii-salaire/art-12-13e-salaire
Protection des données FR : CNIL · durées de conservation RH
     https://cnil.fr/fr/referentiel-durees-conservation-donnees-rh
Protection des données CH : PFPDT · données employeur / salariés
     https://www.edoeb.admin.ch/fr/faq-protection-des-donnees
-->

<!-- V194 · SOURCE SNAPSHOT · vérifié 29/09/2026
FR · HCR IDCC 1979 : https://www.legifrance.gouv.fr/conv_coll/id/KALISCTA000005713679
FR · Congés payés : https://code.travail.gouv.fr/fiche-service-public/conges-payes
FR · SMIC / minimum garanti 2026 : Code du travail numérique + Urssaf ; V194 conserve les dates d'effet.
CH · CCNT art. 12, 15, 16, 17, 18, 21 : https://l-gav.ch/fr/convention-actuelle/
CH · LTr / OLT : https://www.seco.admin.ch/fr/duree-du-travail-et-du-repos
NOTE : le moteur fournit une assistance de conformité à partir du profil configuré. Il ne constitue pas une certification juridique globale et ne doit jamais inventer un accord d'entreprise, une dérogation, une règle cantonale ou une situation individuelle non renseignée.
-->




<script id="ichef-rh-v195-light-pro-marker"></script>


<!-- iCHEF RH V196 · DEVISE AUTOMATIQUE PAR PAYS ÉTABLISSEMENT
     France -> EUR / €
     Suisse -> CHF
     Source prioritaire : établissement / tenant / configuration client.
     Aucun recours à la géolocalisation du navigateur : un manager peut travailler à distance.
-->
<script id="ichef-rh-v196-auto-currency-zone"></script>
<script id="ichef-rh-v196-marker"></script>




<script id="ichef-rh-v197-marker"></script>




<script id="ichef-rh-v198-light-layout-script"></script>

<script id="ichef-rh-v198-marker"></script>




<script id="ichef-rh-v199-assistance-modal-repair"></script>

<script id="ichef-rh-v199-marker"></script>




<script id="ichef-rh-v200-fast-manual-planning"></script>

<script id="ichef-rh-v200-marker"></script>




<script id="ichef-rh-v201-status-touch-fastsave"></script>

<script id="ichef-rh-v201-marker"></script>




<script id="ichef-rh-v202-client-categories"></script>

<script id="ichef-rh-v202-marker"></script>




<script id="ichef-rh-v203-pin-fix"></script>

<script id="ichef-rh-v203-marker"></script>


<script id="ichef-rh-v204-performance-safe"></script>
<script id="ichef-rh-v204-marker"></script>




<script id="ichef-rh-v205-touch-category-actions"></script>

<script id="ichef-rh-v205-marker"></script>




<script id="ichef-rh-v206-bugfix-script"></script>

<script id="ichef-rh-v206-marker"></script>




<script id="ichef-rh-v207-focus-touch"></script>

<script id="ichef-rh-v207-marker"></script>




<script id="ichef-rh-v208-holiday-symbiosis"></script>

<script id="ichef-rh-v208-marker"></script>




<script id="ichef-rh-v209-category-bugfix"></script>

<script id="ichef-rh-v209-marker"></script>

<script id="ichef-rh-v214-fullscreen-bars-fix"></script>

<script id="ichef-rh-v215-colors-weekend"></script>

<script id="ichef-rh-v216-month-menu-mouse-stable"></script>

<script id="ichef-rh-v217-planning-symbiosis"></script>

<script id="ichef-rh-v218-global-stability"></script>

<script id="ichef-rh-v222-pin-active"></script>

<script id="ichef-rh-v223-assistant-menu-colors"></script>

<script id="ichef-rh-v226-dashboard-target"></script>

<script id="ichef-rh-v227-dashboard-bugfix"></script>

<!-- V266: 2e feuille regroupée dans rh.css -->

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v228-dashboard-final"></script>

<!-- V266: 3e feuille regroupée dans rh.css -->
<meta id="ichef-rh-v230-staff-direct-fix-style" data-rh-v264-style-externalized="true">

<meta id="ichef-rh-v231-staff-click-style" data-rh-v264-style-externalized="true">

<meta id="ichef-rh-v232-staff-click-style" data-rh-v264-style-externalized="true">

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v232-staff-click-repaired"></script>

<script id="ichef-rh-v236-source-reelle-stable"></script>

<script id="ichef-rh-v240-marker"></script>

<script id="ichef-rh-v240-style-self-heal"></script>

<script id="ichef-rh-v240-individual-activation-fix"></script>


<!-- =========================================================
     iCHEF RH V245 — DOSSIER COLLABORATEUR CONNECTÉ
     - Bouton COMPLET / À COMPLÉTER connecté
     - Données RH + pièces du coffre sécurisé
     - Aucun document sensible persisté côté navigateur
     - Lecture seule ; modifications via Fiche Employé / Documents
     ========================================================= -->
<!-- V266: 4e feuille regroupée dans rh.css -->

<div class="modal" id="rh-v245-dossier-modal" aria-hidden="true">
  <div class="modal-content rh-v245-shell">
    <div class="rh-v245-head">
      <div>
        <div class="rh-v245-kicker">DOSSIER COLLABORATEUR</div>
        <h3 id="rh-v245-name">Collaborateur</h3>
        <small id="rh-v245-subtitle">Chargement du dossier…</small>
      </div>
      <div class="rh-v245-head-actions">
        <button type="button" class="btn-outline" id="rh-v245-edit-btn">OUVRIR LA FICHE</button>
        <button type="button" class="btn-outline" id="rh-v245-docs-btn">GÉRER LES DOCUMENTS</button>
        <button type="button" class="btn-outline" id="rh-v245-refresh-btn">ACTUALISER</button>
        <button type="button" class="btn-outline" id="rh-v245-close-btn">FERMER</button>
      </div>
    </div>
    <div class="rh-v245-body">
      <div class="rh-v245-summary">
        <div class="rh-v245-kpi"><small>État du dossier</small><strong id="rh-v245-kpi-state">—</strong></div>
        <div class="rh-v245-kpi"><small>Données manquantes</small><strong id="rh-v245-kpi-missing">—</strong></div>
        <div class="rh-v245-kpi"><small>Pièces enregistrées</small><strong id="rh-v245-kpi-docs">—</strong></div>
        <div class="rh-v245-kpi"><small>Référentiel</small><strong id="rh-v245-kpi-framework">—</strong></div>
      </div>

      <section class="rh-v245-section">
        <div class="rh-v245-section-head">
          <h4>À compléter maintenant</h4>
          <span id="rh-v245-critical-state" class="rh-v245-state info">ANALYSE</span>
        </div>
        <div id="rh-v245-missing-list" class="rh-v245-missing-list"></div>
      </section>

      <section class="rh-v245-section">
        <div class="rh-v245-section-head">
          <h4>Données du dossier RH</h4>
          <span class="rh-v245-state info">FICHE EMPLOYÉ</span>
        </div>
        <div id="rh-v245-profile-grid" class="rh-v245-grid"></div>
      </section>

      <section class="rh-v245-section">
        <div class="rh-v245-section-head">
          <h4>Pièces du coffre RH</h4>
          <span id="rh-v245-doc-state" class="rh-v245-state info">CHARGEMENT</span>
        </div>
        <div id="rh-v245-doc-status" class="rh-v245-doc-status">Connexion au coffre documentaire sécurisé…</div>
        <div id="rh-v245-doc-list" class="rh-v245-doc-list"></div>
      </section>

      <div class="rh-v245-note">
        Le statut « À compléter » reprend les données utilisées par le moteur RH légal existant.
        Le coffre documentaire est interrogé en lecture sécurisée avec la session Direction / Manager.
        Une pièce non chargée n’est pas automatiquement qualifiée d’obligation légale : iCHEF distingue
        les données indispensables au moteur des documents à conserver selon la situation du salarié et le pays.
      </div>
    </div>
  </div>
</div>

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v245-dossier-collaborateur-script"></script>


<!-- V266: 5e feuille regroupée dans rh.css -->

<div class="modal" id="rh-v246-alert-modal" aria-hidden="true">
  <div class="modal-content rh-v246-shell">
    <div class="rh-v246-head">
      <div><div class="rh-v246-kicker">CENTRE DES ALERTES RH</div><h3>Alertes légales & opérationnelles</h3></div>
      <div class="rh-v246-actions">
        <button type="button" id="rh-v246-refresh">ACTUALISER</button>
        <button type="button" class="primary" id="rh-v246-analyse">ANALYSER / CORRIGER</button>
        <button type="button" id="rh-v246-close">FERMER</button>
      </div>
    </div>
    <div class="rh-v246-body">
      <div class="rh-v246-summary">
        <div id="rh-v246-count" class="rh-v246-count">0</div>
        <div><strong id="rh-v246-summary-title">Aucune alerte prioritaire</strong><small>Les mêmes alertes que celles déjà calculées par le tableau de bord RH.</small></div>
      </div>
      <div id="rh-v246-alert-list"></div>
      <div class="rh-v246-note">Aucun compteur parallèle : la cloche, les pastilles rouges et cette fenêtre utilisent la même source RH.</div>
    </div>
  </div>
</div>

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v246-alerts-connected-script"></script>


<!-- =========================================================
     iCHEF RH V247 — PLANNING INDIVIDUEL SYNCHRONISÉ / MODIFIABLE
     Corrige le tableau vide dans le shell collaborateur.
     ========================================================= -->
<!-- V266: 6e feuille regroupée dans rh.css -->

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v247-individual-sync-script"></script>


<!-- V266: 7e feuille regroupée dans rh.css -->

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v248-profile-navigation-script"></script>


<!-- =========================================================
     iCHEF RH V249 — ACTIONS FEUILLES D'HEURES + PREUVES PHOTO
     ========================================================= -->
<!-- V266: 8e feuille regroupée dans rh.css -->

<div class="modal" id="rh-v249-proof-modal" aria-hidden="true">
  <div class="modal-content rh-v249-proof-shell">
    <div class="rh-v249-proof-head">
      <strong>PREUVE PHOTO DU POINTAGE</strong>
      <button type="button" id="rh-v249-proof-close">FERMER</button>
    </div>
    <div class="rh-v249-proof-stage">
      <img id="rh-v249-proof-image" alt="Preuve photo de pointage">
    </div>
    <div class="rh-v249-proof-note">
      Affichage temporaire uniquement. La photo n'est pas recopiée dans un autre stockage du navigateur.
    </div>
  </div>
</div>

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v249-timesheet-actions-script"></script>


<script id="ichef-rh-v250-freeze-guard"></script>


<!-- =========================================================
     iCHEF RH V251 — MENU LATÉRAL COMPLET / ADAPTATIF
     ========================================================= -->
<!-- V266: 9e feuille regroupée dans rh.css -->

<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v251-sidebar-complete-script"></script>



<!-- iCHEF RH V254 · Correctif contraste : assistance planning uniquement. -->
<!-- V266: 10e feuille regroupée dans rh.css -->


<!-- iCHEF RH V258 : Planning Premium = éditeur unique, RH = miroir officiel en lecture. -->
<meta id="ichef-rh-v258-premium-only-css" data-rh-v264-style-externalized="true">
<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v258-premium-only-script"></script>


<!-- iCHEF RH V259 · retrait des ANCIENS ÉCRANS PLANNING. Les fonctions de lecture RH sont maintenues. -->
<!-- V266: 11e feuille regroupée dans rh.css -->
<script type="application/json" data-merged="rh-modules-v266" id="ichef-rh-v259-premium-exclusive-script"></script>
<!-- V267 : aperçu officiel lecture seule / transition sécurisée sans quitter RH ; embarqué pour éviter les erreurs 404 -->
<style id="ichef-rh-v267-planning-mirror-css">
/* iCHEF RH V267 — Miroir mensuel lecture seule, Premium seul éditeur */
#ichef-v267-overlay{position:fixed;inset:0;z-index:2147482500;background:#f5f7f9;color:#15232d;display:none;font:500 14px/1.45 Inter,system-ui,Arial,sans-serif}
#ichef-v267-overlay.v267-open{display:flex;flex-direction:column}
#ichef-v267-overlay,#ichef-v267-overlay *{box-sizing:border-box}
#ichef-v267-overlay button,#ichef-v267-overlay select{font:inherit;cursor:pointer}
#ichef-v267-overlay button:focus-visible,#ichef-v267-overlay select:focus-visible{outline:3px solid #be914a;outline-offset:2px}
#ichef-v267-overlay .v267-head{padding:12px 20px;background:#fff;border-bottom:1px solid #dce3e9;display:flex;align-items:center;gap:14px;flex-wrap:wrap;flex:none}
#ichef-v267-overlay .v267-brand{font-size:21px;font-weight:900;letter-spacing:.035em}
#ichef-v267-overlay .v267-brand small{font-size:11px;color:#b48843;font-weight:800}
#ichef-v267-overlay .v267-label{color:#657685;font-size:12px}
#ichef-v267-overlay .v267-spacer{flex:1}
#ichef-v267-overlay .v267-btn{border:1px solid #cbd5dc;padding:10px 14px;border-radius:10px;background:#fff;color:#14212c;font-weight:780;min-height:42px}
#ichef-v267-overlay .v267-btn:hover{background:#f0f5f8}
#ichef-v267-overlay .v267-btn.v267-primary{background:#15232e;color:white;border-color:#15232e}
#ichef-v267-overlay .v267-btn.v267-gold{background:#d9ad59;color:#21190d;border-color:#d9ad59}
#ichef-v267-overlay .v267-content{padding:20px;flex:1;min-height:0;overflow:auto;}
#ichef-v267-overlay .v267-summary{display:flex;gap:12px;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap}
#ichef-v267-overlay .v267-summary h2{margin:0;font-size:22px;font-weight:850}
#ichef-v267-overlay .v267-summary p{margin:2px 0 0;color:#677b89;font-size:12px}
#ichef-v267-overlay .v267-month{display:flex;align-items:center;gap:8px}
#ichef-v267-overlay .v267-card{background:#fff;border:1px solid #dce3e9;border-radius:14px;overflow:hidden;box-shadow:0 8px 30px #0c22320a}
#ichef-v267-overlay .v267-scroll{overflow:auto;max-height:calc(100vh - 225px)}
#ichef-v267-overlay table{border-collapse:separate;border-spacing:0;width:max-content;min-width:100%;table-layout:fixed;font-size:11px}
#ichef-v267-overlay th,#ichef-v267-overlay td{border-right:1px solid #e8edf0;border-bottom:1px solid #e8edf0;padding:8px 5px;text-align:center;min-width:51px;white-space:nowrap}
#ichef-v267-overlay th{background:#f0f4f7;position:sticky;top:0;z-index:2;font-size:10px;color:#48616e}
#ichef-v267-overlay th.v267-name,#ichef-v267-overlay td.v267-name{position:sticky;left:0;z-index:3;text-align:left;min-width:170px;max-width:230px;padding-left:15px;background:white;font-weight:800}
#ichef-v267-overlay th.v267-name{z-index:4;background:#edf2f5}
#ichef-v267-overlay td.v267-free{color:#a6b1bc}
#ichef-v267-overlay td.v267-off{background:#eff0f3;color:#62717a}
#ichef-v267-overlay td.v267-work{background:#e0f5e8;color:#10532b;font-weight:780}
#ichef-v267-overlay td.v267-absence{background:#f9e6df;color:#944d32;font-weight:800}
#ichef-v267-overlay .v267-bottom{padding:12px 16px;color:#627482;background:#fff;border-top:1px solid #e5eaef;display:flex;gap:18px;flex-wrap:wrap;font-size:12px}
#ichef-v267-overlay .v267-state{font-weight:700;color:#1e6d5a}
#ichef-v267-overlay .v267-state.v267-error{color:#a43c3c}
#ichef-v267-overlay .v267-frame{display:none;flex:1;min-height:0;width:100%;border:0;background:#fff}
#ichef-v267-overlay.v267-editing .v267-content{display:none}
#ichef-v267-overlay.v267-editing .v267-frame{display:block}
#ichef-v267-overlay.v267-editing .v267-to-edit{display:none}
@media(max-width:800px){#ichef-v267-overlay .v267-head{padding:10px;gap:7px}#ichef-v267-overlay .v267-label{display:none}#ichef-v267-overlay .v267-brand{font-size:16px}#ichef-v267-overlay .v267-btn{padding:9px;font-size:12px}#ichef-v267-overlay .v267-content{padding:10px}#ichef-v267-overlay .v267-summary h2{font-size:17px}}

</style>
<script id="ichef-rh-v267-planning-mirror-js">
/* iCHEF RH V267 — miroir lecture seule / Premium éditeur unique
   Lit l'API protégée du Planning Premium avec un jeton signé existant.
   Ne conserve ni planning RH ni code PIN dans un cache local. */
(()=>{'use strict';
 const KEY='ichef_planning_premium_auth_v1';
 const DEVICE_KEY='ichef_planning_device_v1';
 const CHANNEL='ichef-planning-premium-events-v1';
 const BASE=(location.hostname==='localhost'||location.hostname==='127.0.0.1')?'http://localhost:10000':'https://tableau-system.onrender.com';
 const VALID_TENANT=/^[A-Za-z0-9_-]{2,80}$/;
 let view=null,frame=null,month=new Date().toISOString().slice(0,7),opened=false,editing=false,working=null;
 let lastRefresh=0,version=0,channel=null;
 function tenant(){const u=new URLSearchParams(location.search).get('tenantID');return String(u||localStorage.getItem('ichef_tenant_id')||'').trim();}
 function getDevice(){let id='';try{id=localStorage.getItem(DEVICE_KEY)||'';}catch(_){}
   if(!id){id=crypto.randomUUID?.()||'device_'+Date.now().toString(36);try{localStorage.setItem(DEVICE_KEY,id);}catch(_){}}return id;}
 function pin(){try{return typeof getRhDirectionAuthPin==='function'?String(getRhDirectionAuthPin()||'').trim():'';}catch(_){return '';}}
 function authSession(){try{const row=JSON.parse(sessionStorage.getItem(KEY)||'null');
   if(row&&row.tenant===tenant()&&row.device===getDevice()&&row.exp>Date.now()+15000&&typeof row.token==='string'&&row.token.length>32)return row;
 }catch(_){}return null;}
 async function fetchJSON(url,options={}){const ctrl=new AbortController();const id=setTimeout(()=>ctrl.abort(),12000);
   try{const resp=await fetch(BASE+url,{cache:'no-store',credentials:'include',signal:ctrl.signal,...options});
   const data=await resp.json().catch(()=>({}));if(!resp.ok||data.success===false){const e=new Error(data.error||'Erreur serveur HTTP '+resp.status);e.status=resp.status;throw e;}return data;
   }finally{clearTimeout(id);}}
 async function session(){const t=tenant();if(!VALID_TENANT.test(t))throw Error('Établissement inconnu. Reconnectez-vous dans RH.');
   const existing=authSession();if(existing)return existing;
   const raw=pin();if(!/^\d{4,12}$/.test(raw))throw Error('Validez votre accès Direction/RH pour consulter le planning.');
   const d=getDevice();const result=await fetchJSON('/api/rh/planning/session',{method:'POST',headers:{'Content-Type':'application/json','X-iCHEF-Tenant':t,'X-iCHEF-Device':d},body:JSON.stringify({tenantID:t,pin:raw,deviceId:d})});
   if(typeof result.accessToken!=='string'||!result.accessToken)throw Error('Session Planning non délivrée par le serveur.');
   const entry={tenant:t,device:d,token:result.accessToken,actor:result.actor||null,exp:Date.now()+Math.max(30,Math.min(7200,Number(result.expiresInSeconds||7200)))*1000-15000};
   try{sessionStorage.setItem(KEY,JSON.stringify(entry));}catch(_){}return entry;
 }
 function stamp(t){return new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});}
 function setState(s,error=false){if(!view)return;const el=view.querySelector('[data-v267="state"]');el.textContent=s;el.classList.toggle('v267-error',error);}
 function elt(tag,className,text){const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=text;return e;}
 function dayView(x){const v=x&&typeof x==='object'?x:{};const status=String(v.status||'');
  if(!status)return {short:'—',title:'Non planifié',cls:'v267-free'};
  const types={off:'REPOS',conge:'CP',maladie:'MAL',recup:'RÉCUP',ferie:'FÉRIÉ',formation:'FORM',accident_travail:'AT',absence_autorisee:'ABS',absence_injustifiee:'ABS',maternite:'MAT',paternite:'PAT',parental:'PAR',enfant_malade:'EFM',evenement_familial:'EVF',deces:'DEUIL',sans_solde:'S/SOLDE'};
  if(status==='off')return {short:'OFF',title:'Repos',cls:'v267-off'};
  if(types[status])return {short:types[status],title:types[status],cls:'v267-absence'};
  if(['present','off_soir','off_matin'].includes(status)){
   const s1=String(v.s1||'').trim(),s2=String(v.s2||'').trim();const label=[s1,s2].filter(Boolean).join(' / ');
   return {short:s1&&s2?'COUP':s1?'MAT':'SOIR',title:label||'Service',cls:'v267-work'};
  }return {short:'ABS',title:status.replace(/_/g,' '),cls:'v267-absence'};
 }
 function render(rows,timesheets){const target=view.querySelector('[data-v267="grid"]');target.textContent='';
   const y=Number(month.slice(0,4)),m=Number(month.slice(5,7)),numDays=new Date(y,m,0).getDate();
   const table=elt('table');table.setAttribute('aria-label','Planning officiel mensuel en lecture seule');
   const head=elt('thead'),tr=elt('tr');tr.append(elt('th','v267-name','Collaborateur'));
   for(let d=1;d<=numDays;d++){const th=elt('th','',String(d));const date=new Date(y,m-1,d);th.title=date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});tr.append(th);}head.append(tr);table.append(head);
   const body=elt('tbody'),all=timesheets?.[month]||{};
   for(const person of rows){const id=String(person.id||person.staffId||''),name=String(person.name||'Collaborateur');if(!id)continue;
     const row=elt('tr');row.append(elt('td','v267-name',name));const days=all[id]||{};
     for(let d=1;d<=numDays;d++){const cell=dayView(days[String(d)]??days[String(d).padStart(2,'0')]);const td=elt('td',cell.cls,cell.short);td.title=`${name} · ${d}/${m}/${y} · ${cell.title}`;row.append(td);}body.append(row);
   }if(!body.children.length){const row=elt('tr'),c=elt('td','','Aucun collaborateur disponible pour ce compte.');c.colSpan=numDays+1;row.append(c);body.append(row);}
   table.append(body);target.append(table);
   view.querySelector('[data-v267="month"]').textContent=new Date(y,m-1,1).toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
   view.querySelector('[data-v267="staff-count"]').textContent=rows.length+' collaborateurs';
 }
 async function refresh(force=false){if(!opened||editing||document.hidden&& !force)return;
   if(working)return working;if(!force&&Date.now()-lastRefresh<12000)return;
   const my=++version;setState('Mise à jour sécurisée…');working=(async()=>{try{const a=await session();
    const r=await fetchJSON('/api/rh/planning/premium/state?tenantID='+encodeURIComponent(a.tenant)+'&month='+month,{headers:{Authorization:'Bearer '+a.token,'X-iCHEF-Tenant':a.tenant,'X-iCHEF-Device':a.device,'Accept':'application/json'}});
    if(my!==version)return;render(Array.isArray(r.staff)?r.staff:[],r.timesheets||{});lastRefresh=Date.now();setState('Synchronisé avec Planning Premium · '+stamp(lastRefresh));
   }catch(e){if(e.status===401||e.status===403){try{sessionStorage.removeItem(KEY);}catch(_){}view?.querySelector('[data-v267="grid"]')?.replaceChildren(elt('p','', 'Session expirée : reconnectez-vous dans RH.'));}setState(e.message||'Connexion indisponible',true);}}
   )();try{await working;}finally{working=null;}}
 function addMonths(delta){const y=Number(month.slice(0,4)),m=Number(month.slice(5,7));const d=new Date(y,m-1+delta,1);month=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;version++;lastRefresh=0;if(working){void working.finally(()=>refresh(true));}else void refresh(true);}
 function close(){if(!view)return;editing=false;opened=false;version++;view.classList.remove('v267-open','v267-editing');frame?.removeAttribute('src');view.querySelector('[data-v267="grid"]').textContent='';document.body.style.removeProperty('overflow');}
 function show(){if(!view)create();opened=true;editing=false;view.classList.add('v267-open');view.classList.remove('v267-editing');document.body.style.overflow='hidden';view.querySelector('[data-v267="grid"]').replaceChildren(elt('p','', 'Chargement sécurisé du planning…'));lastRefresh=0;void refresh(true);}
 async function openEditor(){if(!view)create();opened=true;view.classList.add('v267-open');document.body.style.overflow='hidden';setState('Vérification des droits…');
   try{const a=await session();const uri=new URL('/planning-rh/',location.origin);uri.searchParams.set('tenantID',a.tenant);uri.searchParams.set('rhEmbedded','1');
     editing=true;view.classList.add('v267-editing');frame.src=uri.pathname+uri.search;
   }catch(e){editing=false;view.classList.remove('v267-editing');setState(e.message||'Authentification impossible.',true);}
 }
 function returnMirror(){if(!view)return;editing=false;view.classList.remove('v267-editing');frame.removeAttribute('src');lastRefresh=0;void refresh(true);}
 function create(){if(view)return;view=elt('section');view.id='ichef-v267-overlay';view.setAttribute('role','dialog');view.setAttribute('aria-label','Planning officiel RH');view.setAttribute('aria-modal','true');
   view.innerHTML=`<div class="v267-head"><div class="v267-brand">iCHEF <small>RH</small></div><div class="v267-label">PLANNING GÉNÉRAL · LECTURE SEULE</div><span class="v267-spacer"></span><button type="button" class="v267-btn v267-to-edit v267-gold" data-v267="edit">MODIFIER DANS PLANNING PREMIUM →</button><button type="button" class="v267-btn" data-v267="back">← REVENIR À LA VUE RH</button><button type="button" class="v267-btn" data-v267="close">FERMER</button></div><div class="v267-content"><div class="v267-summary"><div><h2>Planning officiel de l'équipe</h2><p>Copie en direct de TIMESHEETS_MASTER · Aucune modification possible depuis RH.</p></div><div class="v267-month"><button type="button" class="v267-btn" data-v267="prev" aria-label="Mois précédent">‹</button><strong data-v267="month">—</strong><button type="button" class="v267-btn" data-v267="next" aria-label="Mois suivant">›</button><button type="button" class="v267-btn" data-v267="refresh">↻</button></div></div><div class="v267-card"><div class="v267-scroll" data-v267="grid"><p style="padding:24px">Identification en cours…</p></div><div class="v267-bottom"><span data-v267="state" class="v267-state" aria-live="polite">En attente de connexion</span><span data-v267="staff-count"></span></div></div></div><iframe class="v267-frame" title="Planning Premium — édition officielle" referrerpolicy="same-origin" allow="" loading="eager"></iframe>`;
   document.body.append(view);frame=view.querySelector('iframe');
   view.querySelector('[data-v267="edit"]').addEventListener('click',()=>void openEditor());
   view.querySelector('[data-v267="back"]').addEventListener('click',()=>{if(editing)returnMirror();else close();});
   view.querySelector('[data-v267="close"]').addEventListener('click',close);
   view.querySelector('[data-v267="prev"]').addEventListener('click',()=>addMonths(-1));
   view.querySelector('[data-v267="next"]').addEventListener('click',()=>addMonths(1));
   view.querySelector('[data-v267="refresh"]').addEventListener('click',()=>{lastRefresh=0;void refresh(true);});
 }
 // V324 : le tableau de bord pouvait attendre indéfiniment : il appelait
 // ICHEF_RH_PREMIUM_MIRROR.refresh(), qui n'existait pas. On expose uniquement
 // la demande de session officielle déjà sécurisée (aucune validation locale).
 let ichefV324SessionPromise=null;
 async function ichefV324EnsureSession(){
   const existing=authSession();if(existing)return existing;
   if(ichefV324SessionPromise)return ichefV324SessionPromise;
   ichefV324SessionPromise=session();
   try{return await ichefV324SessionPromise;}
   finally{ichefV324SessionPromise=null;}
 }
 window.ICHEF_RH_PREMIUM_MIRROR=Object.freeze({refresh:ichefV324EnsureSession});
 window.iChefRhPlanningBridgeV267={openMirror:show,openEditor,close,refresh:()=>refresh(true)};
 // Intercepte uniquement les entrées Planning, avant les anciens listeners.
 document.addEventListener('click',event=>{
   const nav=event.target.closest?.('#rh-v226-sidebar [data-v226-nav="planning"], #rh-v236-side [data-v236-nav="planning"]');
   if(!nav)return;event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();window.iChefOpenPlanningRH();
 },true);
 window.addEventListener('message',event=>{
   if(event.origin!==location.origin||event.source!==frame?.contentWindow)return;
   if(!event.data||event.data.type!=='ICHEF_PREMIUM_RETURN_RH')return;
   returnMirror();
 });
 try{channel=new BroadcastChannel(CHANNEL);channel.onmessage=e=>{if(e?.data?.tenant===tenant()&&e.data.type==='PLANNING_CHANGED'){lastRefresh=0;void refresh(true);}};}catch(_){}
 window.addEventListener('focus',()=>{if(opened&&!editing)void refresh();});
 document.addEventListener('visibilitychange',()=>{if(opened&&!editing&&!document.hidden)void refresh();});
 setInterval(()=>{if(opened&&!editing&&!document.hidden)void refresh();},30000);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened&&!editing)close();});
})();

</script>
<script id="ichef-rh-features-v266" src="./rh-modules.js?v=338"></script>

<style id="ichef-rh-planning-integral-v279-style">
/* V278 — Tableau de bord : un seul planning officiel visible dans la page.
   Les anciens panneaux restent dans le DOM afin de préserver les fonctionnalités RH. */
#rh-v226-primary{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:12px!important;align-items:stretch!important}
#rh-v226-primary > .rh-v259-entry{display:none!important}
#rh-v226-primary > article.rh-v226-card:first-of-type{display:none!important}
#rh-v226-primary > .rh-v278-panel{display:block!important;grid-column:1/-1!important;min-width:0!important;background:#fff!important;color:#142333!important;border:1px solid #dde5e9!important;border-radius:16px!important;padding:16px!important;box-shadow:0 4px 16px rgba(17,34,51,.04);}
#rh-v278-panel,#rh-v278-panel *{box-sizing:border-box}
#rh-v278-panel{font:500 12px/1.35 Inter,Arial,sans-serif}
#rh-v278-panel button{cursor:pointer;font-family:inherit}
#rh-v278-panel .v278-header{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px}
#rh-v278-panel .v278-eyebrow{font-size:9px;font-weight:900;letter-spacing:1.2px;color:#56717a}
#rh-v278-panel .v278-headline{margin:3px 0 0;font-size:20px;font-weight:900;line-height:1.15;color:#0e1d2b}
#rh-v278-panel .v278-build{display:inline-block;font-size:9px;color:#248067;font-weight:900;padding:4px 7px;border:1px solid #c2e7d7;border-radius:7px;background:#effaf4;margin-left:8px;vertical-align:middle}
#rh-v278-panel .v278-open{border:1px solid #142333;border-radius:8px;background:#142333;color:#fff;padding:8px 13px;font-size:10px;font-weight:900;white-space:nowrap}
#rh-v278-panel .v278-tools{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:5px 0 9px}
#rh-v278-panel .v278-range{font-weight:900;color:#1b3543;min-width:155px}
#rh-v278-panel .v278-buttons{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
#rh-v278-panel .v278-buttons button{border:1px solid #d6e1e8;border-radius:8px;background:#fff;color:#263c4d;font-weight:850;min-height:32px;padding:6px 10px;font-size:11px}
#rh-v278-panel .v278-buttons button[aria-pressed="true"]{background:#15232e;border-color:#15232e;color:#fff}
#rh-v278-panel .v278-buttons button:hover{border-color:#c8a36a}
#rh-v278-panel .v278-scroll{overflow:auto;max-width:100%;max-height:325px;border:1px solid #dce5eb;border-radius:11px;scrollbar-gutter:stable;background:white}
#rh-v278-panel .v278-grid{border-spacing:0;border-collapse:separate;min-width:100%;width:max-content;table-layout:fixed;margin:0!important;font-size:11px}
#rh-v278-panel th,#rh-v278-panel td{padding:0!important;border-bottom:1px solid #e9eef1;border-right:1px solid #e9eef1;text-align:center;white-space:nowrap}
#rh-v278-panel thead th{position:sticky;top:0;z-index:3;background:#f1f5f7;color:#344f60;font-size:10px;padding:10px 5px!important;min-width:92px}
#rh-v278-panel .v278-person{position:sticky;left:0;z-index:4;background:#fff;min-width:170px;max-width:210px;width:185px;overflow:hidden;text-overflow:ellipsis;text-align:left;padding:8px 12px!important;font-weight:850;color:#192e3c;font-size:11px}
#rh-v278-panel thead .v278-person{background:#edf3f5;z-index:5}
/* V279 — Le nom ouvre la fiche RH, chaque case reste liée à l'éditeur Premium. */
#rh-v278-panel .v279-staff-open{display:block;width:100%;min-height:35px;text-align:left;border:0;background:transparent;color:inherit;font:inherit;font-weight:900;cursor:pointer;border-radius:6px;padding:5px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#rh-v278-panel .v279-staff-open:hover{background:#edf7f3;color:#086c57;text-decoration:underline;text-underline-offset:3px}
#rh-v278-panel .v279-staff-open:focus-visible{outline:2px solid #b28b3c;outline-offset:1px}
#rh-v278-panel .v278-cell{min-height:48px;min-width:91px;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px;border:0;border-radius:0;background:white;color:#2e4655;line-height:1.2}
#rh-v278-panel .v278-cell strong{font-size:10px;font-weight:900}
#rh-v278-panel .v278-cell small{font-size:9px;color:inherit;font-weight:700;white-space:pre-line}
#rh-v278-panel .v278-cell.work{background:#e3f6ea;color:#17543c}
#rh-v278-panel .v278-cell.off{background:#f0f2f5;color:#626e78}
#rh-v278-panel .v278-cell.abs{background:#fff0e7;color:#8a5036}
#rh-v278-panel .v278-cell.empty{color:#8896a2}
#rh-v278-panel .v278-cell:hover,#rh-v278-panel .v278-cell:focus-visible{outline:2px solid #ca9b45;outline-offset:-2px;filter:brightness(.97)}
#rh-v278-panel .v278-help{margin-top:8px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:#58707f;font-size:10px}
#rh-v278-panel .v278-state{font-weight:700}
#rh-v278-panel .v278-state.error{color:#b03c32}
#rh-v278-panel .v278-message{min-height:100px;padding:28px 16px;display:grid;place-items:center;text-align:center;font-size:12px;color:#52687a}
#rh-v278-panel .v278-message.error{color:#a83f36}
@media(max-width:760px){#rh-v278-panel .v278-headline{font-size:17px}#rh-v226-primary > .rh-v278-panel{padding:12px!important}#rh-v278-panel .v278-scroll{max-height:300px}#rh-v278-panel .v278-person{min-width:120px;width:125px;max-width:125px}#rh-v278-panel .v278-cell{min-width:80px}}
</style>
<script id="ichef-rh-planning-integral-v279-script">
(()=>{'use strict';
  if(window.__ICHEF_RH_PLANNING_INTEGRAL_V278__)return;
  window.__ICHEF_RH_PLANNING_INTEGRAL_V278__=true;
  // Le tableau de bord est une LECTURE de l'API Premium. Le clic bascule
  // vers l'éditeur Premium authentifié; aucune écriture RH parallèle.
  const AUTH='ichef_planning_premium_auth_v1',DEVICE='ichef_planning_device_v1',JUMP='ichef_rh_premium_jump_v1';
  const BASE=(['localhost','127.0.0.1'].includes(location.hostname))?'http://localhost:10000':'https://tableau-system.onrender.com';
  const $=id=>document.getElementById(id);
  const tenant=()=>String(new URLSearchParams(location.search).get('tenantID')||localStorage.getItem('ichef_tenant_id')||'').trim();
  const valid=/^[A-Za-z0-9_-]{2,80}$/;
  const dayISO=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const parseISO=s=>new Date(s+'T12:00:00');
  const plusDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
  const monday=d=>plusDays(d,-(d.getDay()+6)%7);
  const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let cursor=new Date();cursor.setHours(12,0,0,0);
  let mode='week',host=null,requestSerial=0,loading=false,rerun=false,lastSignature='',lastAt=0,lastResult=null;
  function auth(){try{const a=JSON.parse(sessionStorage.getItem(AUTH)||'null');
    const device=localStorage.getItem(DEVICE)||'';
    if(a&&a.tenant===tenant()&&a.device===device&&typeof a.token==='string'&&a.token.length>30&&Number(a.exp)>Date.now()+15000)
      return {token:a.token,device};
  }catch(_){}return null;}
  function dates(){
    if(mode==='day')return [new Date(cursor)];
    if(mode==='week'){const start=monday(cursor);return Array.from({length:7},(_,i)=>plusDays(start,i));}
    return Array.from({length:new Date(cursor.getFullYear(),cursor.getMonth()+1,0).getDate()},(_,i)=>new Date(cursor.getFullYear(),cursor.getMonth(),i+1,12));
  }
  function dateLabel(days){const a=days[0],b=days[days.length-1];
    if(mode==='month')return a.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
    if(mode==='day')return a.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
    return a.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+' – '+b.toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
  }
  function mount(){
    const root=$('rh-v226-primary');if(!root)return false;
    let panel=$('rh-v278-panel');
    if(!panel){
      panel=document.createElement('section');panel.id='rh-v278-panel';panel.className='rh-v278-panel';
      panel.setAttribute('aria-label','Planning officiel de l’équipe');
      panel.innerHTML=`<div class="v278-header"><div><div class="v278-eyebrow">PLANNING OFFICIEL · SOURCE UNIQUE <span class="v278-build">V279 · FICHES COLLABORATEURS</span></div><h2 class="v278-headline">Planning RH Premium</h2></div><button class="v278-open" type="button" data-v278="open">OUVRIR LE PLANNING COMPLET →</button></div><div class="v278-tools"><span class="v278-range">Planning en cours…</span><div class="v278-buttons"><button type="button" data-v278="prev" aria-label="Période précédente">‹</button><button type="button" data-v278="next" aria-label="Période suivante">›</button><button type="button" data-v278="day">Jour</button><button type="button" data-v278="week">Semaine</button><button type="button" data-v278="month">Mois</button><button type="button" data-v278="reload" title="Actualiser">↻</button></div></div><div class="v278-scroll"><div class="v278-message" role="status">Chargement de votre planning…</div></div><div class="v278-help"><span class="v278-state" role="status" aria-live="polite">Connexion à l’API Premium…</span><span>Cliquez sur un nom pour ouvrir sa fiche RH · sur une case pour modifier le jour dans Planning Premium.</span></div>`;
      root.prepend(panel);
      panel.addEventListener('click',e=>{
        const staffButton=e.target.closest('button[data-v279-staff-id]');
        if(staffButton){
          e.preventDefault();e.stopPropagation();
          openStaffProfile(staffButton.dataset.v279StaffId,staffButton.dataset.v279StaffName);
          return;
        }
        const cell=e.target.closest('button[data-v278-id]');
        if(cell){e.preventDefault();e.stopPropagation();navigate(cell.dataset.v278Id,cell.dataset.v278Date);return;}
        const b=e.target.closest('button[data-v278]');if(!b)return;
        const a=b.dataset.v278;
        if(a==='open')return openFull();
        if(a==='reload')return void load(true);
        if(['day','week','month'].includes(a)){mode=a;void load(true);return;}
        if(a==='prev'||a==='next'){const v=a==='prev'?-1:1;
          cursor=mode==='month'?new Date(cursor.getFullYear(),cursor.getMonth()+v,1,12):plusDays(cursor,v*(mode==='week'?7:1));void load(true);}
      });
    }
    host=panel;return true;
  }
  function message(text,error=false){if(!mount())return;
    host.querySelector('.v278-scroll').innerHTML='<div class="v278-message'+(error?' error':'')+'">'+safe(text)+'</div>';
    const state=host.querySelector('.v278-state');state.textContent=error?'Synchronisation indisponible':'En attente de session autorisée';state.classList.toggle('error',error);
  }
  function openFull(){const t=tenant();if(!valid.test(t))return message('Établissement non reconnu.',true);
    void window.iChefOpenPlanningRH();
  }
  function navigate(id,date){const t=tenant();if(!valid.test(t)||!auth())return message('Session RH expirée : reconnectez-vous pour modifier le planning.',true);
    if(!id||!/^\d{4}-\d{2}-\d{2}$/.test(date))return;
    try{sessionStorage.setItem(JUMP,JSON.stringify({tenant:t,staffId:id,date,created:Date.now()}));}
    catch(_){return message('Stockage de session indisponible : ouvrez le planning complet.',true);}
    void window.iChefOpenPlanningRH({jump:true});
  }
  // V279 : les identifiants Premium et RH sont résolus avant toute navigation.
  // Aucun PIN n'est exposé dans l'URL ou le tableau, et aucune donnée n'est écrite.
  function openStaffProfile(premiumId,premiumName){
    const info=(text)=>{
      const state=host?.querySelector('.v278-state');
      if(state){state.textContent=text;state.classList.add('error');}
    };
    let directory=[];
    try{directory=typeof getDir==='function'?getDir():[];}catch(error){
      console.warn('[iCHEF RH V279] Annuaire RH indisponible',error);
    }
    if(!Array.isArray(directory)||!directory.length){
      info('Annuaire RH indisponible : ouvrez la section Équipe et vérifiez votre connexion.');
      return false;
    }
    const matches=directory.filter(x=>x&&String(x.id)===String(premiumId));
    let staff=matches.length===1?matches[0]:null;
    // Fallback UNIQUEMENT sur un nom strictement unique, pour éviter d'ouvrir une autre fiche.
    if(!staff){
      const normalized=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim().toLocaleLowerCase('fr');
      const byName=directory.filter(x=>x&&normalized(x.name)===normalized(premiumName));
      if(byName.length===1)staff=byName[0];
    }
    if(!staff){
      info('Fiche RH introuvable ou nom ambigu : vérifiez la synchronisation du collaborateur dans Équipe.');
      return false;
    }
    try{
      // Réutilise le chemin de navigation RH existant : écran individuel, KPI et planning.
      const existing=window.iChefOpenStaffPlanningFromDashboardV232||window.ICHEF_RH_V232?.openStaffPlanning;
      if(typeof existing==='function' && existing(staff.id)===true)return true;
      if(typeof window.openInterface==='function' && typeof window.selectStaff==='function'){
        window.openInterface('hr');
        requestAnimationFrame(()=>{
          const selected=window.selectStaff(staff.id);
          if(selected===false){info('Impossible d’ouvrir la fiche RH sélectionnée.');return;}
          window.__ICHEF_V239_SELECTED_STAFF_ID__=String(staff.id);
          try{window.ICHEF_RH_V236?.updateIndividual?.();}catch(_){ }
        });
        return true;
      }
      // Dernière solution : ouvrir la vraie fiche RH déjà protégée par la session Direction.
      if(typeof window.openStaffModal==='function' && staff.id){
        window.openStaffModal(staff.id);
        return true;
      }
      info('Ouverture de la fiche RH indisponible : rechargez le module RH.');
      return false;
    }catch(error){
      console.warn('[iCHEF RH V279] Ouverture de la fiche',error);
      info('Impossible d’ouvrir la fiche du collaborateur.');
      return false;
    }
  }
  // V318 : navigation depuis le nom du collaborateur dans Planning Premium.
  // Résolution via l'annuaire RH existant + contrôle de la session active.
  const V318_KEY='ichef_rh_open_profile_v318';
  const v318Read=()=>{try{
    const raw=sessionStorage.getItem(V318_KEY);if(!raw)return null;
    const data=JSON.parse(raw);
    if(!data || data.type!=='ICHEF_RH_OPEN_STAFF_PROFILE_V318' ||
       data.tenantID!==tenant() || !valid.test(tenant()) ||
       !Number.isFinite(Number(data.at)) || Date.now()-Number(data.at)>60000 ||
       Date.now()<Number(data.at)-5000 ||
       typeof data.staffId!=='string' || data.staffId.length>160 ||
       typeof data.staffName!=='string' || data.staffName.length>180){
      sessionStorage.removeItem(V318_KEY);return null;
    }
    return data;
  }catch(_){try{sessionStorage.removeItem(V318_KEY);}catch(_){}return null;}};
  function v318Open(data){
    if(!data || !auth())return false;
    const result=openStaffProfile(data.staffId,data.staffName);
    return result===true;
  }
  function v318ConsumeIncoming(){
    const data=v318Read();if(!data)return;
    let attempts=0;
    const probe=()=>{
      if(v318Read()===null)return;
      // Les données RH peuvent arriver après DOMContentLoaded; pas de faux clic.
      let dir=[];try{dir=typeof getDir==='function'?getDir():[];}catch(_){}
      if(auth() && Array.isArray(dir) && dir.length){
        try{sessionStorage.removeItem(V318_KEY);}catch(_){}
        v318Open(data);return;
      }
      if(++attempts<16)setTimeout(probe,350);
      else {try{sessionStorage.removeItem(V318_KEY);}catch(_){}console.warn('[iCHEF RH V318] Fiche non ouverte : session ou annuaire indisponible.');}
    };
    probe();
  }
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin || !event.data ||
       event.data.type!=='ICHEF_RH_OPEN_STAFF_PROFILE_V318')return;
    const iframe=document.querySelector('#ichef-v267-overlay iframe.v267-frame');
    if(!iframe || event.source!==iframe.contentWindow ||
       event.data.tenantID!==tenant() || !auth())return;
    if(typeof event.data.staffId!=='string'||event.data.staffId.length>160||
       typeof event.data.staffName!=='string'||event.data.staffName.length>180)return;
    // Ferme seulement l'éditeur du planning, sans déconnexion.
    try{window.iChefRhPlanningBridgeV267?.close?.();}catch(_){}
    v318Open(event.data);
  });
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',v318ConsumeIncoming,{once:true});
  else v318ConsumeIncoming();
  function label(v){const s=String(v?.status||'');if(!s)return {kind:'empty',name:'+',hours:''};
    if(['present','off_matin','off_soir'].includes(s)){
      const x=[v.s1,v.s2].filter(Boolean).map(z=>String(z).replace(/-(?=\d{2}:\d{2}$)/,'–'));
      return {kind:'work',name:x.length===2?'COUPURE':'SERVICE',hours:x.join(' / ')};
    }
    if(s==='off')return {kind:'off',name:'REPOS',hours:''};
    const names={conge:'CP',maladie:'MAL',recup:'RÉCUP',ferie:'FÉRIÉ',formation:'FORM',absence_autorisee:'ABS',absence_injustifiee:'ABS',accident_travail:'AT',maternite:'MAT',paternite:'PAT',parental:'PAR',enfant_malade:'ENF',evenement_familial:'ÉVÉN',deces:'DEUIL',sans_solde:'SANS SOLDE'};
    return {kind:'abs',name:names[s]||'ABSENCE',hours:''};
  }
  function render(ds,results){if(!host)return;
    const monthly=new Map(results.map(r=>[r.__month,r]));const first=results[0];
    host.querySelector('.v278-range').textContent=dateLabel(ds);
    for(const b of host.querySelectorAll('[data-v278="day"],[data-v278="week"],[data-v278="month"]'))b.setAttribute('aria-pressed',String(b.dataset.v278===mode));
    let html='<table class="v278-grid" aria-label="Planning RH Premium, cliquer sur une case pour ouvrir l’édition"><thead><tr><th class="v278-person">Collaborateur</th>';
    for(const d of ds)html+='<th title="'+safe(d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+'">'+safe(d.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric'}))+'</th>';
    html+='</tr></thead><tbody>';
    for(const p of first.staff){if(p?.id===undefined||p?.id===null)continue;
      const id=String(p.id),name=String(p.name||'Collaborateur');
      html+='<tr><th scope="row" class="v278-person"><button type="button" class="v279-staff-open" data-v279-staff-id="'+safe(id)+'" data-v279-staff-name="'+safe(name)+'" title="'+safe('Ouvrir la fiche RH de '+name)+'" aria-label="'+safe('Ouvrir la fiche RH de '+name)+'">'+safe(name)+'</button></th>';
      for(const d of ds){const date=dayISO(d),mm=date.slice(0,7),r=monthly.get(mm),bucket=r?.timesheets?.[mm]?.[id],v=bucket?.[String(d.getDate())]||bucket?.[String(d.getDate()).padStart(2,'0')];
        const l=label(v),hint=name+' · '+date+' · '+l.name+(l.hours?' '+l.hours:'');
        html+='<td><button type="button" class="v278-cell '+l.kind+'" data-v278-id="'+safe(id)+'" data-v278-date="'+date+'" aria-label="'+safe('Modifier '+hint)+'" title="'+safe(hint)+'"><strong>'+safe(l.name)+'</strong>'+(l.hours?'<small>'+safe(l.hours)+'</small>':'')+'</button></td>';
      }
      html+='</tr>';
    }
    if(!first.staff.length)html+='<tr><td colspan="'+(ds.length+1)+'">Aucun collaborateur dans ce planning.</td></tr>';
    html+='</tbody></table>';
    host.querySelector('.v278-scroll').innerHTML=html;
    const status=host.querySelector('.v278-state');status.classList.remove('error');status.textContent='✓ Planning officiel synchronisé · '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  }
  async function load(force=false){
    if(!mount()||document.hidden)return;
    const ds=dates(),signature=mode+':'+dayISO(ds[0])+':'+dayISO(ds[ds.length-1]);
    if(loading){if(force)rerun=true;return;}
    if(!force&&signature===lastSignature&&Date.now()-lastAt<25000)return;
    const t=tenant();if(!valid.test(t)){message('Connectez-vous à votre établissement pour afficher le planning.',true);return;}
    host.querySelector('.v278-range').textContent=dateLabel(ds);
    let a=auth();
    if(!a){
      const status=host.querySelector('.v278-state');
      if(status)status.textContent='Vérification sécurisée de votre accès Planning Premium…';
      try{
        const connector=window.ICHEF_RH_PREMIUM_MIRROR;
        if(!connector||typeof connector.refresh!=='function')throw Error('Connecteur Planning Premium non chargé. Actualisez la page.');
        await connector.refresh();
      }catch(e){
        const reason=String(e?.message||'Session RH indisponible');
        message('Accès au planning : '+reason+' Cliquez sur ↻ pour réessayer.',true);
        return;
      }
      a=auth();
    }
    if(!a){message('Session Planning Premium non délivrée. Reconnectez-vous en Direction/RH, puis cliquez sur ↻.',true);return;}
    const stamp=++requestSerial;loading=true;
    host.querySelector('.v278-range').textContent=dateLabel(ds);
    host.querySelector('.v278-state').textContent='Chargement des horaires officiels…';
    try{
      const months=[...new Set(ds.map(d=>dayISO(d).slice(0,7)))];
      const res=await Promise.all(months.map(async mm=>{
        const c=new AbortController(),to=setTimeout(()=>c.abort(),12500);
        try{const response=await fetch(BASE+'/api/rh/planning/premium/state?tenantID='+encodeURIComponent(t)+'&month='+mm,{credentials:'include',cache:'no-store',signal:c.signal,headers:{Authorization:'Bearer '+a.token,'X-iCHEF-Device':a.device,'X-iCHEF-Tenant':t,'Accept':'application/json'}});
          const data=await response.json().catch(()=>({}));
          if(!response.ok||data.success===false)throw new Error(data.error||'HTTP '+response.status);
          if(data.tenantID!==t||!Array.isArray(data.staff)||!data.timesheets||typeof data.timesheets!=='object')throw Error('Réponse serveur non vérifiée.');
          return {...data,__month:mm};
        }finally{clearTimeout(to);}
      }));
      if(stamp===requestSerial){render(ds,res);lastAt=Date.now();lastSignature=signature;lastResult=res;}
    }catch(e){if(stamp===requestSerial)message('Lecture du planning indisponible : '+String(e?.message||'vérifiez le serveur'),true);}
    finally{loading=false;if(rerun){rerun=false;void load(true);}}
  }
  // L'ancienne carte est générée dynamiquement par rh-modules.js.
  // Initialiser l'affichage dès que son conteneur existe, même si V259 arrive après.
  function start(){if(mount())void load(true);else{
      let count=0;const timer=setInterval(()=>{count++;if(mount()){clearInterval(timer);void load(true);}else if(count>60)clearInterval(timer);},500);
    }
    window.addEventListener('focus',()=>void load(true));
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)void load(true);});
    document.addEventListener('ichef:premium:rh-synced',()=>void load(true));
    window.addEventListener('pageshow',()=>void load(true));
    try{const bc=new BroadcastChannel('ichef-planning-premium-events-v1');bc.onmessage=e=>{if(e.data?.type==='PLANNING_CHANGED'&&e.data.tenant===tenant())void load(true);};}catch(_){}
    setInterval(()=>{if(!document.hidden)void load(false);},10000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
</script>

<!-- iCHEF RH V280 · invitations collaborateurs par Direction / RH autorisés
     Ajout autonome: aucune modification des PIN, sessions RH, planning ou synchronisation. -->
<style id="ichef-rh-staff-invites-v280-style">
.rh-v280-from-staff{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin:10px 0 16px}
.rh-v280-from-staff small{flex:1 1 230px;font-size:.75rem;color:var(--text-muted,#95a6af);line-height:1.45}
#rh-staff-invites-v280[hidden]{display:none!important}
#rh-staff-invites-v280{position:fixed;inset:0;z-index:2147482600;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Inter,system-ui,sans-serif;color:#eef2f5}
#rh-staff-invites-v280 *{box-sizing:border-box}
.rh-v280-panel{width:min(850px,100%);max-height:min(91vh,900px);overflow:auto;border:1px solid #47525c;border-radius:20px;background:#111a22;box-shadow:0 32px 75px #000b}
.rh-v280-head{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;padding:23px;border-bottom:1px solid #34414c}
.rh-v280-kicker{font-size:.69rem;color:#d8b974;letter-spacing:1.5px;font-weight:900}
.rh-v280-head h2{font-size:1.35rem;color:#fff;margin:7px 0}
.rh-v280-head p{font-size:.82rem;color:#acbac4;margin:0;line-height:1.45}
.rh-v280-body{padding:20px 23px 26px}
.rh-v280-tools{display:flex;gap:9px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
.rh-v280-tools input{background:#070e15;color:#fff;min-height:43px;flex:1 1 220px;border:1px solid #49535e;border-radius:10px;padding:8px 13px;min-width:0;font:inherit}
.rh-v280-btn{background:#d9b366;color:#141414;border:0;border-radius:10px;padding:11px 13px;font-size:.78rem;min-height:42px;cursor:pointer;font-weight:900}
.rh-v280-btn.secondary{background:#283541;border:1px solid #5a6771;color:#fff}
.rh-v280-btn:disabled{opacity:.55;cursor:not-allowed}
.rh-v280-link{display:block;margin-bottom:16px;background:#152632;border:1px solid #2e5564;border-radius:10px;padding:12px;color:#dae7ec;font-size:.79rem;line-height:1.5}
.rh-v280-link a{color:#9fd5ee;text-decoration:underline;overflow-wrap:anywhere}
.rh-v280-msg{font-size:.82rem;min-height:26px;line-height:1.45;color:#bed0d7;margin:8px 0}
.rh-v280-msg.error{color:#ffafaf}.rh-v280-msg.success{color:#8fdfb8}.rh-v280-msg.warning{color:#f2ca79}
.rh-v280-rows{display:grid;gap:8px;max-height:52vh;overflow-y:auto}
.rh-v280-row{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;border:1px solid #31414c;border-radius:12px;background:#0c141b;padding:12px 14px}
.rh-v280-person{flex:1 1 240px;min-width:0}
.rh-v280-person strong{display:block;font-size:.89rem;overflow-wrap:anywhere}
.rh-v280-person small{display:block;font-size:.74rem;color:#adbac4;line-height:1.5;overflow-wrap:anywhere}
.rh-v280-status{font-size:.67rem;font-weight:900;color:#cdd5db;background:#1d2c37;border:1px solid #435365;border-radius:999px;padding:7px 9px}
.rh-v280-status.active{color:#7ce0b2;border-color:#356c54}.rh-v280-status.pending{color:#efd08a;border-color:#7b6944}
@media(max-width:650px){.rh-v280-panel{max-height:95dvh}.rh-v280-head,.rh-v280-body{padding:15px}.rh-v280-btn{flex:0 0 auto}.rh-v280-row .rh-v280-btn{width:100%}}
</style>
<div id="rh-staff-invites-v280" hidden role="dialog" aria-modal="true" aria-labelledby="rh-v280-title">
 <div class="rh-v280-panel">
  <div class="rh-v280-head"><div><div class="rh-v280-kicker">ICHEF RH · ACCÈS COLLABORATEURS</div>
   <h2 id="rh-v280-title">Invitations iCHEF Staff</h2>
   <p>Invitez vos collaborateurs directement depuis les RH. Seuls les responsables autorisés peuvent envoyer les e-mails.</p>
  </div><button type="button" class="rh-v280-btn secondary" id="rh-v280-close">FERMER</button></div>
  <div class="rh-v280-body">
   <div class="rh-v280-link"><strong>Installation sur le téléphone</strong> · <a href="https://os.ichef.ch/installer-staff.html" target="_blank" rel="noopener noreferrer">os.ichef.ch/installer-staff.html ↗</a><br>
   Le collaborateur recevra son invitation personnelle par e-mail. L'adresse d'installation est publique ; le code d'activation, lui, reste privé.</div>
   <div class="rh-v280-tools"><input type="search" id="rh-v280-search" placeholder="Rechercher un collaborateur..." aria-label="Rechercher un collaborateur"><button class="rh-v280-btn secondary" type="button" id="rh-v280-refresh">ACTUALISER</button></div>
   <div id="rh-v280-status" class="rh-v280-msg" role="status" aria-live="polite">Connexion sécurisée en attente…</div>
   <div id="rh-v280-list" class="rh-v280-rows"></div>
  </div>
 </div>
</div>
<script id="ichef-rh-invitations-v280">
(() => {
 'use strict';
 const INSTALL_URL='https://os.ichef.ch/installer-staff.html';
 const modal=document.getElementById('rh-staff-invites-v280');
 if(!modal)return;
 const list=modal.querySelector('#rh-v280-list');
 const status=modal.querySelector('#rh-v280-status');
 const search=modal.querySelector('#rh-v280-search');
 const refresh=modal.querySelector('#rh-v280-refresh');
 const close=modal.querySelector('#rh-v280-close');
 let rows=[],emailConfigured=true,busy=false,token='',tokenExpires=0,needsReview=false;
 const SYNC_CHANNEL='ichef-staff-invitations-v1';
 let syncChannel=null;
 function tenant(){return String((typeof tenantID_JS!=='undefined'?tenantID_JS:'')||'').trim();}
 function server(){return String((typeof SERVER_URL_JS!=='undefined'?SERVER_URL_JS:'https://tableau-system.onrender.com')).replace(/\/$/,'');}
 function device(){return String((typeof RH_DEVICE_ID!=='undefined'?RH_DEVICE_ID:localStorage.getItem('ichef_device_id'))||'').trim();}
 function pin(){return String(typeof getRhDirectionAuthPin==='function'?(getRhDirectionAuthPin()||''):'').trim();}
 function authorizedView(){
   // Le PIN RH n'existe qu'après vérification Direction côté serveur,
   // même lorsque la fiche Équipe est ouverte et que le hub est masqué.
   // Le backend revérifie systématiquement les droits pour chaque action.
   return /^\d{4,12}$/.test(pin());
 }
 function msg(text='',kind=''){status.textContent=String(text);status.className='rh-v280-msg'+(kind?' '+kind:'');}
 function button(text,kind=''){const b=document.createElement('button');b.type='button';b.className='rh-v280-btn'+(kind?' '+kind:'');b.textContent=text;return b;}
 async function json(url,init={},timeout=18000){
   const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),timeout);
   try{
     const r=await fetch(server()+url,{...init,cache:'no-store',credentials:'omit',signal:ctrl.signal});
     const d=await r.json().catch(()=>({}));
     if(!r.ok||d.success!==true){const e=new Error(d.error||('Serveur iCHEF : HTTP '+r.status));e.status=r.status;throw e;}
     return d;
   }catch(e){if(e.name==='AbortError')throw Error('Le serveur iCHEF ne répond pas. Vérifiez la connexion.');throw e;}
   finally{clearTimeout(timer);}
 }
 async function ensureSession(){
   if(!authorizedView())throw Error('Accès Direction / RH non actif. Reconnectez-vous avec votre PIN.');
   if(token&&Date.now()<tokenExpires-45000)return token;
   token='';tokenExpires=0;
   const t=tenant(),d=device();
   if(!t||!d)throw Error('Établissement ou appareil non identifié.');
   const session=await json('/api/rh/documents/session',{
     method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-iCHEF-Tenant':t,'X-iCHEF-Device':d},
     body:JSON.stringify({tenantID:t,pin:pin(),deviceId:d})
   });
   if(!session.accessToken)throw Error('Le serveur n’a pas délivré la session RH sécurisée.');
   token=session.accessToken;tokenExpires=Date.now()+Math.min(2*3600,Math.max(60,Number(session.expiresInSeconds||7200)))*1000;
   return token;
 }
 async function api(path,method='GET',body=null,timeout=18000){
   const bearer=await ensureSession();
   if(!authorizedView())throw Error('Session RH terminée.');
   const headers={'Accept':'application/json','Authorization':'Bearer '+bearer,'X-iCHEF-Tenant':tenant(),'X-iCHEF-Device':device()};
   if(body!==null)headers['Content-Type']='application/json';
   return json(path,{method,headers,body:body===null?undefined:JSON.stringify(body)},timeout);
 }
 function render(){
   list.replaceChildren();
   const q=search.value.toLocaleLowerCase('fr').trim();
   const visible=rows.filter(r=>(String(r.name||'')+' '+String(r.role||'')).toLocaleLowerCase('fr').includes(q));
   if(!visible.length){const p=document.createElement('p');p.textContent=q?'Aucun collaborateur trouvé.':'Aucun collaborateur disponible.';list.append(p);return;}
   for(const row of visible){
     const box=document.createElement('div');box.className='rh-v280-row';
     const person=document.createElement('div');person.className='rh-v280-person';
     const name=document.createElement('strong');name.textContent=row.name||'Collaborateur';
     const sub=document.createElement('small');sub.textContent=[row.role||'Personnel',row.maskedEmail||(row.emailReady?'E-mail enregistré':'E-MAIL RH MANQUANT')].join(' · ');
     person.append(name,sub);
     const state=document.createElement('span');state.className='rh-v280-status'+(row.status==='ACTIVÉ'?' active':row.status==='EN_ATTENTE'?' pending':'');state.textContent=String(row.status||'NON_ACTIVÉ').replace('_',' ');
     const label=!row.emailReady?'E-MAIL MANQUANT':row.status==='EN_ATTENTE'?'RENVOYER UNE INVITATION':row.status==='ACTIVÉ'?'INVITER UN APPAREIL':'ENVOYER UNE INVITATION';
     const send=button(label);send.disabled=busy||!row.emailReady||emailConfigured===false||needsReview;
     send.addEventListener('click',()=>void sendInvitation(row));
     box.append(person,state,send);list.append(box);
   }
 }
 async function load({silent=false}={}){
   if(busy||modal.hidden)return;
   if(silent&&document.visibilityState==='hidden')return;
   busy=true;
   if(!silent){msg('Chargement sécurisé des collaborateurs…');render();}
   try{
     const d=await api('/api/staff/activation/admin/staff');
     rows=Array.isArray(d.staff)?d.staff:[];
     emailConfigured=d.activationEmailConfigured!==false;
     if(!silent){
       if(needsReview){
         msg('Un envoi précédent n’est pas confirmé. Vérifiez l’e-mail avant de relancer une invitation.','warning');
       }else{
         msg(emailConfigured?'Liste synchronisée avec Administration. Choisissez un collaborateur.':'Service e-mail du serveur non configuré.',emailConfigured?'':'error');
       }
     }
   }catch(e){
     // Sur un rafraîchissement silencieux, conserver la liste affichée si le réseau coupe.
     if(!silent){rows=[];msg('Invitations indisponibles : '+e.message,'error');}
   }finally{busy=false;render();}
 }
 async function sendInvitation(row){
   if(busy||needsReview||!row?.id||!row.emailReady||emailConfigured===false)return;
   if(row.status==='EN_ATTENTE'&&!confirm('Une invitation existe déjà. Un renvoi est-il vraiment nécessaire ?'))return;
   if(row.status==='ACTIVÉ'&&!confirm('Ce collaborateur a déjà un accès. Envoyer une invitation pour un nouvel appareil ?'))return;
   busy=true;render();msg('Envoi sécurisé de l’invitation individuelle…');
   try{
     const sent=await api('/api/staff/activation/manager/invite','POST',{staffId:String(row.id)},55000);
     if(sent.sent!==true&&sent.status!=='ALREADY_SENT')throw Error('Envoi non confirmé.');
     const masked=sent.maskedEmail||row.maskedEmail||'l’adresse RH enregistrée';
     msg(sent.status==='ALREADY_SENT'
       ? '✓ Invitation déjà envoyée récemment à '+masked+'. Vérifiez la boîte e-mail avant un renvoi.'
       : '✓ Invitation envoyée à '+masked+'. Le message contient les boutons INSTALLER ICHEF STAFF et ACTIVER MON COMPTE.','success');
     // Statut confirmé exclusivement par le serveur commun RH/Admin.
     announce();
   }catch(e){
     msg(e.message+' Si l’envoi est incertain, vérifiez la boîte e-mail avant de réessayer.','error');
     needsReview=e.status===503;
   }finally{
     busy=false;render();
     // Après tout envoi, relire l'état réel plutôt que forcer EN_ATTENTE localement.
     if(!modal.hidden)void load({silent:true});
   }
 }
 async function open(){
   if(!authorizedView()){
     alert('Ouvrez d’abord l’espace Direction / RH avec un PIN autorisé.');return;
   }
   modal.hidden=false;
   search.value='';
   await load();
 }
 function dismiss(){
   if(busy)return;
   modal.hidden=true;token='';tokenExpires=0;rows=[];needsReview=false;list.replaceChildren();msg('');
 }
 // Les deux interfaces lisent la même API et le même établissement.
 function announce(){
   try{syncChannel?.postMessage({tenant:tenant(),type:'changed'});}catch(_){}
 }
 function liveRefresh(){
   if(modal.hidden||busy||document.visibilityState==='hidden')return;
   void load({silent:true});
 }
 try{
   if('BroadcastChannel' in window){
     syncChannel=new BroadcastChannel(SYNC_CHANNEL);
     syncChannel.addEventListener('message',e=>{
       if(e.data?.type==='changed' && e.data.tenant===tenant())liveRefresh();
     });
   }
 }catch(_){syncChannel=null;}
 // Le polling léger permet la synchronisation entre PC/téléphones distincts.
 window.setInterval(liveRefresh,20000);
 window.addEventListener('focus',liveRefresh);
 document.addEventListener('visibilitychange',()=>{
   if(document.visibilityState==='visible')liveRefresh();
 });
 window.openRhStaffInvitesV280=open;
 refresh.addEventListener('click',()=>void load());
 search.addEventListener('input',render);
 close.addEventListener('click',dismiss);
 modal.addEventListener('click',e=>{if(e.target===modal)dismiss();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)dismiss();});
 // Pas de stockage de jeton ni de PIN : fermeture explicite ou déconnexion purge la session locale.
 const logout=document.querySelector('.rh-cockpit-logout');
 logout?.addEventListener('click',()=>{if(!busy)dismiss();},{capture:true});
})();
</script>


<!-- iCHEF RH V282 : fiche collaborateur / planning individuel, LECTURE SEULE. -->
<style id="ichef-rh-v282-profile-fix">
/* Éviter la grande carte « Planning officiel » avant l'identité du salarié. */
#hr-interface.rh-v236-individual-mode #rh-v236-content > .rh-v259-entry{display:none!important}
#rh-v282-personal{background:#fff;color:#182a37;border:1px solid #dfe6eb;border-radius:14px;min-width:0;margin:8px 0 14px;padding:13px 15px;font-family:Inter,system-ui,Arial,sans-serif}
#rh-v282-personal[hidden]{display:none!important}
#rh-v282-personal .v282-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:11px}
#rh-v282-personal h2{font-size:15px;line-height:1.25;margin:0;color:#142c3b;font-weight:850}
#rh-v282-personal .v282-small{font-size:10px;line-height:1.5;color:#667b88;margin:3px 0 0}
#rh-v282-personal .v282-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#rh-v282-personal .v282-actions button{border:1px solid #cbdbe3;border-radius:8px;background:#fff;color:#213744;padding:7px 11px;font-size:11px;min-height:34px;font-weight:750;cursor:pointer}
#rh-v282-personal #rh-v282-open{color:#fff;background:#142d3b;border-color:#142d3b}
#rh-v282-personal #rh-v282-state{margin:4px 0 9px;font-size:11px;color:#476477;min-height:16px;line-height:1.4}
#rh-v282-personal #rh-v282-state.v282-error{color:#a64743}
#rh-v282-personal .v282-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;min-width:0}
#rh-v282-personal .v282-wday{text-align:center;font-size:10px;font-weight:850;color:#667784;padding:4px}
#rh-v282-personal .v282-day{border:1px solid #e4eaf0;min-width:0;border-radius:8px;background:#f8fafb;padding:6px;min-height:48px;display:flex;flex-direction:column;gap:3px}
#rh-v282-personal .v282-day.today{border-color:#98bcca}
#rh-v282-personal .v282-day.blank{background:transparent;border:0}
#rh-v282-personal .v282-day strong{font-size:11px}
#rh-v282-personal .v282-day .v282-label{font-size:9px;line-height:1.15;font-weight:760;overflow-wrap:anywhere}
#rh-v282-personal .v282-day .v282-hours{font-size:9px;line-height:1.15;white-space:normal;overflow-wrap:anywhere}
#rh-v282-personal .v282-day.work{background:#e6f4ed;color:#225740}
#rh-v282-personal .v282-day.rest{background:#f0f3f6;color:#64717a}
#rh-v282-personal .v282-day.leave{background:#fff2e4;color:#875a31}
#rh-v282-personal .v282-day.unknown{color:#74838c}
@media(max-width:720px){#rh-v282-personal{padding:10px;margin:7px 0}#rh-v282-personal .v282-calendar{gap:3px}#rh-v282-personal .v282-day{padding:4px;min-height:46px}#rh-v282-personal .v282-day .v282-hours{font-size:8px}}
</style>
<script id="ichef-rh-v282-profile-fix-script">
(()=>{'use strict';
 if(window.__ICHEF_RH_PROFILE_V282__)return;
 window.__ICHEF_RH_PROFILE_V282__=true;
 // Lecture de la MÊME API que Planning Premium; aucune écriture dans RH/pointages.
 const AUTH='ichef_planning_premium_auth_v1',DEVICE='ichef_planning_device_v1';
 const JUMP='ichef_rh_premium_jump_v1';
 const BASE=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?'http://localhost:10000':'https://tableau-system.onrender.com';
 const $=id=>document.getElementById(id);
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const normalize=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim().toLocaleLowerCase('fr');
 const tenant=()=>String(new URLSearchParams(location.search).get('tenantID')||localStorage.getItem('ichef_tenant_id')||'').trim();
 const safeTenant=t=>/^[A-Za-z0-9_-]{2,80}$/.test(t);
 const monthOf=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
 const nowMonth=()=>{const input=$('month-selector')?.value;return /^\d{4}-(0[1-9]|1[0-2])$/.test(input||'')?input:monthOf(new Date());};
 const selected=()=>{
   const id=String(window.__ICHEF_V239_SELECTED_STAFF_ID__||'').trim();
   let rows=[];try{rows=typeof getDir==='function'?getDir():[];}catch(_){}
   return Array.isArray(rows)?rows.find(s=>s&&String(s.id)===id)||null:null;
 };
 let pane=null,lastKey='',stamp=0,busy=false,repeat=false,remoteStaffId=null;
 function mount(){
   const host=$('rh-v236-content'),stats=$('rh-v236-kpis-secondary');
   if(!host||!stats)return false;
   if(!pane){
     pane=document.createElement('section');pane.id='rh-v282-personal';pane.hidden=true;
     pane.setAttribute('aria-label','Planning mensuel personnel, lecture seule');
     pane.innerHTML=`<div class="v282-head"><div><h2>Planning individuel</h2><p class="v282-small">Horaires officiels · consultation uniquement</p></div><div class="v282-actions"><button type="button" id="rh-v282-prev" aria-label="Mois précédent">‹</button><strong id="rh-v282-month" style="font-size:12px"></strong><button type="button" id="rh-v282-next" aria-label="Mois suivant">›</button><button type="button" id="rh-v282-open">Ouvrir le planning</button></div></div><div id="rh-v282-state" role="status" aria-live="polite"></div><div class="v282-calendar" id="rh-v282-calendar"></div>`;
     pane.addEventListener('click',e=>{
       const b=e.target.closest('button');if(!b)return;
       if(b.id==='rh-v282-open'){openPremium();return;}
       const dir=b.id==='rh-v282-prev'?-1:b.id==='rh-v282-next'?1:0;
       if(!dir)return;
       const picker=$('month-selector');let input=nowMonth();const [yy,mm]=input.split('-').map(Number);
       const date=new Date(yy,mm-1+dir,1,12);input=monthOf(date);
       if(picker){picker.value=input;try{if(typeof handleMonthChange==='function')handleMonthChange();}catch(e){console.warn('[RH V282] mois',e);}}
       void load(true,input);
     });
   }
   if(pane.parentElement!==host || stats.nextElementSibling!==pane)stats.insertAdjacentElement('afterend',pane);
   // Une fiche ne doit pas afficher une seconde carte du planning général avant l'identité.
   host.querySelectorAll(':scope > .rh-v259-entry').forEach(el=>{el.hidden=true;});
   return true;
 }
 function state(msg,err=false){const node=$('rh-v282-state');if(node){node.textContent=msg;node.classList.toggle('v282-error',err);}}
 function token(){try{const a=JSON.parse(sessionStorage.getItem(AUTH)||'null');
   const d=localStorage.getItem(DEVICE)||'';
   if(a&&a.tenant===tenant()&&a.device===d&&typeof a.token==='string'&&a.token.length>30&&Number(a.exp)>Date.now()+15000)return {token:a.token,device:d};
 }catch(_){}return null;}
 function openPremium(){
   const t=tenant();if(!safeTenant(t))return void state('Établissement non reconnu.',true);
   // Aucune navigation vers la fiche d'un autre salarié en cas d'identifiants différents.
   const staff=selected();const id=remoteStaffId;
   if(staff&&id){try{sessionStorage.setItem(JUMP,JSON.stringify({tenant:t,staffId:id,date:nowMonth()+'-01',created:Date.now()}));
     void window.iChefOpenPlanningRH({jump:true});return;
   }catch(_){}}
   void window.iChefOpenPlanningRH();
 }
 function label(v){
   if(!v||!v.status)return ['unknown','—',''];
   const st=String(v.status),times=[v.s1,v.s2].filter(Boolean).map(String).join(' / ');
   if(['present','off_matin','off_soir'].includes(st))return ['work','TRAVAIL',times];
   if(st==='off')return ['rest','REPOS',''];
   const labels={conge:'CONGÉ',recup:'RÉCUP.',ferie:'FÉRIÉ',maladie:'MALADIE',formation:'FORMATION',absence_autorisee:'ABSENCE',absence_injustifiee:'ABSENCE',accident_travail:'ACCIDENT',maternite:'MATERNITÉ',paternite:'PATERNITÉ',parental:'PARENTAL',enfant_malade:'ENFANT MALADE',sans_solde:'SANS SOLDE'};
   return ['leave',labels[st]||st.toUpperCase(),''];
 }
 function render(data,month,premiumId){
   const [y,m]=month.split('-').map(Number);const count=new Date(y,m,0).getDate();
   const offset=(new Date(y,m-1,1).getDay()+6)%7;
   const weekdays=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
   let html=weekdays.map(s=>'<div class="v282-wday">'+s+'</div>').join('');
   for(let i=0;i<offset;i++)html+='<div class="v282-day blank" aria-hidden="true"></div>';
   const monthData=data?.timesheets?.[month]?.[premiumId]||{};
   const today=new Date(),todayMonth=monthOf(today);
   for(let d=1;d<=count;d++){
     const item=monthData[String(d)]||monthData[String(d).padStart(2,'0')],x=label(item);
     const date=month+'-'+String(d).padStart(2,'0');
     html+='<div class="v282-day '+x[0]+(todayMonth===month&&today.getDate()===d?' today':'')+'" title="'+esc(date+' '+x[1]+' '+x[2])+'"><strong>'+d+'</strong><span class="v282-label">'+esc(x[1])+'</span>'+(x[2]?'<span class="v282-hours">'+esc(x[2])+'</span>':'')+'</div>';
   }
   $('rh-v282-month').textContent=new Date(y,m-1,1,12).toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
   $('rh-v282-calendar').innerHTML=html;
   state('Planning officiel consulté · '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}));
 }
 async function load(force=false,desiredMonth){
   if(!mount())return;
   const hr=$('hr-interface');if(!hr?.classList.contains('rh-v236-individual-mode')){pane.hidden=true;return;}
   const person=selected();if(!person){pane.hidden=true;return;}
   pane.hidden=false;
   const month=desiredMonth||nowMonth();
   const key=tenant()+'|'+String(person.id)+'|'+month;
   if(!force&&key===lastKey)return;
   if(busy){repeat=true;return;}
   busy=true;lastKey=key;const request=++stamp;remoteStaffId=null;
   $('rh-v282-month').textContent=new Date(Number(month.slice(0,4)),Number(month.slice(5,7))-1,1).toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
   state('Chargement du planning individuel…');
   try{
     const t=tenant();if(!safeTenant(t))throw new Error('Établissement non reconnu.');
     let a=token();if(!a){try{await window.ICHEF_RH_PREMIUM_MIRROR?.refresh?.(true);}catch(_){}a=token();}
     if(!a)throw new Error('Session Planning Premium indisponible. Ouvrez le planning pour vous connecter.');
     const c=new AbortController(),timer=setTimeout(()=>c.abort(),12500);
     let response,data;
     try{response=await fetch(BASE+'/api/rh/planning/premium/state?tenantID='+encodeURIComponent(t)+'&month='+month,{credentials:'include',cache:'no-store',signal:c.signal,headers:{Authorization:'Bearer '+a.token,'X-iCHEF-Device':a.device,'X-iCHEF-Tenant':t,Accept:'application/json'}});
       data=await response.json().catch(()=>({}));
     }finally{clearTimeout(timer);}
     if(!response.ok||data?.success===false)throw new Error('Lecture du planning refusée ('+response.status+').');
     if(data?.tenantID!==t||!Array.isArray(data.staff)||!data.timesheets||typeof data.timesheets!=='object')throw new Error('Réponse du serveur non vérifiée.');
     const matches=data.staff.filter(s=>String(s?.id)===String(person.id));
     let actual=matches.length===1?matches[0]:null;
     if(!actual){const same=data.staff.filter(s=>normalize(s?.name)===normalize(person.name));if(same.length===1)actual=same[0];}
     if(request!==stamp || String(selected()?.id)!==String(person.id))return;
     if(!actual){
       $('rh-v282-calendar').replaceChildren();
       state('Ce collaborateur n’est pas associé de manière unique au planning officiel.',true);return;
     }
     remoteStaffId=String(actual.id);render(data,month,remoteStaffId);
   }catch(error){if(request===stamp){$('rh-v282-calendar').replaceChildren();state(String(error?.message||'Lecture impossible.'),true);}}
   finally{busy=false;if(repeat){repeat=false;void load(true);}}
 }
 let queued=0;
 function schedule(force=false){clearTimeout(queued);queued=setTimeout(()=>{void load(force);},force?90:260);}
 function start(){
   if(!mount()){let retry=0;const timer=setInterval(()=>{if(mount()||++retry>=45){clearInterval(timer);if(pane)schedule(true);}},400);}else schedule(true);
   window.addEventListener('ichef:staff-selected',()=>schedule(true));
   window.addEventListener('ichef:profile-navigation',()=>schedule(true));
   window.addEventListener('ichef:premium:rh-synced',()=>schedule(true));
   window.addEventListener('focus',()=>schedule(false));
   document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(false);});
   $('month-selector')?.addEventListener('change',()=>schedule(true));
   const observer=new MutationObserver(()=>{
     if($('hr-interface')?.classList.contains('rh-v236-individual-mode')&&selected()){
       if(pane?.hidden)schedule(true);
     }else if(pane&&!pane.hidden)pane.hidden=true;
   });
   if($('hr-interface'))observer.observe($('hr-interface'),{attributes:true,attributeFilter:['class']});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
</script>


<!-- iCHEF RH V283 — Lisibilite des invitations collaborateurs, styles uniquement. -->
<style id="ichef-rh-v283-staff-invitations-contrast">
/* Styles isolés de la fenêtre Invitations Staff. Aucun changement de logique, de comptes ou de droits. */
#rh-staff-invites-v280[hidden]{display:none!important;}
#rh-staff-invites-v280{
  color:#1a2d39!important;
  background:rgba(9,20,29,.73)!important;
  padding:clamp(8px,2.2vw,22px)!important;
  font-size:14px;
}
#rh-staff-invites-v280 .rh-v280-panel{
  display:flex!important;
  flex-direction:column!important;
  width:min(920px,100%)!important;
  max-height:calc(100vh - 24px)!important;
  max-height:calc(100dvh - 24px)!important;
  min-height:0!important;
  overflow:hidden!important;
  background:#ffffff!important;
  border:1px solid #dae4eb!important;
  border-radius:18px!important;
  box-shadow:0 26px 80px rgba(7,20,34,.38)!important;
}
#rh-staff-invites-v280 .rh-v280-head{
  flex:0 0 auto!important;
  background:#f8fafc!important;
  color:#152b3a!important;
  border-bottom:1px solid #dce5ec!important;
  padding:22px 24px!important;
}
#rh-staff-invites-v280 .rh-v280-kicker{
  color:#41617a!important;
  font-size:12px!important;
  letter-spacing:1.2px!important;
  font-weight:850!important;
}
#rh-staff-invites-v280 .rh-v280-head h2,
#rh-staff-invites-v280 #rh-v280-title{
  color:#102632!important;
  font-size:clamp(21px,2.1vw,27px)!important;
  font-weight:850!important;
  line-height:1.2!important;
  margin:8px 0!important;
}
#rh-staff-invites-v280 .rh-v280-head p{
  color:#475d6c!important;
  font-size:14px!important;
  line-height:1.55!important;
}
#rh-staff-invites-v280 .rh-v280-body{
  min-height:0!important;
  flex:1 1 auto!important;
  overflow-y:auto!important;
  padding:22px 24px 25px!important;
  background:#fff!important;
  color:#20323d!important;
  scrollbar-color:#b2c1cb #f2f5f7;
  overscroll-behavior:contain;
}
#rh-staff-invites-v280 .rh-v280-link{
  margin-bottom:18px!important;
  background:#edf6fa!important;
  border:1px solid #c8e1ec!important;
  border-left:4px solid #3982a4!important;
  border-radius:11px!important;
  color:#21475c!important;
  padding:14px 16px!important;
  font-size:14px!important;
  line-height:1.55!important;
}
#rh-staff-invites-v280 .rh-v280-link strong{color:#15394e!important;}
#rh-staff-invites-v280 .rh-v280-link a{
  color:#075e8a!important;
  text-decoration:underline!important;
  font-weight:750!important;
}
#rh-staff-invites-v280 .rh-v280-tools{gap:12px!important;margin-bottom:12px!important;}
#rh-staff-invites-v280 .rh-v280-tools input,
#rh-staff-invites-v280 #rh-v280-search{
  background:#fff!important;
  color:#1b2d39!important;
  border:1px solid #aebec9!important;
  border-radius:10px!important;
  min-height:48px!important;
  font-size:15px!important;
  box-shadow:none!important;
}
#rh-staff-invites-v280 #rh-v280-search::placeholder{color:#657986!important;opacity:1;}
#rh-staff-invites-v280 .rh-v280-msg,
#rh-staff-invites-v280 #rh-v280-status{
  color:#425e6d!important;
  font-size:14px!important;
  line-height:1.5!important;
  min-height:26px!important;
}
#rh-staff-invites-v280 .rh-v280-msg.error{color:#a83232!important;}
#rh-staff-invites-v280 .rh-v280-msg.success{color:#116947!important;}
#rh-staff-invites-v280 .rh-v280-msg.warning{color:#8a5b12!important;}
#rh-staff-invites-v280 .rh-v280-rows{
  max-height:none!important;
  overflow:visible!important;
  display:grid!important;
  gap:10px!important;
  color:#243c4c!important;
}
#rh-staff-invites-v280 .rh-v280-row{
  display:grid!important;
  grid-template-columns:minmax(0,1fr) auto auto!important;
  justify-content:stretch!important;
  align-items:center!important;
  gap:14px!important;
  background:#f9fbfc!important;
  border:1px solid #d9e3eb!important;
  border-radius:12px!important;
  padding:14px 16px!important;
  color:#1b2e3c!important;
}
#rh-staff-invites-v280 .rh-v280-person{
  min-width:0!important;
  color:#1b2e3c!important;
}
#rh-staff-invites-v280 .rh-v280-person strong{
  display:block!important;
  color:#152938!important;
  font-size:16px!important;
  line-height:1.4!important;
  font-weight:850!important;
  overflow-wrap:anywhere;
}
#rh-staff-invites-v280 .rh-v280-person small{
  display:block!important;
  color:#536a79!important;
  font-size:13px!important;
  line-height:1.5!important;
  overflow-wrap:anywhere;
}
#rh-staff-invites-v280 .rh-v280-status{
  justify-self:end!important;
  padding:7px 10px!important;
  border:1px solid #bbc9d3!important;
  background:#eaf0f4!important;
  color:#3b5362!important;
  font-size:12px!important;
  font-weight:800!important;
  white-space:nowrap;
}
#rh-staff-invites-v280 .rh-v280-status.active{
  color:#126143!important;
  border-color:#a9d8c2!important;
  background:#e6f5ed!important;
}
#rh-staff-invites-v280 .rh-v280-status.pending{
  color:#8a5809!important;
  border-color:#ead3a7!important;
  background:#fff4de!important;
}
#rh-staff-invites-v280 .rh-v280-btn{
  background:#173343!important;
  color:#fff!important;
  border:1px solid #173343!important;
  border-radius:10px!important;
  min-height:44px!important;
  padding:11px 15px!important;
  font-size:13px!important;
  font-weight:800!important;
  line-height:1.3!important;
  text-align:center!important;
  white-space:normal!important;
  box-shadow:none!important;
}
#rh-staff-invites-v280 .rh-v280-btn.secondary{
  color:#183749!important;
  background:#fff!important;
  border:1px solid #a5b7c4!important;
}
#rh-staff-invites-v280 .rh-v280-btn:not(:disabled):hover{
  background:#26546b!important;
  border-color:#26546b!important;
  color:#fff!important;
}
#rh-staff-invites-v280 .rh-v280-btn.secondary:not(:disabled):hover{
  background:#edf4f8!important;
  border-color:#7799ae!important;
  color:#173343!important;
}
#rh-staff-invites-v280 .rh-v280-btn:disabled{
  background:#eef1f4!important;
  color:#667782!important;
  border-color:#d4dfe6!important;
  opacity:1!important;
  cursor:not-allowed!important;
}
#rh-staff-invites-v280 :is(button,input,a):focus-visible{
  outline:3px solid #3982a4!important;
  outline-offset:2px!important;
}
@media(max-width:700px){
 #rh-staff-invites-v280 .rh-v280-panel{max-height:calc(100dvh - 12px)!important;}
 #rh-staff-invites-v280 .rh-v280-head{padding:15px!important;gap:10px!important;}
 #rh-staff-invites-v280 .rh-v280-head h2{font-size:21px!important;}
 #rh-staff-invites-v280 .rh-v280-head p{font-size:12px!important;}
 #rh-staff-invites-v280 .rh-v280-body{padding:14px!important;}
 #rh-staff-invites-v280 .rh-v280-row{grid-template-columns:minmax(0,1fr) auto!important;gap:8px!important;padding:12px!important;}
 #rh-staff-invites-v280 .rh-v280-person{grid-column:1/-1!important;}
 #rh-staff-invites-v280 .rh-v280-status{grid-column:1!important;justify-self:start!important;}
 #rh-staff-invites-v280 .rh-v280-row .rh-v280-btn{grid-column:2!important;width:auto!important;max-width:100%!important;}
 #rh-staff-invites-v280 .rh-v280-link{font-size:12px!important;}
}
@media(max-width:400px){
 #rh-staff-invites-v280 .rh-v280-row{grid-template-columns:minmax(0,1fr)!important;}
 #rh-staff-invites-v280 .rh-v280-status,
 #rh-staff-invites-v280 .rh-v280-row .rh-v280-btn{grid-column:1!important;justify-self:stretch!important;}
 #rh-staff-invites-v280 .rh-v280-head .rh-v280-btn{padding:7px 9px!important;font-size:11px!important;}
}
</style>

<style id="ichef-rh-v287-annuaire-style">
/* V287 : annuaire RH par secteur — lecture seule des données existantes. */
#hr-interface > #rh-v287-directory {
  display:block!important;flex:0 0 auto!important;position:relative!important;
  width:calc(100% - 64px);max-width:1600px;min-width:0;
  margin:16px auto 24px!important;padding:20px!important;
  background:#fff!important;color:#132331!important;
  border:1px solid #dce4e9!important;border-radius:17px!important;
  box-shadow:0 8px 30px rgba(15,35,50,.055)!important;
  font:500 13px/1.45 Inter,system-ui,Arial,sans-serif!important;
}
#hr-interface.rh-v236-individual-mode > #rh-v287-directory {display:none!important}
#rh-v287-directory *,#rh-v287-directory *::before,#rh-v287-directory *::after{box-sizing:border-box!important}
#rh-v287-directory .v287-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:16px}
#rh-v287-directory .v287-kicker{display:block;color:#527687;font-weight:900;letter-spacing:1.15px;font-size:10px}
#rh-v287-directory h2{margin:4px 0 3px!important;color:#14222e!important;font-size:clamp(20px,2vw,26px)!important;line-height:1.2!important;font-weight:900!important}
#rh-v287-directory .v287-sub{margin:0;color:#607584;font-size:12px}
#rh-v287-directory .v287-actions{display:flex;gap:8px;flex-wrap:wrap}
#rh-v287-directory button{font:inherit;cursor:pointer}
#rh-v287-directory .v287-btn{min-height:42px;padding:9px 13px;border-radius:9px;border:1px solid #cad7df;background:#fff;color:#173445;font-size:12px;font-weight:850;white-space:normal}
#rh-v287-directory .v287-btn:hover{background:#edf4f7;border-color:#8fb0c1}
#rh-v287-directory .v287-btn.primary{background:#152934;color:white;border-color:#152934}
#rh-v287-directory .v287-btn.primary:hover{background:#285167}
#rh-v287-directory .v287-btn:disabled{opacity:.5;cursor:not-allowed}
#rh-v287-directory .v287-tools{display:grid;grid-template-columns:minmax(200px,1fr) minmax(180px,240px) auto;gap:9px;margin-bottom:12px}
#rh-v287-directory .v287-tools input,#rh-v287-directory .v287-tools select{background:#fff!important;color:#233a48!important;border:1px solid #ccd8df!important;border-radius:9px!important;height:43px!important;min-width:0!important;width:100%!important;padding:8px 12px!important;font:600 13px Inter,Arial,sans-serif!important}
#rh-v287-directory .v287-tools input::placeholder{color:#788b98!important}
#rh-v287-directory :is(input,select,button):focus-visible{outline:3px solid #4c9ec4!important;outline-offset:2px!important}
#rh-v287-directory .v287-statebar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:0 0 12px;font-size:11px;color:#607482}
#rh-v287-directory .v287-statebar [data-v287-status]{font-weight:740}
#rh-v287-directory .v287-status-warning{color:#a45424!important}
#rh-v287-directory .v287-groups{display:grid;gap:12px;max-height:min(56vh,650px);overflow-y:auto;overscroll-behavior:contain;padding:2px 3px 4px;scrollbar-width:thin}
#rh-v287-directory .v287-group{min-width:0;border:1px solid #e1e8ed;border-radius:12px;background:#fbfcfd;overflow:hidden}
#rh-v287-directory .v287-group-title{padding:10px 14px;background:#eef3f6;color:#203a4b;display:flex;align-items:center;gap:10px;font-size:13px;font-weight:900}
#rh-v287-directory .v287-count{border:1px solid #c8dbe5;background:white;color:#3c657a;border-radius:99px;padding:2px 9px;font-size:11px;font-weight:900}
#rh-v287-directory .v287-rows{display:grid;gap:0}
#rh-v287-directory .v287-row{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(120px,.9fr) minmax(100px,.6fr) auto;gap:10px;align-items:center;padding:11px 14px;background:#fff;border-top:1px solid #e8eef2;min-width:0}
#rh-v287-directory .v287-identity{display:flex;gap:10px;align-items:center;min-width:0}
#rh-v287-directory .v287-avatar{flex:0 0 36px;height:36px;border-radius:10px;background:#e5eff4;color:#28556b;font-weight:900;display:grid;place-items:center;font-size:12px}
#rh-v287-directory .v287-identity-text{min-width:0}
#rh-v287-directory .v287-identity-text strong{display:block;color:#172b3a;font-size:13px;overflow-wrap:anywhere}
#rh-v287-directory .v287-identity-text small{display:block;color:#758895;font-size:10px;overflow-wrap:anywhere}
#rh-v287-directory .v287-role{color:#3d5769;font-size:12px;overflow-wrap:anywhere}
#rh-v287-directory .v287-state{font-size:10px;font-weight:900;border-radius:99px;padding:5px 9px;width:max-content;max-width:100%;background:#e5f6ed;color:#1c7050}
#rh-v287-directory .v287-state.inactive{background:#edf0f2;color:#697884}
#rh-v287-directory .v287-row-actions{display:flex;gap:5px;justify-content:flex-end;flex-wrap:wrap}
#rh-v287-directory .v287-row-actions button{min-height:36px;border-radius:8px;border:1px solid #c9d7df;background:white;color:#29495c;padding:7px 11px;font-size:11px;font-weight:850}
#rh-v287-directory .v287-row-actions button:hover{background:#eaf3f8}
#rh-v287-directory .v287-row-actions button:disabled{opacity:.45;cursor:not-allowed}
#rh-v287-directory .v287-message{padding:22px;color:#6d8290;font-size:13px;background:#f9fbfc;border-radius:10px}
@media (max-width:950px){#hr-interface > #rh-v287-directory{width:calc(100% - 30px);padding:14px!important}#rh-v287-directory .v287-row{grid-template-columns:minmax(0,1fr) minmax(110px,.7fr) auto}#rh-v287-directory .v287-state{grid-column:2;grid-row:2}#rh-v287-directory .v287-row-actions{grid-column:3;grid-row:1/3}}
@media (max-width:650px){#hr-interface > #rh-v287-directory{width:calc(100% - 16px);margin:9px auto!important;padding:12px!important}#rh-v287-directory .v287-tools{grid-template-columns:1fr}#rh-v287-directory .v287-head{display:block}#rh-v287-directory .v287-actions{margin-top:11px}#rh-v287-directory .v287-row{grid-template-columns:minmax(0,1fr) auto;gap:7px;padding:11px}#rh-v287-directory .v287-role{grid-column:1}#rh-v287-directory .v287-state{grid-column:2;grid-row:1}#rh-v287-directory .v287-row-actions{grid-column:1/-1;grid-row:auto;justify-content:flex-start}#rh-v287-directory .v287-groups{max-height:58vh}}
@media print{#rh-v287-directory .v287-actions,#rh-v287-directory .v287-tools,#rh-v287-directory .v287-row-actions{display:none!important}#hr-interface > #rh-v287-directory{break-inside:avoid;border:0!important;box-shadow:none!important}#rh-v287-directory .v287-groups{max-height:none;overflow:visible}}
</style>


<script id="ichef-rh-v287-annuaire-script">
(()=>{'use strict';
  if(window.__ICHEF_RH_SECTOR_DIRECTORY_V287__)return;
  window.__ICHEF_RH_SECTOR_DIRECTORY_V287__=true;
  const $=id=>document.getElementById(id);
  const labels={cuisine:'Cuisine / Production',salle:'Salle / Service',bar:'Bar / Comptoir',admin:'Direction / Management'};
  const collator=new Intl.Collator('fr',{numeric:true,sensitivity:'base'});
  const sectorOf=s=>String(s?.dept||s?.department||s?.secteur||'').trim().toLowerCase();
  const sectorLabel=key=>labels[key]||(key?key.charAt(0).toLocaleUpperCase('fr')+key.slice(1):'Secteur non renseigné');
  let root=null, lastSignature='',lastServerTry=0,busy=false,forceRender=true,serverDirectory=[];
  const node=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=String(text);return x;};
  const isVisible=()=>{const h=$('hr-interface');return !!h&&!h.classList.contains('rh-v236-individual-mode')&&getComputedStyle(h).display!=='none';};
  function mount(){
    const hr=$('hr-interface');if(!hr)return null;
    root=$('rh-v287-directory');if(root)return root;
    const el=node('section');el.id='rh-v287-directory';el.setAttribute('aria-label','Annuaire RH complet par secteur');
    el.innerHTML=`<div class="v287-head"><div><span class="v287-kicker">ÉQUIPE · DOSSIERS COLLABORATEURS</span><h2>Tous les collaborateurs par secteur</h2><p class="v287-sub">Liste complète du personnel de cet établissement, actifs et inactifs.</p></div><div class="v287-actions"><button type="button" class="v287-btn primary" data-v287-action="new">+ NOUVEAU COLLABORATEUR</button><button type="button" class="v287-btn" data-v287-action="refresh">↻ ACTUALISER</button></div></div><div class="v287-tools"><input data-v287-search type="search" placeholder="Rechercher un nom ou un poste…" aria-label="Rechercher un collaborateur"><select data-v287-filter aria-label="Filtrer par secteur"><option value="*">Tous les secteurs</option></select><select data-v287-active aria-label="Filtrer par statut"><option value="*">Tous les collaborateurs</option><option value="active">Actifs</option><option value="inactive">Inactifs</option></select></div><div class="v287-statebar"><span data-v287-total aria-live="polite">Chargement de l'équipe…</span><span data-v287-status aria-live="polite">Lecture du répertoire RH</span></div><div class="v287-groups" data-v287-groups></div>`;
    // V291 : placer l'annuaire juste après l'en-tête RH pour qu'il tienne dans
    // l'écran de l'ordinateur. Le dossier légal reste accessible en dessous.
    const topHeader=Array.from(hr.children).find(x=>x.tagName==='HEADER');
    if(topHeader)topHeader.after(el);else{
      const marker=Array.from(hr.children).find(x=>x.classList.contains('rh-v259-entry'));
      if(marker)marker.after(el);else hr.prepend(el);
    }
    el.addEventListener('input',ev=>{if(ev.target.matches('[data-v287-search]'))render(true);});
    el.addEventListener('change',ev=>{
      if(ev.target.matches('[data-v287-filter]')){
        // « Tous les secteurs » est un retour à la liste intégrale :
        // aucune recherche et aucun filtre d'activité ne doit masquer du personnel.
        if(ev.target.value==='*'){
          el.querySelector('[data-v287-search]').value='';
          el.querySelector('[data-v287-active]').value='*';
        }
        render(true);
      }else if(ev.target.matches('[data-v287-active]'))render(true);
    });
    el.addEventListener('click',ev=>{
      const button=ev.target.closest('button[data-v287-action]');if(!button)return;
      ev.preventDefault();ev.stopPropagation();
      const action=button.dataset.v287Action;
      if(action==='refresh'){void syncFromServer();return;}
      if(action==='new'){
        if(typeof openStaffModal==='function')openStaffModal();else setStatus('Éditeur RH indisponible : vérifiez la session.',true);
        return;
      }
      if(!['edit','planning'].includes(action))return;
      const id=String(button.dataset.v287Id||'');
      const rows=read();
      const matches=rows.filter(s=>String(s.id)===id);
      if(!id||matches.length!==1){setStatus('Identifiant RH introuvable ou en doublon : action bloquée.',true);return;}
      if(action==='edit'){
        // V319 : même ouverture de fiche pour le nom et le bouton FICHE / MODIFIER.
        // Réutiliser uniquement les fonctions RH existantes et leurs autorisations.
        if(!window.ichefV319OpenStaffFiche?.(matches[0].id)){
          setStatus('La fiche RH ne peut pas s’ouvrir. Vérifiez la connexion RH et la console.',true);
        }
      }else{
        // V293 : le bouton PLANNING ouvre le module Planning RH Premium,
        // pas une fiche ou un aperçu dans la page RH.
        window.iChefOpenPlanningRH();
      }
    });
    root=el;return root;
  }
  function setStatus(message,warning=false){if(!mount())return;const x=root.querySelector('[data-v287-status]');x.textContent=message;x.classList.toggle('v287-status-warning',warning);}
  function read(){
    try{
      if(typeof getDir!=='function')return [];
      const rows=getDir();if(!Array.isArray(rows))return [];
      // DIRECTORY_MASTER contient les fiches RH, y compris celles dont l'accès Staff
      // n'a pas encore été activé. Ajouter par ID seulement, jamais par nom/PIN.
      const merged=rows.slice();const knownIds=new Set(rows.map(s=>String(s?.id??'')));
      for(const s of serverDirectory){const id=String(s?.id??'').trim();if(id&&!knownIds.has(id)){merged.push(s);knownIds.add(id);}}
      const tenant=String(new URLSearchParams(location.search).get('tenantID')||localStorage.getItem('ichef_tenant_id')||'').trim();
      return merged.filter(s=>{
        if(!s||s.id===undefined||s.id===null||String(s.id).trim()==='')return false;
        // Filtrer une éventuelle clé établissement explicite sans inférer celle des anciennes fiches.
        const t=String(s.tenantID||s.tenantId||'').trim();
        return !t||!tenant||t===tenant;
      });
    }catch(e){console.warn('[iCHEF RH V287] Annuaire RH non disponible',e);return [];}
  }
  function signature(rows){return rows.map(s=>[String(s.id),s.name,s.role,sectorOf(s),s.active!==false?1:0,s.contract].join('|')).join(';;');}
  function render(force=false){
    if(!mount()||!isVisible())return;
    const all=read();const sig=signature(all);const q=root.querySelector('[data-v287-search]').value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fr').trim();
    const filter=root.querySelector('[data-v287-filter]'),active=root.querySelector('[data-v287-active]').value;
    if(!force&&!forceRender&&sig===lastSignature)return;
    lastSignature=sig;forceRender=false;
    const sectors=[...new Set(all.map(sectorOf))].sort((a,b)=>collator.compare(sectorLabel(a),sectorLabel(b)));
    const old=filter.value;
    filter.replaceChildren(new Option('Tous les secteurs','*'));
    sectors.forEach(k=>filter.add(new Option(sectorLabel(k),k||'__none__')));
    filter.value=old==='*'||[...filter.options].some(o=>o.value===old)?old:'*';
    const normalized=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fr');
    const visible=all.filter(s=>{
      if(filter.value!=='*' && (sectorOf(s)||'__none__')!==filter.value)return false;
      if(active==='active' && s.active===false)return false;
      if(active==='inactive'&&s.active!==false)return false;
      return !q||normalized([s.name,s.role,sectorLabel(sectorOf(s))].join(' ')).includes(q);
    });
    const groups=new Map();
    for(const s of visible){const key=sectorOf(s);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(s);}
    const host=root.querySelector('[data-v287-groups]');host.replaceChildren();
    root.querySelector('[data-v287-total]').textContent=visible.length+' / '+all.length+' collaborateurs · '+sectors.length+' secteur'+(sectors.length>1?'s':'');
    if(!all.length){host.append(node('div','v287-message','Aucune fiche collaborateur disponible. Cliquez sur Actualiser après la connexion RH.'));return;}
    if(!groups.size){host.append(node('div','v287-message','Aucun collaborateur ne correspond aux filtres.'));return;}
    const idCounts=new Map();for(const s of all){const k=String(s.id);idCounts.set(k,(idCounts.get(k)||0)+1);}
    for(const key of [...groups.keys()].sort((a,b)=>collator.compare(sectorLabel(a),sectorLabel(b)))){
      const people=groups.get(key).sort((a,b)=>collator.compare(String(a.name||''),String(b.name||'')));
      const section=node('section','v287-group');section.setAttribute('aria-label',sectorLabel(key));
      const title=node('div','v287-group-title');title.append(node('span','',sectorLabel(key)),node('span','v287-count',people.length));section.append(title);
      const wrap=node('div','v287-rows');
      for(const s of people){
        const duplicate=idCounts.get(String(s.id))!==1;
        const row=node('article','v287-row');
        const identity=node('div','v287-identity');
        const initials=String(s.name||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toLocaleUpperCase('fr')||'?';
        const avatar=node('span','v287-avatar',initials);avatar.setAttribute('aria-hidden','true');
        const namebox=node('div','v287-identity-text');
        const profileButton=node('button','v319-name-open',s.name||'Collaborateur');
        profileButton.type='button';profileButton.dataset.v287Action='edit';
        profileButton.dataset.v287Id=String(s.id);profileButton.disabled=duplicate;
        profileButton.setAttribute('aria-label','Ouvrir la fiche RH de '+String(s.name||'Collaborateur'));
        namebox.append(profileButton);
        namebox.append(node('small','',duplicate?'Identifiant RH en doublon — édition sécurisée bloquée':(s.contract?String(s.contract)+' h / semaine':'Contrat à compléter')));
        identity.append(avatar,namebox);
        row.append(identity,node('div','v287-role',s.role||'Poste non renseigné'));
        // V313 : tableau de pilotage. La durée contractuelle n'est PAS un pointage.
        // Les heures réelles et le solde restent indisponibles jusqu'à réception
        // d'un agrégat de pointages validé par le serveur pour cette période.
        const hours=node('div','rh-v313-hours');
        hours.setAttribute('aria-label','Heures théoriques, réalisées et solde pour '+String(s.name||'collaborateur'));
        const theoretical=Number(s.contract);
        const theoValid=s.contract!==null&&s.contract!==undefined&&String(s.contract).trim()!==''&&Number.isFinite(theoretical)&&theoretical>=0;
        const hoursFmt=n=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(n)+' h';
        for(const [label,value] of [
          ['Théo.',theoValid?hoursFmt(theoretical):'—'],
          ['Réel','—'],
          ['Solde','—']
        ]){
          const el=node('span','rh-v313-hour');
          el.append(node('small','',label),node('strong','',value));
          if(label!=='Théo.')el.title='En attente des pointages validés et de la période de calcul : aucune estimation affichée.';
          hours.append(el);
        }
        row.append(hours);
        row.append(node('span','v287-state'+(s.active===false?' inactive':''),s.active===false?'INACTIF':'ACTIF'));
        const actions=node('div','v287-row-actions');
        for(const [a,label] of [['edit','FICHE / MODIFIER'],['planning','PLANNING']]){
          const b=node('button','',label);b.type='button';b.dataset.v287Action=a;b.dataset.v287Id=String(s.id);b.disabled=duplicate;
          b.setAttribute('aria-label',label+' : '+String(s.name||'Collaborateur'));
          actions.append(b);
        }
        row.append(actions);wrap.append(row);
      }
      section.append(wrap);host.append(section);
    }
  }
  async function syncFromServer(){
    if(busy||!mount()||!isVisible())return;
    busy=true;lastServerTry=Date.now();
    const b=root.querySelector('[data-v287-action="refresh"]');b.disabled=true;
    setStatus('Actualisation des fiches RH…');
    try{
      if(typeof refreshRhStaffFromServer!=='function')throw Error('Fonction de synchronisation RH indisponible.');
      const state=await refreshRhStaffFromServer();
      if(!state?.activeOrders)throw Error('Connexion serveur indisponible ou session expirée.');
      // Réutilise uniquement le résultat RH déjà autorisé par l'API actuelle.
      serverDirectory=Array.isArray(state.activeOrders.DIRECTORY_MASTER?.data)
        ? state.activeOrders.DIRECTORY_MASTER.data : [];
      forceRender=true;render(true);
      setStatus('✓ Répertoire RH synchronisé · '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}));
    }catch(e){render(true);setStatus('⚠ Données RH locales affichées · '+String(e?.message||'synchronisation indisponible'),true);}
    finally{busy=false;b.disabled=false;}
  }
  function start(){
    mount();render(true);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)render(true);});
    window.addEventListener('focus',()=>render(true));
    window.addEventListener('storage',e=>{if(e.key==='empire_hr_directory'||e.key==='EMPIRE_GLOBAL_SYNC')render(true);});
    document.addEventListener('ichef:premium:rh-synced',()=>render(true));
    document.addEventListener('ichef:planning-views-refreshed',()=>render(true));
    // getDir() lit la synchronisation RH existante : pas de copie d'employés ni de nouveaux identifiants.
    setInterval(()=>{if(!document.hidden&&isVisible()){render();if(Date.now()-lastServerTry>45000)void syncFromServer();}},6000);
    setTimeout(()=>{if(isVisible())void syncFromServer();},1600);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
</script>


<!-- iCHEF RH V291 : annuaire compact et paginé sur un seul écran d'ordinateur.
     Périmètre strictement visuel, aucune altération des données ou permissions. -->
<style id="ichef-rh-v291-annuaire-ecran">
@media screen and (min-width:1000px) and (min-height:520px){
  #hr-interface > #rh-v287-directory {
    display:flex!important;flex-direction:column!important;box-sizing:border-box!important;
    width:calc(100% - 32px)!important;max-width:1640px!important;
    height:var(--v291-directory-height,calc(100dvh - 180px))!important;
    max-height:var(--v291-directory-height,calc(100dvh - 180px))!important;
    min-height:0!important;overflow:hidden!important;
    padding:clamp(10px,1vw,15px)!important;
    margin:8px auto 10px!important;
    gap:0!important;
  }
  #rh-v287-directory .v287-head {margin-bottom:8px!important;gap:9px!important;flex:0 0 auto!important;}
  #rh-v287-directory .v287-head h2 {font-size:clamp(17px,1.3vw,22px)!important;margin:2px 0!important;}
  #rh-v287-directory .v287-kicker {font-size:9px!important;}
  #rh-v287-directory .v287-sub {font-size:10px!important;line-height:1.2!important;}
  #rh-v287-directory .v287-btn {min-height:33px!important;padding:6px 9px!important;font-size:11px!important;}
  #rh-v287-directory .v287-tools {flex:0 0 auto!important;gap:7px!important;margin-bottom:6px!important;}
  #rh-v287-directory .v287-tools input,#rh-v287-directory .v287-tools select {height:34px!important;padding:5px 10px!important;font-size:12px!important;}
  #rh-v287-directory .v287-statebar {flex:0 0 auto!important;margin:0 0 5px!important;font-size:10px!important;}
  #rh-v287-directory .v287-groups {
    flex:1 1 0!important;min-height:0!important;height:auto!important;
    max-height:none!important;overflow:hidden!important;gap:5px!important;
    padding:0 2px!important;align-content:start!important;scrollbar-width:none!important;
  }
  #rh-v287-directory .v287-group {border-radius:8px!important;min-width:0!important;}
  #rh-v287-directory .v287-group-title {padding:4px 10px!important;font-size:11px!important;min-height:23px!important;}
  #rh-v287-directory .v287-count {padding:1px 6px!important;font-size:9px!important;}
  #rh-v287-directory .v287-row {min-height:44px!important;padding:3px 8px!important;gap:6px!important;grid-template-columns:minmax(0,1.4fr) minmax(110px,.9fr) minmax(65px,.42fr) auto!important;}
  #rh-v287-directory .v287-avatar {flex-basis:26px!important;width:26px!important;height:26px!important;border-radius:7px!important;font-size:10px!important;}
  #rh-v287-directory .v287-identity {gap:6px!important;}
  #rh-v287-directory .v287-identity-text strong {font-size:11px!important;line-height:1.15!important;}
  #rh-v287-directory .v287-identity-text small {font-size:9px!important;line-height:1.12!important;}
  #rh-v287-directory .v287-role {font-size:11px!important;line-height:1.15!important;}
  #rh-v287-directory .v287-state {font-size:9px!important;padding:4px 7px!important;}
  #rh-v287-directory .v287-row-actions {flex-wrap:nowrap!important;gap:4px!important;}
  #rh-v287-directory .v287-row-actions button {min-height:30px!important;padding:5px 7px!important;font-size:10px!important;white-space:nowrap!important;}
  #rh-v287-directory .v291-pager {flex:0 0 auto!important;display:flex;align-items:center;justify-content:flex-end;gap:9px;padding:8px 2px 0;border-top:1px solid #e9eef2;margin-top:6px;font-size:11px;color:#536b79;}
  #rh-v287-directory .v291-pager button {min-height:32px;padding:5px 11px;border:1px solid #cbd9e1;border-radius:8px;background:#fff;color:#294a5d;font-weight:850;}
  #rh-v287-directory .v291-pager button:disabled {opacity:.35;cursor:default;}
  #rh-v287-directory [hidden]{display:none!important;}
}
@media screen and (min-width:1000px) and (max-width:1180px) and (min-height:520px){
  #rh-v287-directory .v287-row {grid-template-columns:minmax(0,1.2fr) minmax(100px,.8fr) 65px auto!important;}
  #rh-v287-directory .v287-row-actions button {font-size:9px!important;padding:4px 5px!important;}
  #rh-v287-directory .v287-sub {display:none!important;}
}
@media screen and (max-width:999px), screen and (max-height:519px){#rh-v287-directory .v291-pager{display:none!important}}
@media print{
  #hr-interface > #rh-v287-directory{height:auto!important;max-height:none!important;overflow:visible!important;}
  #rh-v287-directory .v287-groups{overflow:visible!important;max-height:none!important;}
  #rh-v287-directory .v291-pager{display:none!important;}
  #rh-v287-directory [hidden]{display:revert!important;}
}
</style>

<script id="ichef-rh-v291-annuaire-pagination">
(()=>{'use strict';
  // Affichage uniquement : réutilise l'annuaire RH V287 sans modifier getDir(),
  // l'enregistrement, l'authentification ou les actions par identifiant.
  if(window.__ICHEF_RH_DIRECTORY_SCREEN_V291__)return;
  window.__ICHEF_RH_DIRECTORY_SCREEN_V291__=true;
  let root=null,host=null,pager=null,page=0,pages=[],observer=null,scheduled=false,lastHeight=-1;
  const desktop=()=>window.matchMedia('(min-width:1000px) and (min-height:520px)').matches;
  function visible(){return root&&root.getBoundingClientRect().width>0&&getComputedStyle(root).display!=='none';}
  function showAll(){if(!host)return;host.querySelectorAll('.v287-row,.v287-group').forEach(e=>e.hidden=false);}
  function fit(){
    if(!root)return false;
    if(!desktop()){root.style.removeProperty('--v291-directory-height');return false;}
    if(!visible())return false;
    const viewport=window.visualViewport?window.visualViewport.height:window.innerHeight;
    const top=root.getBoundingClientRect().top;
    const h=Math.max(180,Math.floor(viewport-top-12));
    if(h!==lastHeight){root.style.setProperty('--v291-directory-height',h+'px');lastHeight=h;}
    return true;
  }
  function paginate(){
    if(!root||!host||!pager)return;
    const groups=Array.from(host.querySelectorAll(':scope > .v287-group'));
    // Réinitialiser les masquages avant de recalculer les pages.
    showAll();
    if(!fit()) {pager.hidden=true;return;}
    const available=Math.max(65,host.clientHeight-6);
    // Dimensions calculées d'après la CSS V291; chaque page montre les secteurs
    // auxquels appartiennent les lignes, jamais un collaborateur tronqué.
    const rowHeight=46,headHeight=27,groupGap=6;
    const next=[];let current=[],used=0,seen=new Set();
    for(const group of groups){
      const rows=Array.from(group.querySelectorAll(':scope > .v287-rows > .v287-row'));
      for(const row of rows){
        let cost=rowHeight+(seen.has(group)?0:headHeight+groupGap);
        if(current.length&&used+cost>available){next.push(current);current=[];used=0;seen=new Set();cost=rowHeight+headHeight+groupGap;}
        current.push({row,group});used+=cost;seen.add(group);
      }
    }
    if(current.length)next.push(current);
    pages=next;
    if(page>=pages.length)page=Math.max(0,pages.length-1);
    const keep=new Set((pages[page]||[]).map(item=>item.row));
    for(const group of groups){
      let showing=0;
      for(const row of group.querySelectorAll('.v287-row')){row.hidden=!keep.has(row);if(!row.hidden)showing++;}
      group.hidden=showing===0;
    }
    pager.hidden=pages.length<=1;
    pager.querySelector('[data-v291-page]').textContent=pages.length
      ? 'Page '+(page+1)+' / '+pages.length+' · '+(pages[page]?.length||0)+' collaborateurs'
      : 'Aucun collaborateur';
    pager.querySelector('[data-v291-prev]').disabled=page<=0;
    pager.querySelector('[data-v291-next]').disabled=page>=pages.length-1;
  }
  function schedule(reset=false){if(reset)page=0;if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;paginate();});}
  function init(){
    root=document.getElementById('rh-v287-directory');if(!root)return false;
    host=root.querySelector('[data-v287-groups]');if(!host)return false;
    if(pager)return true;
    pager=document.createElement('nav');pager.className='v291-pager';pager.setAttribute('aria-label','Pages du répertoire RH');
    pager.innerHTML='<span data-v291-page aria-live="polite"></span><button type="button" data-v291-prev>‹ Précédent</button><button type="button" data-v291-next>Suivant ›</button>';
    root.append(pager);
    pager.querySelector('[data-v291-prev]').addEventListener('click',()=>{if(page>0){page--;schedule();}});
    pager.querySelector('[data-v291-next]').addEventListener('click',()=>{if(page<pages.length-1){page++;schedule();}});
    root.addEventListener('input',ev=>{if(ev.target.closest('[data-v287-search]'))schedule(true);});
    root.addEventListener('change',ev=>{if(ev.target.closest('[data-v287-filter],[data-v287-active]'))schedule(true);});
    observer=new MutationObserver(()=>schedule());
    observer.observe(host,{childList:true,subtree:true});
    window.addEventListener('resize',()=>{lastHeight=-1;schedule();});
    window.addEventListener('beforeprint',showAll);
    window.addEventListener('afterprint',()=>schedule());
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
    // Permet de suivre l'ouverture de l'interface RH et ses changements de hauteur.
    setInterval(()=>{if(root&&visible()&&desktop()){const cur=Math.floor((window.visualViewport?.height||innerHeight)-root.getBoundingClientRect().top-12);if(cur!==lastHeight)schedule();}},1800);
    schedule();return true;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{if(!init()){const t=setInterval(()=>{if(init())clearInterval(t);},350);setTimeout(()=>clearInterval(t),10000);}},{once:true});
  else if(!init()){const t=setInterval(()=>{if(init())clearInterval(t);},350);setTimeout(()=>clearInterval(t),10000);}
})();
</script>

<!-- RH V292 · Connexion vérifiable avec Planning RH Premium ; pas de copie de données. -->
<style id="ichef-rh-v292-sync-style">
#rh-v287-directory .v292-sync-label{display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:780;color:#5d7180;max-width:100%;white-space:normal}
#rh-v287-directory .v292-sync-label[data-state="ok"]{color:#177659}
#rh-v287-directory .v292-sync-label[data-state="warn"]{color:#a34b27}
#rh-v287-directory .v292-sync-label::before{content:"";width:7px;height:7px;flex:none;background:#abb6bf;border-radius:50%}
#rh-v287-directory .v292-sync-label[data-state="ok"]::before{background:#18a579}
#rh-v287-directory .v292-sync-label[data-state="warn"]::before{background:#d48b45}
#rh-v287-directory .v292-open-planning{min-height:32px;padding:6px 11px!important;white-space:nowrap}
@media(max-width:650px){#rh-v287-directory .v292-sync-label{width:100%}}
</style>
<script id="ichef-rh-v292-sync-planning">
(()=>{'use strict';
  if(window.__ICHEF_RH_PLANNING_LINK_V292__)return;
  window.__ICHEF_RH_PLANNING_LINK_V292__=true;
  const CHANNEL='ichef-planning-premium-events-v1';
  const AUTH='ichef_planning_premium_auth_v1';
  const DEVICE='ichef_planning_device_v1';
  const BASE=(location.hostname==='localhost'||location.hostname==='127.0.0.1')?'http://localhost:10000':'https://tableau-system.onrender.com';
  const tenant=()=>String(new URLSearchParams(location.search).get('tenantID')||localStorage.getItem('ichef_tenant_id')||'').trim();
  const valid=/^[A-Za-z0-9_-]{2,80}$/;
  const time=()=>new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  let root=null,label=null,channel=null,pingBusy=false,lastPing=0,pingTimer=null,localFingerprint=null,refreshBusy=false,lastRefresh=0;
  try{channel=new BroadcastChannel(CHANNEL);}catch(_){channel=null;}
  function status(s,kind=''){if(label){label.textContent=s;label.dataset.state=kind;}}
  function rhRows(){try{return typeof getDir==='function' ? getDir() : [];}catch(_){return [];}}
  function fingerprint(){
    const rows=rhRows();if(!Array.isArray(rows))return '';
    // Une signature de profil non sensible : jamais les PIN, les contacts ou les tokens.
    return JSON.stringify(rows.map(s=>[String(s?.id??''),String(s?.name??''),String(s?.role??''),String(s?.dept??''),s?.active!==false?1:0,Number(s?.contract||0)]).sort((a,b)=>a[0].localeCompare(b[0])));
  }
  function signalDirectory(){
    const t=tenant();if(!valid.test(t))return;
    try{channel?.postMessage({type:'STAFF_DIRECTORY_CHANGED',tenant:t,at:Date.now()});}catch(_){}
  }
  function mount(){
    if(root?.isConnected)return true;
    const host=document.getElementById('rh-v287-directory');if(!host)return false;
    const tools=host.querySelector('.v287-actions');const state=host.querySelector('.v287-statebar');
    if(!tools||!state)return false;
    root=host;
    let btn=host.querySelector('.v292-open-planning');
    if(!btn){btn=document.createElement('button');btn.type='button';btn.className='v287-btn v292-open-planning';btn.textContent='↗ PLANNING RH';btn.setAttribute('aria-label','Ouvrir Planning RH Premium connecté à cet établissement');tools.append(btn);}
    label=host.querySelector('.v292-sync-label');
    if(!label){label=document.createElement('span');label.className='v292-sync-label';label.setAttribute('role','status');label.setAttribute('aria-live','polite');label.textContent='Vérification du lien RH · Planning…';state.append(label);}
    btn.addEventListener('click',ev=>{
      ev.preventDefault();const t=tenant();if(!valid.test(t)){status('Établissement non identifié.','warn');return;}
      window.iChefOpenPlanningRH();
    });
    host.addEventListener('click',ev=>{if(ev.target.closest('[data-v287-action="refresh"]'))schedulePing(2400);});
    return true;
  }
  function auth(){
    try{const a=JSON.parse(sessionStorage.getItem(AUTH)||'null');const d=localStorage.getItem(DEVICE)||'';
      if(a&&a.tenant===tenant()&&a.device===d&&a.exp>Date.now()+15000&&typeof a.token==='string'&&a.token.length>32)return {token:a.token,device:d};
    }catch(_){}return null;
  }
  async function ping(force=false){
    if(!mount()||document.hidden||pingBusy)return;
    if(!force&&Date.now()-lastPing<18000)return;
    const t=tenant();if(!valid.test(t)){status('Établissement non identifié','warn');return;}
    const a=auth();if(!a){status('Ouvrez le planning pour vérifier la synchronisation','');return;}
    pingBusy=true;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try{
      const month=new Date().toISOString().slice(0,7);
      const response=await fetch(BASE+'/api/rh/planning/premium/state?tenantID='+encodeURIComponent(t)+'&month='+month,{cache:'no-store',credentials:'include',signal:controller.signal,headers:{'Authorization':'Bearer '+a.token,'X-iCHEF-Tenant':t,'X-iCHEF-Device':a.device,'Accept':'application/json'}});
      const data=await response.json().catch(()=>({}));
      if(!response.ok||data.success!==true||data.tenantID!==t||!Array.isArray(data.staff))throw Error('Lecture Planning RH indisponible');
      const rows=rhRows();const seen=new Map(data.staff.map(s=>[String(s?.id??''),s]));
      const active=Array.isArray(rows)?rows.filter(s=>s&&s.active!==false&&String(s.id||'')):[];
      const missing=active.filter(s=>!seen.has(String(s.id)));
      const norm=x=>String(x||'').trim().normalize('NFC').toLocaleLowerCase('fr');
      const different=active.filter(s=>{const r=seen.get(String(s.id));return !!r&&(norm(s.name)!==norm(r.name)||norm(s.role)!==norm(r.role)||norm(s.dept||s.department)!==norm(r.dept));});
      lastPing=Date.now();
      if(missing.length||different.length)status('⚠ '+missing.length+' fiche(s) manquante(s), '+different.length+' profil(s) différent(s) · actualisez RH','warn');
      else status('RH et Planning connectés · '+data.staff.length+' collaborateurs · '+time(),'ok');
    }catch(e){status('Connexion Planning RH à vérifier · '+String(e?.message||'erreur'),'warn');}
    finally{clearTimeout(timer);pingBusy=false;}
  }
  function schedulePing(delay=300){clearTimeout(pingTimer);pingTimer=setTimeout(()=>void ping(true),delay);}
  function employeeModalOpen(){
    const modal=document.getElementById('staff-modal');return !!(modal&&(modal.classList.contains('show')||modal.style.display==='flex'));
  }
  async function refreshFromPlanning(){
    if(refreshBusy||employeeModalOpen()||document.hidden)return;
    if(Date.now()-lastRefresh<1300)return;
    if(typeof refreshRhStaffFromServer!=='function')return;
    lastRefresh=Date.now();refreshBusy=true;
    try{
      const data=await refreshRhStaffFromServer();
      if(data?.activeOrders){
        document.dispatchEvent(new CustomEvent('ichef:premium:rh-synced'));
        schedulePing(250);
      }
    }finally{refreshBusy=false;}
  }
  function localDirectoryTick(){
    const next=fingerprint();if(localFingerprint===null){localFingerprint=next;return;}
    if(next!==localFingerprint){localFingerprint=next;signalDirectory();schedulePing(3000);}
  }
  function start(){
    if(!mount()){const t=setInterval(()=>{if(mount()){clearInterval(t);schedulePing(800);}},400);setTimeout(()=>clearInterval(t),15000);}
    else schedulePing(1000);
    localDirectoryTick();setInterval(localDirectoryTick,2500);
    // Les messages ne contiennent aucune donnée personnelle; l'API vérifie toujours la session et l'établissement.
    if(channel)channel.addEventListener('message',e=>{
      const d=e.data;if(!d||d.tenant!==tenant())return;
      if(d.type==='PLANNING_CHANGED'){setTimeout(()=>void refreshFromPlanning(),600);schedulePing(1400);}
    });
    document.addEventListener('visibilitychange',()=>{if(!document.hidden){void refreshFromPlanning();schedulePing(800);}});
    window.addEventListener('focus',()=>schedulePing(600));
    window.addEventListener('online',()=>schedulePing(600));
    document.addEventListener('ichef:premium:rh-synced',()=>schedulePing(800));
    // Actualisation depuis l'API centrale aussi sur les autres appareils (sans partage de cache local).
    setInterval(()=>{if(!document.hidden)void ping(false);},20000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
</script>

<!-- iCHEF RH V295 — Passage RH -> Planning Premium sans second écran PIN.
     Le serveur valide toujours le droit RH et délivre un jeton court, lié à l'établissement et à l'appareil. -->
<script id="ichef-rh-v295-navigation-planning-sso">
(function(){'use strict';
  const TENANT=/^[A-Za-z0-9_-]{2,80}$/;
  const KEY='ichef_planning_premium_auth_v1';
  const DEVICE='ichef_planning_device_v1';
  const BASE=(location.hostname==='localhost'||location.hostname==='127.0.0.1')
    ? 'http://localhost:10000' : 'https://tableau-system.onrender.com';
  let opening=false;
  function getTenant(){
    try{return String(new URLSearchParams(location.search).get('tenantID')||localStorage.getItem('ichef_tenant_id')||'').trim();}
    catch(_){return String(new URLSearchParams(location.search).get('tenantID')||'').trim();}
  }
  function getDevice(){
    let d='';try{d=localStorage.getItem(DEVICE)||'';}catch(_){}
    if(!d){d=typeof crypto.randomUUID==='function'?crypto.randomUUID():'rh_'+Date.now().toString(36);
      try{localStorage.setItem(DEVICE,d);}catch(_){}}
    return d;
  }
  function session(tenant,device){
    try{const row=JSON.parse(sessionStorage.getItem(KEY)||'null');
      if(row&&row.tenant===tenant&&row.device===device&&
        typeof row.token==='string'&&row.token.length>30&&Number(row.exp)>Date.now()+30000)
        return row;
    }catch(_){}return null;
  }
  function getPinInRhMemory(){
    try{return typeof getRhDirectionAuthPin==='function'?String(getRhDirectionAuthPin()||'').trim():'';}
    catch(_){return '';}
  }
  window.iChefOpenPlanningRH=async function(options){
    if(opening)return false;
    const t=getTenant();
    if(!TENANT.test(t)){
      alert('Établissement non identifié. Connectez-vous dans RH avant d’ouvrir le planning.');
      return false;
    }
    const jump=options&&typeof options==='object'&&options.jump===true;
    const destination='/planning-rh/?tenantID='+encodeURIComponent(t)+(jump?'&rhJump=1':'');
    const d=getDevice();
    // Même avec un jeton local, il faut être connecté à RH dans cet onglet.
    const pin=getPinInRhMemory();
    if(!/^\d{4,12}$/.test(pin)){
      alert('Votre session RH n’est plus disponible. Reconnectez-vous dans RH avant d’ouvrir le planning.');
      return false;
    }
    if(session(t,d)){
      location.assign(destination);return false;
    }
    // PIN déjà validé en RH ; aucun deuxième écran, PIN absent de l'URL.
    opening=true;
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetch(BASE+'/api/rh/planning/session',{
        method:'POST',credentials:'include',cache:'no-store',signal:controller.signal,
        headers:{'Content-Type':'application/json','Accept':'application/json',
          'X-iCHEF-Tenant':t,'X-iCHEF-Device':d},
        body:JSON.stringify({tenantID:t,pin,deviceId:d})
      });
      const data=await response.json().catch(()=>({}));
      if(!response.ok||data.success!==true||typeof data.accessToken!=='string'||
         data.accessToken.length<30){
        alert(data.error||'Accès Planning refusé : droits Direction/RH requis.');
        return false;
      }
      const seconds=Math.max(60,Math.min(7200,Number(data.expiresInSeconds)||7200));
      const entry={tenant:t,device:d,token:data.accessToken,
        actor:data.actor||null,exp:Date.now()+seconds*1000-15000};
      try{sessionStorage.setItem(KEY,JSON.stringify(entry));}
      catch(_){alert('Session locale indisponible. Autorisez le stockage du site, puis réessayez.');return false;}
      location.assign(destination);
    }catch(error){
      alert(error?.name==='AbortError'
        ? 'Serveur RH momentanément indisponible. Réessayez.'
        : 'Connexion sécurisée au planning impossible. Réessayez depuis RH.');
    }finally{clearTimeout(timer);opening=false;}
    return false;
  };
  // Lors d'une déconnexion RH, la session locale du planning est effacée.
  if(typeof window.fullLogout==='function'&&!window.fullLogout.__ichefV295Sso){
    const oldLogout=window.fullLogout;
    const secureLogout=function(...args){
      try{sessionStorage.removeItem(KEY);}catch(_){}
      return oldLogout.apply(this,args);
    };
    secureLogout.__ichefV295Sso=true;
    window.fullLogout=secureLogout;
  }
})();
</script>

<!-- iCHEF RH V316 : lien Équipe vers le répertoire actuel rh-v287-directory ; conservations des connexions et des droits. -->
<!-- iCHEF RH V313 : menu latéral visible dans toutes les sections RH + compteurs explicites.
     Extension UI uniquement : aucune modification des API, PIN, sessions, permissions ou sauvegardes. -->
<style id="ichef-rh-v313-sidebar-style">
/* Annuaire : 3 colonnes d'heures, jamais confondre planning avec pointage */
#rh-v287-directory .rh-v313-hours{display:flex;flex-wrap:wrap;gap:5px;min-width:210px;align-items:center}
#rh-v287-directory .rh-v313-hour{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:61px;padding:4px 6px;border:1px solid #dce5eb;border-radius:7px;background:#f7f9fa;color:#172a37}
#rh-v287-directory .rh-v313-hour small{font-size:9px;color:#587080;font-weight:750}
#rh-v287-directory .rh-v313-hour strong{font-size:11px;font-weight:900}
#rh-v287-directory .v287-row{grid-template-columns:minmax(130px,1.4fr) minmax(100px,.8fr) minmax(195px,1fr) auto auto!important}
@media(max-width:1450px){#rh-v287-directory .v287-row{grid-template-columns:minmax(130px,1fr) minmax(75px,.7fr) minmax(195px,1fr) auto auto!important}}
@media(max-width:1200px){#rh-v287-directory .v287-row{grid-template-columns:minmax(130px,1fr) minmax(190px,1fr) auto!important}#rh-v287-directory .v287-role{display:none!important}#rh-v287-directory .v287-state{display:none!important}}
@media(max-width:760px){#rh-v287-directory .v287-row{grid-template-columns:minmax(0,1fr) auto!important}#rh-v287-directory .rh-v313-hours{grid-column:1/-1;justify-content:flex-start}#rh-v287-directory .v287-row-actions{grid-column:1/-1!important}}
/* Un dock visuel du même menu, visible UNIQUEMENT hors tableau de bord. */
#rh-v313-navdock{display:none;position:fixed;top:0;left:0;bottom:0;width:260px;z-index:350;overflow:auto;overscroll-behavior:contain;background:#fff;border-right:1px solid #dce5e9;box-shadow:3px 0 12px #19273610;color:#101820;padding:22px 12px;box-sizing:border-box;font-family:Inter,system-ui,sans-serif}
body.rh-v313-section-open #rh-v313-navdock{display:block}
#rh-v313-navdock .rh-cockpit-brand{padding:8px 12px 22px;cursor:pointer}
#rh-v313-navdock .rh-cockpit-brand-main{font-size:31px;font-weight:950;letter-spacing:-1px;color:#101820}
#rh-v313-navdock .rh-cockpit-brand-main span{color:#f36a27}
#rh-v313-navdock .rh-cockpit-brand-sub{font-size:12px;font-weight:800;color:#25313c}
#rh-v313-navdock .rh-cockpit-nav{display:flex;flex-direction:column;gap:3px}
#rh-v313-navdock .rh-v224-nav-label{display:block;padding:11px 10px 4px;color:#27343c;letter-spacing:1.8px;font-size:11px;font-weight:950}
#rh-v313-navdock .rh-cockpit-nav button{display:grid;grid-template-columns:26px 1fr auto;align-items:center;gap:8px;width:100%;min-height:44px;text-align:left;border:0;border-radius:12px;background:transparent;color:#15202a;font-size:13px;font-weight:750;padding:9px 10px;cursor:pointer}
#rh-v313-navdock .rh-cockpit-nav button:hover{background:#edf2f5}
#rh-v313-navdock .rh-cockpit-nav button.active{background:#111820;color:#fff}
#rh-v313-navdock .rh-nav-ico{font-size:18px;text-align:center}
#rh-v313-navdock .rh-cockpit-side-footer{padding:14px 12px;margin-top:24px;background:#111820;border-radius:12px;color:#fff}
#rh-v313-navdock .rh-cockpit-side-footer strong{display:none}
#rh-v313-navdock .rh-cockpit-side-footer span{font-size:13px;font-weight:850}
body.rh-v313-section-open > .full-interface:not(#director-hub){margin-left:260px!important;width:calc(100% - 260px)!important;max-width:none!important;box-sizing:border-box!important}
body.rh-v313-section-open #rh-v313-navdock button:focus-visible{outline:3px solid #367caa;outline-offset:1px}
@media(max-width:850px){
 #rh-v313-navdock{width:240px;transform:translateX(-100%);transition:transform .18s}
 body.rh-v313-section-open.rh-v313-menu-open #rh-v313-navdock{transform:translateX(0)}
 body.rh-v313-section-open > .full-interface:not(#director-hub){margin-left:0!important;width:100%!important}
 #rh-v313-menu-toggle{display:flex!important}
}
#rh-v313-menu-toggle{display:none;position:fixed;left:10px;top:12px;z-index:351;min-width:50px;min-height:44px;align-items:center;justify-content:center;background:#111820;color:#fff;border:1px solid #cad7df;border-radius:10px;font-weight:900;cursor:pointer}
body:not(.rh-v313-section-open) #rh-v313-menu-toggle{display:none!important}
@media print{#rh-v313-navdock,#rh-v313-menu-toggle{display:none!important}body.rh-v313-section-open > .full-interface:not(#director-hub){margin-left:0!important;width:100%!important}}
</style>
<!-- V328 : ancien clone de navigation V313 supprimé ; le menu RH externe reste inchangé. -->


<!-- iCHEF RH V315 — même menu latéral blanc sur le tableau de bord et les écrans RH.
     Modification VISUELLE uniquement ; aucune route, auth, PIN, session, API ou action modifiée. -->
<style id="ichef-rh-v315-nav-white-buttons">
/* Même identité visuelle pour le menu d'origine et le menu permanent sur les autres vues. */
#director-hub > .rh-cockpit-sidebar,
#rh-v313-navdock{
  background:#fff!important;
  color:#111820!important;
  border-right:1px solid #dce3e8!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-brand,
#rh-v313-navdock .rh-cockpit-brand{
  background:#fff!important;
  color:#111820!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-brand-main,
#rh-v313-navdock .rh-cockpit-brand-main{color:#111820!important;}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-brand-main span,
#rh-v313-navdock .rh-cockpit-brand-main span{color:#fa6930!important;}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-brand-sub,
#rh-v313-navdock .rh-cockpit-brand-sub{color:#323e49!important;}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-nav,
#rh-v313-navdock .rh-cockpit-nav{
  display:flex!important;
  flex-direction:column!important;
  gap:5px!important;
}
#director-hub > .rh-cockpit-sidebar .rh-v224-nav-label,
#rh-v313-navdock .rh-v224-nav-label{
  display:block!important;
  color:#111820!important;
  font-size:12px!important;
  font-weight:900!important;
  letter-spacing:1.7px!important;
  padding:13px 10px 5px!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-nav > button,
#rh-v313-navdock .rh-cockpit-nav > button{
  display:grid!important;
  grid-template-columns:28px minmax(0,1fr) auto!important;
  align-items:center!important;
  gap:10px!important;
  width:100%!important;
  min-height:50px!important;
  padding:10px 12px!important;
  border:1.5px solid #161c22!important;
  border-radius:13px!important;
  background:#fff!important;
  color:#111820!important;
  box-shadow:none!important;
  font-size:13px!important;
  line-height:1.3!important;
  font-weight:800!important;
  text-align:left!important;
  cursor:pointer!important;
  transform:none!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-nav > button .rh-nav-ico,
#rh-v313-navdock .rh-cockpit-nav > button .rh-nav-ico{
  color:#111820!important;
  font-size:19px!important;
  width:25px!important;
  text-align:center!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-nav > button.active,
#rh-v313-navdock .rh-cockpit-nav > button.active{
  background:#f0f3f5!important;
  color:#111820!important;
  border-color:#161c22!important;
  box-shadow:inset 4px 0 #f36a27!important;
}
@media(hover:hover){
  #director-hub > .rh-cockpit-sidebar .rh-cockpit-nav > button:hover,
  #rh-v313-navdock .rh-cockpit-nav > button:hover{
    background:#f4f7f9!important;
  }
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-nav > button:focus-visible,
#rh-v313-navdock .rh-cockpit-nav > button:focus-visible{
  outline:3px solid #287eac!important;
  outline-offset:2px!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-side-footer,
#rh-v313-navdock .rh-cockpit-side-footer{
  background:#fff!important;
  border:1.5px solid #161c22!important;
  color:#111820!important;
  border-radius:13px!important;
}
#director-hub > .rh-cockpit-sidebar .rh-cockpit-side-footer span,
#rh-v313-navdock .rh-cockpit-side-footer span{color:#111820!important;}
/* Le dock existant continue de suivre les pages RH sans changer leurs commandes. */
@media(max-width:850px){
  #rh-v313-navdock{background:#fff!important;}
}
@media print{
  #rh-v313-navdock{display:none!important;}
}
</style>


<!-- iCHEF RH V317 — navigation Équipe : reset du collaborateur sélectionné AVANT ouverture.
     Aucun changement d'API, authentification, session, droits ou données RH. -->
<script id="ichef-rh-v317-equipe-navigation">
(function(){
  'use strict';
  if(window.ichefOpenTeamDirectoryV317) return;
  window.ichefOpenTeamDirectoryV317=function(event){
    if(event?.preventDefault)event.preventDefault();
    try {
      if(typeof window.openInterface!=='function')throw new Error('Navigation RH non chargée (rh-core.js).');
      // Ne pas désactiver l'authentification : openInterface fait la navigation normale.
      window.__ICHEF_V239_SELECTED_STAFF_ID__='';
      window.openInterface('hr');
      const show=()=>{
        const hr=document.getElementById('hr-interface');
        if(!hr || getComputedStyle(hr).display==='none')return;
        hr.classList.remove('rh-v236-individual-mode');
        const directory=document.getElementById('rh-v287-directory');
        if(directory){
          directory.hidden=false;
          directory.style.removeProperty('display');
          const status=directory.querySelector('[data-v287-status]');
          if(status&&status.textContent.includes('Chargement'))status.textContent='Répertoire RH prêt';
          directory.scrollIntoView({block:'start',behavior:'auto'});
        }
      };
      requestAnimationFrame(show);setTimeout(show,150);setTimeout(show,500);
    }catch(err){
      console.error('[iCHEF RH V319] Équipe : navigation indisponible',err);
      const message=document.getElementById('rh-v319-nav-error');
      if(message){message.textContent='Impossible d’ouvrir Équipe : '+err.message;message.hidden=false;}
    }
    return false;
  };
})();
</script>


<!-- iCHEF RH V319 — correction ciblée navigation Équipe / ouverture des fiches -->
<style id="ichef-rh-v319-fiches-style">
#rh-v287-directory .v319-name-open{appearance:none;border:0;background:transparent;color:#172b3a;
  font:inherit;font-size:13px;font-weight:900;text-align:left;padding:6px 3px;cursor:pointer;
  text-decoration:underline;text-decoration-color:transparent;text-underline-offset:3px;}
#rh-v287-directory .v319-name-open:hover,#rh-v287-directory .v319-name-open:focus-visible{
  text-decoration-color:currentColor;color:#17628e;}
#rh-v287-directory .v319-name-open:focus-visible{outline:2px solid #17628e;outline-offset:2px;}
#rh-v287-directory .v319-name-open:disabled{opacity:.5;cursor:not-allowed;}
</style>
<div id="rh-v319-nav-error" role="alert" hidden style="position:fixed;bottom:12px;right:12px;z-index:10000;background:white;border:2px solid #ad3838;padding:12px;border-radius:8px;max-width:350px"></div>
<script id="ichef-rh-v319-ouverture-fiche">
(function(){'use strict';
  if(window.ichefV319OpenStaffFiche)return;
  window.ichefV319OpenStaffFiche=function(staffId){
    const id=String(staffId??'').trim();
    if(!id){console.warn('[iCHEF RH V319] Identifiant collaborateur manquant');return false;}
    // Ne pas utiliser un nom seul et ne jamais modifier les droits ou la session.
    try {
      // L'éditeur d'origine donne accès au contrat et aux renseignements personnels.
      if(typeof window.openStaffModal==='function'){
        return window.openStaffModal(id) !== false;
      }
      // Une autre version de RH utilise la sélection individuelle protégée.
      if(typeof window.openInterface==='function'&&typeof window.selectStaff==='function'){
        window.openInterface('hr');
        window.selectStaff(id);
        window.__ICHEF_V239_SELECTED_STAFF_ID__=id;
        window.ICHEF_RH_V236?.updateIndividual?.();
        return true;
      }
      console.error('[iCHEF RH V319] Editeur de fiche absent. Vérifier le chargement de rh-core.js / rh-modules.js.');
      return false;
    }catch(error){console.error('[iCHEF RH V319] Ouverture fiche impossible',error);return false;}
  };
})();
</script>

<!-- iCHEF RH V323 · Le menu central est masqué directement sur son élément source. -->
<!-- iCHEF RH V321 — suppression du menu central en double, menu latéral gauche conservé.
     Correction d'affichage uniquement : aucune modification des actions, sessions, PIN ou API. -->
<style id="ichef-rh-v321-single-sidebar">
/* Le menu central est le sidebar historique du cockpit. Le menu de gauche
   reste responsable de la navigation RH. Ne pas retirer le nœud du DOM :
   certains anciens modules peuvent encore y chercher leurs boutons. */
#director-hub > aside.rh-cockpit-sidebar { display:none !important; }
/* Le contenu libéré occupe tout l'espace du cockpit. */
#director-hub.rh-cockpit-shell { grid-template-columns: minmax(0,1fr) !important; }
#director-hub > main.rh-cockpit-main {
  grid-column:1 / -1 !important;
  min-width:0 !important;
  width:100% !important;
  max-width:none !important;
  flex:1 1 auto !important;
}
@media print { #director-hub > aside.rh-cockpit-sidebar { display:none !important; } }
</style>

<!-- iCHEF RH V322 — correction renforcée : une SEULE navigation à gauche. -->
<style id="ichef-rh-v322-remove-middle-nav">
/* L'aside historique, situé DANS le cockpit, est la barre centrale en double.
   Le menu blanc #rh-v313-navdock (frère du cockpit dans body) reste intact. */
#director-hub > aside.rh-cockpit-sidebar,
#director-hub > .rh-cockpit-sidebar,
#director-hub .rh-cockpit-sidebar:not(#rh-v313-navdock) {
  display:none !important;
  visibility:hidden !important;
  width:0 !important;
  max-width:0 !important;
  min-width:0 !important;
  flex:0 0 0 !important;
  overflow:hidden !important;
}
#director-hub.rh-cockpit-shell {
  grid-template-columns:minmax(0,1fr) !important;
  padding-left:0 !important;
}
#director-hub > .rh-cockpit-main {
  grid-column:1 / -1 !important;
  flex:1 1 auto !important;
  min-width:0 !important;
  width:100% !important;
  max-width:none !important;
  margin-left:0 !important;
}
/* Quand le cockpit est la vue visible et que le dock de gauche existe,
   ne pas réserver une seconde colonne pour le menu caché. */
body:has(#director-hub:not([style*="display: none"])) #director-hub .rh-cockpit-main { min-width:0 !important; }
</style>
<script id="ichef-rh-v322-remove-middle-nav-script">
(()=>{'use strict';
  if(window.__ichefRhV322MenuFix)return;
  window.__ichefRhV322MenuFix=true;
  const apply=()=>{
    const hub=document.getElementById('director-hub');
    const original=hub?.querySelector(':scope > aside.rh-cockpit-sidebar');
    if(!original)return;
    // Garder le DOM et les anciens handlers pour la compatibilité RH.
    // Force le style sur l'élément exact, même si une feuille CSS historique
    // tente de réafficher la seconde barre de navigation.
    original.style.setProperty('display','none','important');
    original.style.setProperty('visibility','hidden','important');
    original.setAttribute('aria-hidden','true');
    original.setAttribute('inert','');
    const main=hub.querySelector(':scope > main.rh-cockpit-main');
    if(main){
      main.style.setProperty('width','100%','important');
      main.style.setProperty('min-width','0','important');
      main.style.setProperty('max-width','none','important');
      main.style.setProperty('flex','1 1 auto','important');
      main.style.setProperty('grid-column','1 / -1','important');
    }
    hub.style.setProperty('grid-template-columns','minmax(0,1fr)','important');
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});
  else apply();
  // Le menu d'origine peut être redessiné lors d'un retour au tableau RH.
  // Observer uniquement le nœud de navigation, sans toucher au login/sockets.
  const observe=()=>{
    const hub=document.getElementById('director-hub');
    if(!hub)return;
    const mo=new MutationObserver(()=>{
      const original=hub.querySelector(':scope > aside.rh-cockpit-sidebar');
      if(original && original.style.getPropertyValue('display')!=='none')apply();
    });
    mo.observe(hub,{childList:true});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe,{once:true});
  else observe();
})();
</script>

<!-- iCHEF RH V328 — UN SEUL MENU : pas de dock interne dupliqué. -->
<style id="ichef-rh-v328-no-duplicate-nav">
/* Le menu blanc principal à gauche appartient à la coque de navigation RH.
   Les deux menus internes du cockpit ne doivent pas être affichés. */
#rh-v313-navdock, #rh-v313-menu-toggle,
#director-hub > aside.rh-cockpit-sidebar {display:none!important;visibility:hidden!important;pointer-events:none!important;}
#director-hub.rh-cockpit-shell {grid-template-columns:minmax(0,1fr)!important; min-width:0!important;}
#director-hub > main.rh-cockpit-main {grid-column:1/-1!important;min-width:0!important;max-width:none!important;width:100%!important;}
/* Supprime la colonne vide que V327 réservait pour le dock disparu. */
body.rh-v313-section-open > #director-hub.full-interface,
body.rh-v313-section-open > .full-interface:not(#director-hub) {
  margin-left:0!important;width:100%!important;max-width:none!important;
}
</style>

<!-- iCHEF RH V330 : design du menu RH identique au Planning RH Premium (fond bleu nuit). -->
<style id="ichef-rh-v330-planning-style-sidebar">
/* Seuls les menus RH existants sont restylés : aucune action, connexion ou session modifiée. */
@media screen and (min-width:851px) {
  #rh-v226-sidebar, #rh-v236-side {width:224px!important;min-width:224px!important;max-width:224px!important;}
  #rh-v226-shell {grid-template-columns:224px minmax(0,1fr)!important;}
  #rh-v236-individual-shell {grid-template-columns:224px minmax(0,1fr)!important;}
}
#rh-v226-sidebar, #rh-v236-side {
  background:#0e1a25!important;color:#d7e0e6!important;
  border-right:1px solid #263a49!important;
  box-shadow:none!important;
}
#rh-v226-sidebar [id*="brand"], #rh-v236-brand,
#rh-v226-sidebar [class*="brand"] {color:#fff!important;}
#rh-v226-sidebar [id*="brand"] *, #rh-v236-brand .main,
#rh-v236-brand .main b {color:#fff!important;}
#rh-v226-sidebar [class*="nav-label"], #rh-v236-side .rh-v236-nav-label,
#rh-v226-sidebar [class*="section-label"] {
  color:#92a3ae!important;letter-spacing:1.6px!important;
}
#rh-v226-sidebar button.rh-v226-nav-btn,
#rh-v226-sidebar button[data-v226-nav],
#rh-v236-side button.rh-v236-nav {
  color:#b4c3cc!important;background:transparent!important;
  border:0!important;border-radius:11px!important;box-shadow:none!important;
  font-weight:700!important;text-align:left!important;
}
#rh-v226-sidebar button.rh-v226-nav-btn:hover,
#rh-v226-sidebar button[data-v226-nav]:hover,
#rh-v236-side button.rh-v236-nav:hover {
  background:#1b2b39!important;color:#fff!important;
}
#rh-v226-sidebar button.rh-v226-nav-btn.active,
#rh-v226-sidebar button[data-v226-nav].active,
#rh-v226-sidebar button[aria-current="page"],
#rh-v236-side button.rh-v236-nav.active {
  color:#14212a!important;background:#f3f5f5!important;
  box-shadow:0 3px 18px rgba(0,0,0,.12)!important;
}
#rh-v226-sidebar button.rh-v226-nav-btn.active *,
#rh-v226-sidebar button[data-v226-nav].active *,
#rh-v236-side button.rh-v236-nav.active * {color:#14212a!important;}
#rh-v226-sidebar button:focus-visible,#rh-v236-side button:focus-visible {
 outline:3px solid #b7d6eb!important;outline-offset:2px!important;
}
#rh-v226-sidebar [id*="side-bottom"], #rh-v236-side-bottom,
#rh-v226-sidebar [class*="side-footer"] {
  background:#162d3c!important;border:1px solid #355061!important;
  border-radius:11px!important;color:#e7edf1!important;
}
#rh-v226-sidebar [id*="side-bottom"] *, #rh-v236-side-bottom * {color:#e7edf1!important;}
/* Empêche la réapparition de l'ancien menu interne en doublon. */
#director-hub > aside.rh-cockpit-sidebar, #rh-v313-navdock {display:none!important;}
@media(max-width:850px) {
  #rh-v226-sidebar, #rh-v236-side {max-width:none!important;}
}
</style>
</body>
</html>







