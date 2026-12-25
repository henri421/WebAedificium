import*as s from"./lot.js";import*as c from"./syntheses.js";function u(e){return!!e&&typeof e=="object"&&e.format===s.FORMAT_LOT}function d(e,t){const n=s.controlerLot(e,t);let o=0,r=0,l=0;if(e&&Array.isArray(e.elements))for(const i of e.elements){o+=1;for(const p of Array.isArray(i?.calculs)?i.calculs:[])r+=1,l+=Array.isArray(p?.feuilles)?p.feuilles.length:0}return{erreurs:n,elements:o,calculs:r,feuilles:l,aRemplir:s.feuillesARemplir(e)}}const a=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function m(e,t){const n=`<p>${e.elements} ${t("élément(s)","element(s)")} · ${e.calculs} ${t("calcul(s)","calculation(s)")} · ${e.feuilles} ${t("feuille(s)","sheet(s)")}</p>`;if(e.erreurs.length)return`${n}<p class="pj-rappel">${t("Fichier refusé : rien n’a été importé.","File refused: nothing was imported.")}</p>
      <ul class="pj-erreurs">${e.erreurs.map(r=>`<li><code>${a(r.chemin||"/")}</code> : ${a(r.message)}</li>`).join("")}</ul>`;const o=e.aRemplir.length?`<p>${t("Feuilles à remplir (créées aux valeurs par défaut, en étude) :","Sheets to fill in (created with default values, as study):")}</p>
      <ul>${e.aRemplir.map(r=>`<li>${a(r)}</li>`).join("")}</ul>`:"";return`${n}${o}<p class="pj-note">${t("Les données de chaque feuille ne sont contrôlées qu’à son ouverture dans son outil : les feuilles importées restent « non calculé » jusque-là.","Each sheet’s data is only checked when it is opened in its tool: imported sheets stay “not computed” until then.")}</p>`}function f(e,t,n,o){const r=(l,i)=>n==="en"?i:l;return`<!doctype html>
<html lang="${n}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${a(t)}</title>
<style>
body{font:13px/1.4 'Source Sans 3',system-ui,sans-serif;color:#15191e;background:#fff;margin:0 auto;padding:20px 16px;max-width:1200px}
h1{font-size:20px;margin:0 0 2px}h2{font-size:15px;margin:20px 0 6px}.sous{color:#444d57;margin:0 0 10px}
table.grandeurs{border-collapse:collapse;width:100%}th,td{border:1px solid #b7bec5;padding:4px 7px;text-align:left;vertical-align:top;font-weight:400}
thead th{background:#eef0f2}tr.cmp-groupe th{background:#eef0f2;font-weight:600}
td.nombre{font-variant-numeric:tabular-nums;text-align:right}td.unite{color:#444d57}
.cmp-max{background:#d7e6f7}.cmp-differe{background:#d7e6f7}.cmp-ok{color:#1f6f3f}.cmp-alerte{color:#8a6d00}.cmp-ko{color:#a52121}
.cmp-perime,.cmp-aucun{color:#444d57;background:#eef0f2}.note{color:#444d57;font-size:12px;margin:4px 0}
button{font:inherit;padding:5px 12px;margin-bottom:10px}
@media print{@page{size:A4 landscape;margin:12mm}button{display:none}tr{break-inside:avoid}thead{display:table-header-group}}
</style></head><body>
<button onclick="print()">${r("Imprimer","Print")}</button>
<h1>${a(t)}</h1><p class="sous">${a(o)}</p>
${e.map(l=>c.tableauEnHtml(l,n)).join(`
`)}
</body></html>`}export{u as estUnLot,f as pageTableaux,m as rapportHtml,d as rapportLot};