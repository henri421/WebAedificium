import*as d from"./projets.js";import{lignesRegistre as b,trierRegistre as x,registreHtml as y}from"./registre.js";const n=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),j=i=>({ok:`✓ ${i("Vérifié","Verified")}`,alerte:`! ${i("À examiner","To review")}`,ko:`✗ ${i("Non vérifié","Not verified")}`,perime:`↻ ${i("À recalculer","To recompute")}`,aucun:`– ${i("Sans verdict","No verdict")}`}),k=(i,e)=>i===1/0?"∞":typeof i=="number"&&!Number.isNaN(i)?e(i.toFixed(3).replace(".",","),i.toFixed(3)):"—";function $(i){const e=typeof i=="object"&&i!==null&&!Array.isArray(i)?i:{},r=t=>typeof t=="string"?t:"",o=Array.isArray(e.revisions)?e.revisions.filter(t=>typeof t=="object"&&t!==null&&typeof t.indice=="string"&&t.indice.trim()!=="").map(t=>({indice:t.indice,date:r(t.date),objet:r(t.objet)})):[];return{references:r(e.references),maitreOuvrage:r(e.maitreOuvrage),bureau:r(e.bureau),auteur:r(e.auteur),verificateur:r(e.verificateur),hypotheses:r(e.hypotheses),revisions:o}}function w(i){const e=[];for(const r of d.elements(i))for(const o of r.calculs)for(const t of o.feuilles)t.resultats?.valeurs&&e.push({calcul:o,valeurs:t.resultats.valeurs});return e}function D(i){const e=[],r=new Map;for(const{calcul:o,valeurs:t}of w(i))if(typeof t.generation=="string"&&t.generation&&!e.includes(t.generation)&&e.push(t.generation),typeof t.app=="string"&&t.app){const s=r.get(t.app)??{calcul:o,versions:[]};typeof t.version=="string"&&t.version&&!s.versions.includes(t.version)&&s.versions.push(t.version),r.set(t.app,s)}return{generations:e,outils:[...r.values()]}}function R(i){const e=[];for(const r of d.elements(i)){const o=[];for(const t of r.calculs)for(const s of t.feuilles)s.statut==="justifier"&&o.push({calcul:t,feuille:s});o.length&&e.push({element:r,feuilles:o})}return e}function A(i,e){const r=d.resultatsDeFeuille(i,e.id);return d.verdictDeFeuille(i,e.id)??(r&&r!=="perime"?r.etat:null)??(r==="perime"?"perime":"aucun")}function S(i,e,r){const o=$(i.generalites),{generations:t,outils:s}=D(i),l=[];if(t.length&&l.push(`<h3>${e("Générations relevées","Recorded generations")}</h3><ul>${t.map(p=>`<li>${n(p)} ${e("génération","generation")}</li>`).join("")}</ul>`),s.length&&l.push(`<h3>${e("Outils et versions relevés","Recorded tools and versions")}</h3><ul>${s.map(({calcul:p,versions:c})=>`<li>${n(r({app:p.app,nom:p.nom}))}${c.length?` — ${c.map(n).join(", ")}`:""}</li>`).join("")}</ul>`),o.hypotheses){const p=o.hypotheses.split(/\r?\n/).map(c=>n(c)).join("<br>");l.push(`<h3>${e("Hypothèses","Assumptions")}</h3><p class="hypotheses">${p}</p>`)}return l.length||l.push(`<p>${e("Aucune généralité renseignée.","No general information recorded.")}</p>`),l.join(`
`)}function N(i,e,r){const o=j(e),t=[];for(const{element:s,feuilles:l}of R(i)){const p=l.map(({calcul:c,feuille:u})=>{const a=d.resultatsDeFeuille(c,u.id),h=A(c,u);let m="—",g="—";if(a&&a!=="perime"){m=k(a.tauxMax,e);const f=Array.isArray(a.taux)?a.taux.find(v=>v.cle===a.verificationDeterminante):null;f&&(g=`${n(f.nom??"")}${f.casDeterminant?` [${n(f.casDeterminant)}]`:""}`)}return`<tr><td>${n(u.nom)}</td><td>${n(r({app:c.app,nom:c.nom}))}</td>
<td class="v-${n(h)}">${o[h]??n(h)}</td><td class="taux">${m}</td><td>${g}</td></tr>`});t.push(`<h3>${n(d.cheminDuNoeud(i,s.id).join(" › ")||s.nom)}</h3>
<table><thead><tr><th>${e("Feuille","Sheet")}</th><th>${e("Outil","Tool")}</th><th>${e("Verdict","Verdict")}</th><th>${e("Taux max","Max ratio")}</th><th>${e("Vérification déterminante","Governing check")}</th></tr></thead>
<tbody>${p.join("")}</tbody></table>`)}return t.length?t.join(`
`):`<p>${e("Aucune feuille à justifier dans ce projet.","No sheet to justify in this project.")}</p>`}function C(i,e,r,o){const t=$(i.generalites),s=t.revisions.length?t.revisions[t.revisions.length-1]:null,l=[[e("Références","References"),t.references],[e("Maître d'ouvrage","Client"),t.maitreOuvrage],[e("Bureau d'études","Design office"),t.bureau],[e("Auteur","Author"),t.auteur],[e("Vérificateur","Checker"),t.verificateur],[e("Date","Date"),o]].filter(([,a])=>a),p=t.revisions.length?`<h2 class="garde-h">${e("Révisions","Revisions")}</h2>
<table class="revisions"><thead><tr><th>${e("Indice","Revision")}</th><th>${e("Date","Date")}</th><th>${e("Objet","Subject")}</th></tr></thead>
<tbody>${t.revisions.map(a=>`<tr><td>${n(a.indice)}</td><td>${n(a.date)}</td><td>${n(a.objet)}</td></tr>`).join("")}</tbody></table>`:"",c=y(x(b(i)),e,r),u=`<div class="pied">${n(i.nom)}${s?` · ${e("Indice","Revision")} ${n(s.indice)}`:""}</div>`;return`<!doctype html>
<html lang="${e("fr","en")}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e("Rapport de projet","Project report")} — ${n(i.nom)}</title>
<style>
body{font:14px/1.45 system-ui,sans-serif;color:#1d1c1a;background:#fff;max-width:900px;margin:0 auto;padding:24px 16px}
h1{font-size:24px;margin:0 0 4px}h2{font-size:16px;margin:26px 0 8px}h3{font-size:14px;margin:16px 0 4px}
.garde{break-after:page;page-break-after:always;min-height:60vh;padding-top:32px}
.garde-h{font-size:14px;margin-top:22px}
.surtitre{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#6a6862}
.garde-date{color:#6a6862;margin:2px 0 18px}
.garde table.infos{width:auto;min-width:60%}
.garde table.infos th{width:14em;background:#f4f3ef;font-weight:600}
table{border-collapse:collapse;width:100%;margin:4px 0 10px}
th,td{border:1px solid #c8c6c0;padding:5px 8px;text-align:left;vertical-align:top}
th{background:#f4f3ef}
td.taux{font-family:ui-monospace,Consolas,monospace;white-space:nowrap}
.v-ok{color:#2e7d4f}.v-alerte{color:#b26a00}.v-ko{color:#b3261e}.v-perime,.v-aucun{color:#6a6862}
.hypotheses{margin:4px 0 10px}
.sommaire ol{margin:4px 0 8px;padding-left:1.4em}
.sommaire a{color:#1d1c1a}
.pied{margin-top:26px;padding-top:6px;border-top:1px solid #c8c6c0;color:#6a6862;font-size:12px}
.imprimer{font:inherit;padding:5px 12px;margin-bottom:12px}
@media print{.imprimer{display:none}.garde{min-height:auto;padding-top:0}
.pied{position:fixed;bottom:0;left:0;right:0;margin:0;background:#fff}tr{break-inside:avoid}}
</style></head><body>
<button class="imprimer" onclick="print()">${e("Imprimer","Print")}</button>
<section class="garde">
<p class="surtitre">${e("Rapport de projet","Project report")}</p>
<h1>${n(i.nom)}</h1>
<p class="garde-date">${n(o??"")}</p>
${l.length?`<table class="infos"><tbody>${l.map(([a,h])=>`<tr><th>${a}</th><td>${n(h)}</td></tr>`).join("")}</tbody></table>`:""}
${p}
</section>
<nav class="sommaire"><h2 class="garde-h">${e("Sommaire","Contents")}</h2><ol>
<li><a href="#generalites">1. ${e("Généralités","General information")}</a></li>
<li><a href="#registre">2. ${e("Registre de conformité","Compliance register")}</a></li>
<li><a href="#synthese">3. ${e("Synthèse par élément","Summary by element")}</a></li>
</ol></nav>
<h2 id="generalites">1. ${e("Généralités","General information")}</h2>
${S(i,e,r)}
<h2 id="registre">2. ${e("Registre de conformité","Compliance register")}</h2>
${c}
<h2 id="synthese">3. ${e("Synthèse par élément","Summary by element")}</h2>
${N(i,e,r)}
${u}
</body></html>`}export{$ as generalitesPropres,C as rapportDeProjetHtml};