/*
 * Page « Chantier » du hub : etat de chaque outil et apps prevues.
 * Donnees seules, a mettre a jour a la main a chaque lot. Chaque texte est
 * une paire [francais, anglais]. Charge AVANT hub.js (script classique) :
 * `renderChantier` est appelee par le routeur, une fois `EN` defini.
 */
const CHANTIER_DATE = ["05/12/2026", "5 Dec 2026"];

/* Etats : "ok" a jour, "prevu" changements prevus, "cours" travail en cours. */
const CHANTIER_ETATS = {
  ok: ["À jour", "Up to date"],
  prevu: ["Changements prévus", "Changes planned"],
  cours: ["En cours", "In progress"],
};

const A_FAIRE = ["À faire", "To do"];
const FAIT = ["Fait", "Done"];
const EN_COURS = ["En cours", "In progress"];
const NON = ["Non", "No"];
const G2_PREVUE = ["Non, prévue", "No, planned"];
const OUI = ["Oui, bascule sans ressaisie", "Yes, switch without re-entry"];
const RIEN = ["—", "—"];
const OUI_TIERS = ["Oui", "Yes"];

/*
 * Outils publies. Colonnes : nom, norme, etat, 2e generation, classeur Excel,
 * verification independante, verifie par un tiers (oui ou non), prochains changements.
 */
const CHANTIER_OUTILS = [
  [["Combinaisons d'actions", "Combinations of actions"], "EN 1990", "ok", G2_PREVUE, RIEN,
    ["Calcul à la main", "Hand calculation"], RIEN, RIEN],
  [["Équilibre statique", "Static equilibrium"], "EN 1990", "ok", G2_PREVUE, FAIT,
    ["Calcul à la main (mur poids)", "Hand calculation (gravity wall)"], RIEN, RIEN],
  [["Neige et vent", "Snow and wind"], "EN 1991", "ok", G2_PREVUE, FAIT,
    ["Calcul à la main (halle courante)", "Hand calculation (standard hall)"], RIEN, RIEN],
  [["Silos", "Silos"], "EN 1991-4", "ok", G2_PREVUE, FAIT,
    ["8 cas recalculés par un script indépendant", "8 cases recomputed by an independent script"], RIEN, RIEN],
  [["Vérification de sections", "Section check"], "EN 1992", "ok", G2_PREVUE, FAIT,
    ["Protocole de comparaison écrit", "Comparison protocol written"], NON,
    ["Fissuration (M_cr, états I et II, diagrammes) : fait le 30/11", "Cracking (M_cr, states I and II, diagrams): done on 30 Nov"]],
  [["Poutres continues", "Continuous beams"], "EN 1992 · EN 1993", "ok", G2_PREVUE, FAIT,
    ["Calcul à la main (deux cas)", "Hand calculation (two cases)"], RIEN, RIEN],
  [["Dalle", "Slab"], "EN 1992", "prevu", OUI, FAIT,
    ["Tests calculés à la main (isostatique, deux travées, console, flèche)", "Hand-calculated tests (simply supported, two spans, cantilever, deflection)"], NON,
    ["v0.2.0 du 05/12 : espacements et chapeaux d'extrémité 2004 corrigés (9.3.1.1(3), 9.3.1.2(2)) ; 2e génération : dispositions (tableau 12.2), limites et ouverture des fissures selon l'exposition (9.2), l/d du tableau 9.3, flèche avec E_c,eff 2023 ; l/d pour information quand la flèche est calculée. À venir : flexion ELU au profil 2023 (beton-ec2), charges localisées (largeur participante de l'annexe LU/BE, texte à fournir), catalogue des treillis, comparaison logicielle", "v0.2.0 of 5 Dec: 2004 spacings and end-support top bars corrected (9.3.1.1(3), 9.3.1.2(2)); 2nd generation: detailing (Table 12.2), crack limits and width by exposure class (9.2), l/d from Table 9.3, deflection with the 2023 E_c,eff; l/d for information where the deflection is calculated. To come: ULS bending with the 2023 profile (beton-ec2), concentrated loads (effective width of the LU/BE annex, text to be supplied), mesh catalogue, software comparison"]],
  [["Colonne EC2", "EC2 column"], "EN 1992", "ok", G2_PREVUE, FAIT,
    ["Calcul à la main (poteau 400), courbe N-M de référence figée", "Hand calculation (400 column), frozen reference N-M curve"], OUI_TIERS,
    ["Poteau B1 comparé à SCIA Engineer (annexe luxembourgeoise) ; branche inclinée de l'acier et pivot A (ε_ud) : fait le 02/12 ; cas chargé (second ordre) à comparer", "Column B1 compared with SCIA Engineer (Luxembourg annex); inclined steel branch and pivot A (ε_ud): done on 2 Dec; loaded case (second order) to compare"]],
  [["Poinçonnement", "Punching shear"], "EN 1992", "ok", G2_PREVUE, FAIT,
    ["Tests unitaires calculés à la main", "Hand-calculated unit tests"], NON, RIEN],
  [["Cisaillement à l'interface", "Shear at the interface"], "EN 1992", "ok", OUI, FAIT,
    ["Calcul à la main (prédalle)", "Hand calculation (precast plank)"], RIEN, RIEN],
  [["Ancrages et recouvrements", "Anchorage and laps"], "EN 1992", "ok", G2_PREVUE, FAIT,
    ["Calcul à la main (HA16, C25/30)", "Hand calculation (H16, C25/30)"], RIEN, RIEN],
  [["Enrobage et classes d'exposition", "Cover and exposure classes"], "EN 1992", "ok", G2_PREVUE, RIEN, RIEN, RIEN, RIEN],
  [["Bielle-tirant", "Strut-and-tie"], "EN 1992", "prevu", G2_PREVUE, FAIT,
    ["4 cas d'école publiés (Darwin et al. 17.1 à 17.3, Structville), chargeables dans l'app", "4 published textbook cases (Darwin, Dolan, Nilson 17.1 to 17.3; Structville), loadable in the app"], RIEN,
    ["Solveur sans diagonales sans effort : fait le 30/11 ; exemples publiés et contrainte de nœud par face (§6.5.4) : fait le 03/12 ; champs de contraintes", "Solver without zero-force diagonals: done on 30 Nov; published examples and node stress per face (6.5.4): done on 3 Dec; stress fields"]],
  [["Armature minimale de fissuration", "Minimum crack-control reinforcement"], "EN 1992", "ok", G2_PREVUE, RIEN,
    ["Tests du hub", "Hub tests"], RIEN, RIEN],
  [["Sections acier", "Steel sections"], "EN 1993", "ok", G2_PREVUE, FAIT,
    ["Calcul à la main, catalogue publié (HEB 200, IPE 300)", "Hand calculation, published catalogue (HEB 200, IPE 300)"], RIEN,
    ["M_cr selon le cas de chargement, les appuis dans le plan (encastrée, console) et les conditions d'extrémité (k, k_w), par éléments finis validés sur des solutions exactes : fait le 01/12", "M_cr from the load case, in-plane supports (fixed, cantilever) and end conditions (k, k_w), by finite elements checked against exact solutions: done on 1 Dec"]],
  [["Assemblages soudés et boulonnés", "Welded and bolted joints"], "EN 1993", "ok", G2_PREVUE, FAIT,
    ["Calcul à la main (cas de cours)", "Hand calculation (course cases)"], RIEN, RIEN],
  [["Poutre mixte", "Composite beam"], "EN 1994", "prevu", G2_PREVUE, FAIT,
    ["Tests de chaque vérification contre le noyau", "Tests of each check against the core"], NON,
    ["Exemple publié à comparer ; application publiée le 03/12", "Published example to compare; application published on 3 Dec"]],
  [["Regards en maçonnerie", "Masonry manholes"], "EN 1996", "ok", G2_PREVUE, RIEN, RIEN, RIEN, RIEN],
  [["Murs en maçonnerie", "Masonry walls"], "EN 1996", "ok", G2_PREVUE, FAIT,
    ["Tests unitaires calculés à la main", "Hand-calculated unit tests"], NON, RIEN],
  [["Fondations superficielles", "Shallow foundations"], "EN 1997 · EN 1992", "prevu", OUI, FAIT,
    ["Exemple JRC 2013 A.3, en partie (N_q, N_γ) ; béton armé : tests calculés à la main", "JRC 2013 example A.3, in part (N_q, N_γ); reinforced concrete: hand-calculated tests"], NON,
    ["Béton armé de la semelle (EN 1992-1-1:2004) publié le 04/12, en vérification : flexion par bielle et console, tranchant, poinçonnement (6.4.4(2)), ancrages et attentes ; fût et encuvement à venir", "Reinforced concrete of the footing (EN 1992-1-1:2004) published on 4 Dec, under review: bending by strut and cantilever, shear, punching (6.4.4(2)), anchorages and starter bars; pedestal and socket to come"]],
  [["Stabilité de talus", "Slope stability"], "EN 1997", "ok", OUI, FAIT,
    ["Cas d'école (fouille en argile)", "Textbook case (excavation in clay)"], RIEN,
    ["Spencer, Morgenstern-Price, Janbu ; blocs, entrée-sortie, polyligne ; matériaux en polygones ; renforts (géosynthétiques, clous, tirants) : fait le 30/11", "Spencer, Morgenstern-Price, Janbu; blocks, entry-exit, polyline; polygon materials; reinforcements (geosynthetics, nails, anchors): done on 30 Nov"]],
  [["Mur en sol renforcé", "Reinforced soil wall"], "EN 1997", "ok", OUI, FAIT,
    ["Cas d'école (terre armée)", "Textbook case (reinforced earth)"], RIEN,
    ["Lits libres (cote, longueur), crête quelconque (talus, bermes, coins d'essai), parement incliné jusqu'à 20° ; pente renforcée (cercles et blocs, Bishop, Spencer, Janbu) : fait le 30/11", "Free layers (level, length), arbitrary crest (slope, berms, trial wedges), battered facing up to 20°; reinforced slope (circles and blocks, Bishop, Spencer, Janbu): done on 30 Nov"]],
  [["Pieux", "Piles"], "EN 1997", "ok", OUI, FAIT,
    ["Exemple publié JRC 2013 A.8 (pieu foré, CPT)", "Published example JRC 2013 A.8 (bored pile, CPT)"], RIEN, RIEN],
  [["Radier", "Raft"], "EN 1997", "ok", OUI, FAIT, RIEN, RIEN, RIEN],
  [["Poussées", "Earth pressure"], "EN 1997", "prevu", OUI, FAIT,
    ["Tests calculés à la main (Rankine, nappe, combinaisons, EAB)", "Hand-calculated tests (Rankine, water, combinations, EAB)"], NON,
    ["Publiée le 04/12, en vérification : formes EAB relevées sur les figures à valider, compactage sans source, comparaison logicielle à faire ; poussée minimale corrigée le 04/12 (surcharge avec φ_k, non drainé en contraintes effectives : EAB R 6, 4 et R 95, 3), apps réceptrices du diagramme", "Published on 4 Dec, under review: EAB shapes read from the figures to be checked, compaction without source, software comparison to do; minimum earth pressure corrected on 4 Dec (surcharge with φ_k, undrained in effective stresses: EAB R 6, 4 and R 95, 3), receiving apps for the diagram"]],
  [["Renforcements composites", "Composite strengthening"], "EN 1992", "prevu", OUI, FAIT,
    ["Exemples publiés CNR-DT 200 (2004, R1, R2 ex. 1 et 3), attendus recalculés par un script indépendant", "Published CNR-DT 200 examples (2004, R1, R2 ex. 1 and 3), expected values recomputed by an independent script"], NON,
    ["Publiée le 05/12 : flexion des poutres et des dalles, service J.9, tranchant J.8.2.3 (annexe J) ; à venir : recherche de variantes, confinement, FRCM, tranchant dans le classeur Excel", "Published on 5 Dec: beam and slab bending, service J.9, shear J.8.2.3 (Annex J); to come: search for variants, confinement, FRCM, shear in the Excel workbook"]],
  [["Parois", "Embedded walls"], "EN 1997", "prevu", OUI, FAIT,
    ["Exemples publiés JRC 2013 A.6 et A.7, cas d'école (palplanches)", "Published examples JRC 2013 A.6 and A.7, textbook case (sheet piles)"],
    NON,
    ["Berlinoise : butée spatiale (DIN 4085), poussée arrêtée au fond, poussée minimale (EAB R 4), surlongueur forfaitaire ou de Lackner (EAB R 26, EAU 8.2.9), équilibre vertical sans actions variables favorables (EAB R 9) : fait le 02/12 ; comparaison GGU en cours, butée de Weißenbach et K_p plan DIN 4085 à venir ; blindage bois à venir. Redistribution par la figure de l’EAB (R 69, R 70, moteur commun sol-ec7) : fait le 04/12. Poussée minimale comparée par couche, surcharge avec φ_k (EAB R 4, 4 b et R 6, 4), point par point (GGU) au choix : fait le 04/12", "Soldier-pile wall: spatial passive resistance (DIN 4085), active pressure stopped at excavation level, minimum earth pressure (EAB R 4), fixed or Lackner embedment extension (EAB R 26, EAU 8.2.9), vertical equilibrium without favourable variable actions (EAB R 9): done on 2 Dec; GGU comparison in progress, Weißenbach passive resistance and plane DIN 4085 K_p to come; timber lagging to come. Redistribution by the EAB figure (R 69, R 70, shared sol-ec7 engine): done on 4 Dec. Minimum earth pressure compared layer by layer, surcharge with φ_k (EAB R 4, 4 b and R 6, 4), point by point (GGU) as an option: done on 4 Dec"]],
  [["Murs en L", "L-shaped walls"], "EN 1997 · EN 1992", "ok", OUI, FAIT,
    ["Cas d'école (talus, mur poids), cas de référence", "Textbook cases (sloping backfill, gravity wall), reference case"], RIEN,
    ["Ferraillage dessiné, diagrammes M et V, armatures en aire ou en diamètre et espacement : fait le 30/11", "Reinforcement drawing, M and V diagrams, bars as area or diameter and spacing: done on 30 Nov"]],
  [["Schéma statique", "Structural diagram"], ["Hors Eurocode", "Outside the Eurocodes"], "ok", RIEN, RIEN, RIEN, RIEN, RIEN],
  [["EC2 2e génération (blog)", "EC2 2nd generation (blog)"], "EN 1992-1-1:2023", "cours", ["Oui (c'est son objet)", "Yes (its purpose)"], RIEN,
    ["Calcul à la main par article", "Hand calculation for each article"], RIEN, ["Articles restants (redistribution, second ordre, imperfections…)", "Remaining articles (redistribution, second order, imperfections…)"]],
];

/* Apps prevues, pas encore construites. Colonnes : nom, norme, contenu, ou en est-on. */
const CHANTIER_PREVUES = [
  [["Bois", "Timber"], "EN 1995", ["Éléments, puis assemblages", "Members, then joints"], ["Fiche prête (priorité 1)", "Card ready (priority 1)"]],
  [["Charges", "Loads"], "EN 1991", ["Compositions de charges surfaciques, linéiques et ponctuelles", "Area, line and point load build-ups"], ["Vague V1", "Wave V1"]],
  [["Linteau", "Lintel"], "EN 1992 · EN 1996", ["Travée isolée, effet de voûte, appui sur maçonnerie", "Single span, arching effect, bearing on masonry"], ["Vague V1", "Wave V1"]],
  [["Voile", "Wall"], "EN 1992", ["Voile armé ou non armé, flambement", "Reinforced or plain wall, buckling"], ["Vague V1", "Wave V1"]],
  [["Tirants de paroi", "Wall anchors"], "EN 1997", ["Tirants d'ancrage d'une paroi", "Ground anchors of a retaining wall"], ["Fiche prête (avec le clouage)", "Card ready (with soil nailing)"]],
  [["Clouage des sols", "Soil nailing"], "EN 1997", ["Clous et tirants d'ancrage", "Nails and ground anchors"], ["Fiche prête", "Card ready"]],
  [["Tassements", "Settlements"], "EN 1997", ["Remblai sur sol compressible, consolidation", "Embankment on soft soil, consolidation"], ["Fiche prête", "Card ready"]],
  [["Béton précontraint", "Prestressed concrete"], "EN 1992", ["Pertes, phases, décompression", "Losses, stages, decompression"], ["Fiche prête", "Card ready"]],
  [["Résistance au feu", "Fire resistance"], "EN 1992-1-2 · EN 1993-1-2", ["Tables, puis méthodes simplifiées", "Tables, then simplified methods"], ["Plan écrit, non commencé", "Plan written, not started"]],
  [["Semelles en bielles-tirants", "Strut-and-tie footings"], "EN 1992", ["Semelles sur pieux et semelles épaisses", "Pile caps and thick footings"], ["Plan écrit, non commencé", "Plan written, not started"]],
  [["Portique 2D", "2D frame"], ["Hors Eurocode", "Outside the Eurocodes"], ["Analyse de portique plan", "Plane frame analysis"], ["Plan écrit, non commencé", "Plan written, not started"]],
  [["Ouvrages provisoires", "Temporary works"], "EN 12812", ["Pression du béton frais, étaiement", "Fresh concrete pressure, falsework"], ["En attente", "On hold"]],
];

function renderChantier(view) {
  const t = (p) => (Array.isArray(p) ? (EN ? p[1] : p[0]) : p);
  const etat = (e) => `<span class="etat etat-${e}">${t(CHANTIER_ETATS[e])}</span>`;
  const outils = CHANTIER_OUTILS.map(([nom, norme, e, g2, xl, val, logi, suite]) =>
    `<tr><td class="l"><b>${t(nom)}</b></td><td class="l">${t(norme)}</td><td>${etat(e)}</td><td class="l">${t(g2)}</td>` +
    `<td>${t(xl)}</td><td class="l">${t(val)}</td><td>${t(logi === RIEN ? NON : logi)}</td><td class="l">${t(suite)}</td></tr>`).join("");
  const prevues = CHANTIER_PREVUES.map(([nom, norme, contenu, ou]) =>
    `<tr><td class="l"><b>${t(nom)}</b></td><td class="l">${t(norme)}</td><td class="l">${t(contenu)}</td><td class="l">${t(ou)}</td></tr>`).join("");
  view.innerHTML = `
    <div class="chantier">
      <h1>${EN ? "Work in progress" : "Chantier"}</h1>
      <p>${EN
        ? `State of each tool on ${t(CHANTIER_DATE)}: whether it will change, whether it handles the 2nd generation of the Eurocodes, how it was checked, and the apps planned next.`
        : `État de chaque outil au ${t(CHANTIER_DATE)} : s'il va changer, s'il traite la 2<sup>e</sup> génération des Eurocodes, comment il a été vérifié, et les apps prévues.`}</p>
      <div class="table-defile"><table>
        <caption>${EN ? "Published tools" : "Outils publiés"}</caption>
        <thead><tr>
          <th class="l">${EN ? "Tool" : "Outil"}</th><th class="l">${EN ? "Standard" : "Norme"}</th><th>${EN ? "State" : "État"}</th>
          <th class="l">${EN ? "2nd generation" : "2<sup>e</sup> génération"}</th><th>${EN ? "Excel workbook" : "Classeur Excel"}</th>
          <th class="l">${EN ? "Independent check" : "Vérification indépendante"}</th><th>${EN ? "Checked by a third party" : "Vérifié par un tiers"}</th>
          <th class="l">${EN ? "Next changes" : "Prochains changements"}</th>
        </tr></thead>
        <tbody>${outils}</tbody>
      </table></div>
      <div class="table-defile"><table>
        <caption>${EN ? "Planned apps, not built yet" : "Apps prévues, pas encore construites"}</caption>
        <thead><tr>
          <th class="l">${EN ? "App" : "App"}</th><th class="l">${EN ? "Standard" : "Norme"}</th>
          <th class="l">${EN ? "Content" : "Contenu"}</th><th class="l">${EN ? "Where it stands" : "Où on en est"}</th>
        </tr></thead>
        <tbody>${prevues}</tbody>
      </table></div>
      <p class="foot">${EN
        ? "Checked by a third party: compared with commercial software or by an outside engineer; a tool is marked yes only once the results are back. Every tool will take the 2nd generation of the Eurocodes."
        : "Vérifié par un tiers : comparé à un logiciel du commerce ou par un ingénieur extérieur ; un outil n'est marqué oui qu'une fois les résultats revenus. Tous les outils accueilleront la 2<sup>e</sup> génération des Eurocodes."}</p>
    </div>`;
}
