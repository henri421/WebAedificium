import*as i from"./lot.js";import*as c from"./syntheses.js";function u(e){return!!e&&typeof e=="object"&&e.format===i.FORMAT_LOT}function m(e,t){const r=i.controlerLot(e,t);let n=0,o=0,a=0;if(e&&Array.isArray(e.elements))for(const s of e.elements){n+=1;for(const p of Array.isArray(s?.calculs)?s.calculs:[])o+=1,a+=Array.isArray(p?.feuilles)?p.feuilles.length:0}return{erreurs:r,elements:n,calculs:o,feuilles:a,aRemplir:i.feuillesARemplir(e)}}const l=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function d(e,t){const r=`<p>${e.elements} ${t("élément(s)","element(s)")} · ${e.calculs} ${t("calcul(s)","calculation(s)")} · ${e.feuilles} ${t("feuille(s)","sheet(s)")}</p>`;if(e.erreurs.length)return`${r}<p class="pj-rappel">${t("Fichier refusé : rien n’a été importé.","File refused: nothing was imported.")}</p>
      <ul class="pj-erreurs">${e.erreurs.map(o=>`<li><code>${l(o.chemin||"/")}</code> : ${l(o.message)}</li>`).join("")}</ul>`;const n=e.aRemplir.length?`<p>${t("Feuilles à remplir (créées aux valeurs par défaut, en étude) :","Sheets to fill in (created with default values, as study):")}</p>
      <ul>${e.aRemplir.map(o=>`<li>${l(o)}</li>`).join("")}</ul>`:"";return`${r}${n}<p class="pj-note">${t("Les données de chaque feuille ne sont contrôlées qu’à son ouverture dans son outil : les feuilles importées restent « non calculé » jusque-là.","Each sheet’s data is only checked when it is opened in its tool: imported sheets stay “not computed” until then.")}</p>`}function f(e,t,r,n){const o=(a,s)=>r==="en"?s:a;return`<!doctype html>
<html lang="${r}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${l(t)}</title>
<style>
body{font:13px/1.4 system-ui,sans-serif;color:#1d1c1a;background:#fff;margin:0 auto;padding:20px 16px;max-width:1200px}
h1{font-size:20px;margin:0 0 2px}h2{font-size:15px;margin:20px 0 6px}.sous{color:#6a6862;margin:0 0 10px}
table.grandeurs{border-collapse:collapse;width:100%}th,td{border:1px solid #c8c6c0;padding:4px 7px;text-align:left;vertical-align:top;font-weight:400}
thead th{background:#f4f3ef}tr.cmp-groupe th{background:#f4f3ef;text-transform:uppercase;font-size:11px;letter-spacing:.05em}
td.nombre{font-family:ui-monospace,Consolas,monospace;text-align:right}td.unite{color:#6a6862}
.cmp-max{background:#eaf1f9}.cmp-differe{background:#eaf1f9}.cmp-ok{color:#2e7d4f}.cmp-alerte{color:#b26a00}.cmp-ko{color:#b3261e}
.cmp-perime,.cmp-aucun{color:#8a8880;background:#f7f6f3}.note{color:#6a6862;font-size:12px;margin:4px 0}
button{font:inherit;padding:5px 12px;margin-bottom:10px}
@media print{@page{size:A4 landscape;margin:12mm}button{display:none}tr{break-inside:avoid}thead{display:table-header-group}}
</style></head><body>
<button onclick="print()">${o("Imprimer","Print")}</button>
<h1>${l(t)}</h1><p class="sous">${l(n)}</p>
${e.map(a=>c.tableauEnHtml(a,r)).join(`
`)}
</body></html>`}export{u as estUnLot,f as pageTableaux,d as rapportHtml,m as rapportLot};