# Projet Aedificium : manuel pour une IA

Ce manuel explique à une IA comment décrire **un projet complet** de la suite Aedificium dans
un seul fichier, au format `aedificium-lot/1`. L’ingénieur importe ce fichier dans « Mes
projets » (bouton « Importer un fichier (projet ou fichier d’IA)… », ou « Ajouter un fichier
d’IA… » dans un projet ouvert). Le hub affiche un rapport avant d’écrire quoi que ce soit.

Un fichier produit par une IA se relit dans chaque outil : l’ingénieur reste responsable des
calculs, des hypothèses et des paramètres retenus.

## Ce qu’est un projet

- **Dossiers** : rangement libre (niveau, zone, lot), sur plusieurs niveaux.
- **Éléments** : un repère de l’ingénieur (P1, Po3, M1…). Un élément regroupe les calculs de
  toutes les apps qui le concernent.
- **Calculs** : une app pour un élément (par exemple le mur M1 dans l’app `mur-en-l`).
- **Feuilles** : les variantes d’un calcul. Une feuille est soit **complète** (`donnees` : le
  fichier complet de l’app), soit **héritée** d’une autre feuille du même calcul (`d_apres`),
  avec seulement ce qui change (`modifie`). Statut `justifier` (part dans la note de projet,
  par défaut) ou `etude` (piste en cours).

## Le format `aedificium-lot/1`

| Champ | Où | Contenu |
| --- | --- | --- |
| `format` | racine | toujours `"aedificium-lot/1"` |
| `projet` | racine | nom du projet (facultatif) |
| `elements` | racine | liste des éléments, non vide |
| `dossier` | élément | chemin de dossiers, liste de noms (`["Fondations"]`), créés s’ils manquent ; absent : racine |
| `nom` | élément | repère de l’élément ; un élément de même nom dans le même dossier est complété |
| `calculs` | élément | liste, non vide |
| `app` | calcul | nom de l’app, pris dans la liste ci-dessous |
| `nom` | calcul | facultatif ; absent : le nom de l’app |
| `feuilles` | calcul | liste, non vide ; chaque `nom` est unique dans le calcul |
| `nom` | feuille | nom de la feuille |
| `statut` | feuille | `justifier` (défaut) ou `etude` |
| `donnees` | feuille | fichier complet de l’app, avec son `format` (voir le manuel de l’app) |
| `d_apres` | feuille | nom d’une autre feuille du même calcul, dont celle-ci hérite ; exclusif de `donnees` |
| `modifie` | feuille | avec `d_apres` : les champs qui changent, en chemins `a/b` ou en objets imbriqués |

Une feuille sans `donnees` ni `d_apres` est acceptée : elle est créée aux valeurs par défaut de
l’app, en statut `etude`, et le rapport d’import la signale « à remplir ». Une app absente de la
liste ci-dessous fait refuser le fichier, en la nommant.

## Exemple : mur en 4 tronçons

Un mur de soutènement dont la hauteur varie : le tronçon 1 est complet, les trois autres en
héritent et ne donnent que ce qui change.

```json
{
  "format": "aedificium-lot/1",
  "projet": "Immeuble rue X",
  "elements": [
    {
      "dossier": [
        "Fondations"
      ],
      "nom": "M1 — mur de soutènement rue X",
      "calculs": [
        {
          "app": "mur-en-l",
          "nom": "Stabilité et ferraillage",
          "feuilles": [
            {
              "nom": "Tronçon 1 — H = 2,00 m",
              "statut": "justifier",
              "donnees": {
                "format": "mur-en-l/1",
                "typeMur": "L",
                "h": "2",
                "eHaut": "0,25",
                "eBas": "0,25",
                "es": "0,3",
                "patin": "0,5",
                "talon": "1,1",
                "phi": "30",
                "gamma": "18",
                "q": "10"
              }
            },
            {
              "nom": "Tronçon 2 — H = 2,80 m",
              "d_apres": "Tronçon 1 — H = 2,00 m",
              "modifie": {
                "h": "2,8",
                "talon": "1,5"
              }
            },
            {
              "nom": "Tronçon 3 — H = 3,50 m",
              "d_apres": "Tronçon 1 — H = 2,00 m",
              "modifie": {
                "h": "3,5",
                "eBas": "0,3",
                "es": "0,4",
                "talon": "1,9"
              }
            },
            {
              "nom": "Tronçon 4 — H = 4,00 m",
              "d_apres": "Tronçon 1 — H = 2,00 m",
              "modifie": {
                "h": "4",
                "eBas": "0,35",
                "es": "0,45",
                "talon": "2,2"
              },
              "statut": "etude"
            }
          ]
        }
      ]
    }
  ]
}
```

## Exemple : poutre à trois apps

Une poutre continue (efforts), sa section sur appui et l’ancrage des armatures. Ces trois apps
ont chacune leur manuel IA (voir le tableau) : l’exemple laisse les feuilles vides, à remplir en suivant ces manuels.

```json
{
  "format": "aedificium-lot/1",
  "projet": "Immeuble rue X",
  "elements": [
    {
      "dossier": [
        "Niveau +1"
      ],
      "nom": "Po3 — poutre file B",
      "calculs": [
        {
          "app": "beam",
          "nom": "Efforts",
          "feuilles": [
            {
              "nom": "Po3",
              "statut": "justifier"
            }
          ]
        },
        {
          "app": "section-uls",
          "nom": "Section sur appui",
          "feuilles": [
            {
              "nom": "Appui B2",
              "statut": "justifier"
            }
          ]
        },
        {
          "app": "dispositions-constructives",
          "nom": "Ancrages",
          "feuilles": [
            {
              "nom": "Ancrage en B2",
              "statut": "justifier"
            }
          ]
        }
      ]
    }
  ]
}
```

## Apps de la suite

| App | Manuel IA | Format |
| --- | --- | --- |
| `combinaisons-actions` | [combinaisons-actions/TUTO-IA.md](../combinaisons-actions/TUTO-IA.md) | `combinaisons-actions/1` |
| `equilibre-statique` | [equilibre-statique/TUTO-IA.md](../equilibre-statique/TUTO-IA.md) | `equilibre-statique/1` |
| `cisaillement-interface` | [cisaillement-interface/TUTO-IA.md](../cisaillement-interface/TUTO-IA.md) | `cisaillement-interface/1` |
| `fondations-superficielles` | [fondations-superficielles/TUTO-IA.md](../fondations-superficielles/TUTO-IA.md) | `fondations-superficielles/1` |
| `stabilite-talus` | [stabilite-talus/TUTO-IA.md](../stabilite-talus/TUTO-IA.md) | `stabilite-talus/1` |
| `mur-en-l` | [mur-en-l/TUTO-IA.md](../mur-en-l/TUTO-IA.md) | `mur-en-l/1` |
| `MBT` | [MBT/TUTO-IA.md](../MBT/TUTO-IA.md) | `MBT/1` |
| `section-uls` | [section-uls/TUTO-IA.md](../section-uls/TUTO-IA.md) | `section-uls/1` |
| `poinconnement` | [poinconnement/TUTO-IA.md](../poinconnement/TUTO-IA.md) | `poinconnement/1` |
| `assemblages-ec3` | [assemblages-ec3/TUTO-IA.md](../assemblages-ec3/TUTO-IA.md) | `assemblages-ec3` (champ `version` = 1) |
| `beam` | [beam/TUTO-IA.md](../beam/TUTO-IA.md) | `poutres-continues` |
| `charges-climatiques` | [charges-climatiques/TUTO-IA.md](../charges-climatiques/TUTO-IA.md) | `charges-climatiques-saisie/1` |
| `dispositions-constructives` | [dispositions-constructives/TUTO-IA.md](../dispositions-constructives/TUTO-IA.md) | `dispositions-constructives/1` |
| `colonne_ec2` | [colonne_ec2/TUTO-IA.md](../colonne_ec2/TUTO-IA.md) | `colonne_ec2/1` |
| `sections-ec3` | [sections-ec3/TUTO-IA.md](../sections-ec3/TUTO-IA.md) | `sections-ec3/1` |
| `sol-renforce` | [sol-renforce/TUTO-IA.md](../sol-renforce/TUTO-IA.md) | `sol-renforce/1` |
| `schema-statique` | [schema-statique/TUTO-IA.md](../schema-statique/TUTO-IA.md) | sans champ `format` (voir le manuel) |
| `regard` | [regard/TUTO-IA.md](../regard/TUTO-IA.md) | `webaedificium/regard-maconnerie` |
| `pieux` | [pieux/TUTO-IA.md](../pieux/TUTO-IA.md) | `pieux/1` |
| `radier` | [radier/TUTO-IA.md](../radier/TUTO-IA.md) | `radier/1` |
| `maconnerie` | [maconnerie/TUTO-IA.md](../maconnerie/TUTO-IA.md) | `maconnerie/1` |
| `silo` | [silo/TUTO-IA.md](../silo/TUTO-IA.md) | `silo/1` |
| `poussees` | [poussees/TUTO-IA.md](../poussees/TUTO-IA.md) | `poussees/1` |
| `dalle-ec2` | [dalle-ec2/TUTO-IA.md](../dalle-ec2/TUTO-IA.md) | `dalle-ec2/1` |
| `charges` | [charges/TUTO-IA.md](../charges/TUTO-IA.md) | `charges/1` |
| `linteau-ec2` | [linteau-ec2/TUTO-IA.md](../linteau-ec2/TUTO-IA.md) | `linteau-ec2/1` |
| `voile-ec2` | [voile-ec2/TUTO-IA.md](../voile-ec2/TUTO-IA.md) | `voile-ec2/1` |
| `feu` | [feu/TUTO-IA.md](../feu/TUTO-IA.md) | `feu/1` |
| `precontraint-ec2` | [precontraint-ec2/TUTO-IA.md](../precontraint-ec2/TUTO-IA.md) | `precontraint-ec2/1` |
| `clouage-ec7` | [clouage-ec7/TUTO-IA.md](../clouage-ec7/TUTO-IA.md) | `clouage-ec7/1` |
| `tassement-ec7` | [tassement-ec7/TUTO-IA.md](../tassement-ec7/TUTO-IA.md) | `tassement-ec7/1` |
| `renforcements-composites` | [renforcements-composites/TUTO-IA.md](../renforcements-composites/TUTO-IA.md) | `renforcements-composites/1` |
| `fixations-beton` | [fixations-beton/TUTO-IA.md](../fixations-beton/TUTO-IA.md) | `fixations-beton/1` |
| `portiques` | [portiques/TUTO-IA.md](../portiques/TUTO-IA.md) | `aedificium-portiques/1` |
| `bois-ec5` | [bois-ec5/TUTO-IA.md](../bois-ec5/TUTO-IA.md) | `bois-ec5/1` |
| `clt-ec5` | [bois-ec5/clt/TUTO-IA.md](../bois-ec5/clt/TUTO-IA.md) | `clt-ec5/1` |
| `assemblages-ec5` | [bois-ec5/assemblages/TUTO-IA.md](../bois-ec5/assemblages/TUTO-IA.md) | `assemblages-ec5/1` |

## Méthode conseillée à l’IA

1. Lire le manuel de chaque app citée (`TUTO-IA.md`) avant d’écrire ses `donnees`.
2. Remplir **une feuille d’origine complète**, puis les autres en `d_apres` avec `modifie`.
3. Ne jamais inventer une clé absente du manuel de l’app ; reprendre les unités du manuel.
4. Refaire l’exemple du manuel de l’app et comparer aux résultats attendus avant de rendre le fichier.

## Prompt type

> Voici mon projet : … Produis un fichier `aedificium-lot/1` selon le manuel du projet et les
> manuels des apps citées. Une feuille par variante ; une feuille d’origine complète, les autres
> en `d_apres`.

Fichier produit par une IA : le relire dans chaque outil avant de signer une note.
