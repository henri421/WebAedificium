import*as a from"./projets.js";const s=r=>String(r).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),p=["ko","perime","alerte","ok","aucun"];function S(r,e,x,b){const f={ok:`✓ ${e("Vérifié","Verified")}`,alerte:`! ${e("À examiner","To review")}`,ko:`✗ ${e("Non vérifié","Not verified")}`,perime:`↻ ${e("À recalculer","To recompute")}`,aucun:`– ${e("Sans verdict","No verdict")}`},l=Object.fromEntries(p.map(t=>[t,0])),m=[],h=(t,i)=>{const o=a.resultatsDeFeuille?a.resultatsDeFeuille(t,i.id):null;return o&&o!=="perime"?o:null},$=a.elements(r).some(t=>t.calculs.some(i=>i.feuilles.some(o=>o.statut==="justifier"&&h(i,o)))),y=t=>t===1/0?"∞":e(t.toFixed(3).replace(".",","),t.toFixed(3)),j=(t,i)=>{const o=h(t,i);if(!o||o.tauxMax===null)return"—";const n=o.taux.find(c=>c.cle===o.verificationDeterminante);return`${y(o.tauxMax)}${n?` — ${s(n.nom)}${n.casDeterminant?` [${s(n.casDeterminant)}]`:""}`:""}`};for(const t of a.elements(r)){const i=[];for(const o of t.calculs)for(const n of o.feuilles){if(n.statut!=="justifier")continue;const c=a.verdictDeFeuille(o,n.id)??"aucun";l[c]+=1;const v=n.origine?o.feuilles.find(d=>d.id===n.origine)?.nom:null,g=Object.entries(n.surcharges).map(([d,N])=>`${s(a.clesDuChemin(d).join(" › "))} = ${s(JSON.stringify(N))}`).join("<br>"),w=v?`${e("D'après","Based on")} ${s(v)}${g?`<br>${g}`:""}`:e("Feuille complète","Complete sheet");i.push(`<tr><td>${s(x(o))}</td><td>${s(n.nom)}</td><td class="v-${c}">${f[c]}</td>${$?`<td class="taux">${j(o,n)}</td>`:""}<td>${w}</td></tr>`)}i.length!==0&&m.push(`<h2>${s(a.cheminDuNoeud(r,t.id).join(" › "))}</h2>
<table><thead><tr><th>${e("Calcul","Calculation")}</th><th>${e("Feuille","Sheet")}</th><th>${e("Verdict","Verdict")}</th>${$?`<th>${e("Taux max — vérification déterminante","Max ratio — governing check")}</th>`:""}<th>${e("Données","Data")}</th></tr></thead>
<tbody>${i.join("")}</tbody></table>`)}const u=p.reduce((t,i)=>t+l[i],0),D=p.filter(t=>l[t]>0).map(t=>`<span class="v-${t}">${f[t]} : ${l[t]}</span>`).join(" · "),k=u>l.ok?`<p class="reserve">${e("Toutes les feuilles ne sont pas vérifiées : voir les lignes signalées.","Not every sheet is verified: see the flagged rows.")}</p>`:"";return`<!doctype html>
<html lang="${e("fr","en")}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e("Note de projet","Project note")} — ${s(r.nom)}</title>
<style>
body{font:14px/1.45 'Source Sans 3',system-ui,sans-serif;color:#15191e;background:#fff;max-width:900px;margin:0 auto;padding:24px 16px}
h1{font-size:22px;margin:0 0 2px}h2{font-size:15px;margin:22px 0 6px}
.sous{color:#444d57;margin:0 0 12px}.reserve{font-weight:600;color:#a52121}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #b7bec5;padding:5px 8px;text-align:left;vertical-align:top}th{background:#eef0f2}
.v-ok{color:#1f6f3f}.v-alerte{color:#8a6d00}.v-ko{color:#a52121}.v-perime,.v-aucun{color:#444d57}
.portee{margin-top:22px;color:#444d57;font-size:12px}
td.taux{font-variant-numeric:tabular-nums;white-space:nowrap}
button{font:inherit;padding:5px 12px;margin-bottom:12px}
@media print{button{display:none}tr{break-inside:avoid}}
</style></head><body>
<button onclick="print()">${e("Imprimer","Print")}</button>
<h1>${s(r.nom)}</h1>
<p class="sous">${e("Note de projet","Project note")} · ${s(b)} · ${u} ${e("feuille(s) à justifier","sheet(s) to justify")}</p>
${u?`<p>${D}</p>${k}`:`<p>${e("Aucune feuille à justifier dans ce projet.","No sheet to justify in this project.")}</p>`}
${m.join(`
`)}
<p class="portee">${e("Synthèse des dernières valeurs enregistrées. Le détail des vérifications figure dans la note de calcul de chaque outil.","Summary of the last saved values. Detailed checks are in the calculation note of each tool.")}</p>
</body></html>`}export{S as noteDeProjetHtml};