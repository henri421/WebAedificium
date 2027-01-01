# Aedificium project: manual for an AI

This manual explains to an AI how to describe **a complete project** of the Aedificium suite in
a single file, in the `aedificium-lot/1` format. The engineer imports this file in “My
projects” (“Import a file (project or AI file)…” button, or “Add an AI file…” in an open
project). The hub shows a report before writing anything.

A file produced by an AI is reviewed in each tool: the engineer remains responsible for the
calculations, assumptions and parameters.

## What a project is

- **Folders**: free filing (level, zone, package), nested.
- **Elements**: an engineer’s mark (C1, B3, W1…). An element gathers the calculations of every
  app that concerns it.
- **Calculations**: one app for one element (for example wall W1 in the `mur-en-l` app).
- **Sheets**: the variants of a calculation. A sheet is either **complete** (`donnees`: the full
  app file) or **inherited** from another sheet of the same calculation (`d_apres`), with only
  what changes (`modifie`). Status `justifier` (goes into the project note, default) or `etude`
  (study).

## The `aedificium-lot/1` format

| Field | Where | Content |
| --- | --- | --- |
| `format` | root | always `"aedificium-lot/1"` |
| `projet` | root | project name (optional) |
| `elements` | root | list of elements, not empty |
| `dossier` | element | folder path, list of names (`["Foundations"]`), created if missing; absent: root |
| `nom` | element | element mark; an element with the same name in the same folder is completed |
| `calculs` | element | list, not empty |
| `app` | calculation | app name, from the list below |
| `nom` | calculation | optional; absent: the app name |
| `feuilles` | calculation | list, not empty; each `nom` is unique within the calculation |
| `nom` | sheet | sheet name |
| `statut` | sheet | `justifier` (default) or `etude` |
| `donnees` | sheet | full app file, with its `format` (see the app manual) |
| `d_apres` | sheet | name of another sheet of the same calculation it inherits from; exclusive with `donnees` |
| `modifie` | sheet | with `d_apres`: the fields that change, as `a/b` paths or nested objects |

A sheet with neither `donnees` nor `d_apres` is accepted: it is created with the app defaults, as
`etude`, and the import report flags it “to fill in”. An app missing from the list below makes
the file refused, naming it.

## Example: wall in 4 sections

A retaining wall whose height varies: section 1 is complete, the other three inherit from it and
give only what changes.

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

## Example: beam over three apps

A continuous beam (internal forces), its section over a support and the anchorage of the bars.
Each of these three apps has its AI manual (see the table): the example leaves the sheets empty, to be filled following those manuals.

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

## Apps of the suite

| App | AI manual | Format |
| --- | --- | --- |
| `combinaisons-actions` | [combinaisons-actions/en/TUTO-IA.md](../../combinaisons-actions/en/TUTO-IA.md) | `combinaisons-actions/1` |
| `equilibre-statique` | [equilibre-statique/en/TUTO-IA.md](../../equilibre-statique/en/TUTO-IA.md) | `equilibre-statique/1` |
| `cisaillement-interface` | [cisaillement-interface/en/TUTO-IA.md](../../cisaillement-interface/en/TUTO-IA.md) | `cisaillement-interface/1` |
| `fondations-superficielles` | [fondations-superficielles/en/TUTO-IA.md](../../fondations-superficielles/en/TUTO-IA.md) | `fondations-superficielles/1` |
| `stabilite-talus` | [stabilite-talus/en/TUTO-IA.md](../../stabilite-talus/en/TUTO-IA.md) | `stabilite-talus/1` |
| `mur-en-l` | [mur-en-l/en/TUTO-IA.md](../../mur-en-l/en/TUTO-IA.md) | `mur-en-l/1` |
| `MBT` | [MBT/en/TUTO-IA.md](../../MBT/en/TUTO-IA.md) | `MBT/1` |
| `section-uls` | [section-uls/en/TUTO-IA.md](../../section-uls/en/TUTO-IA.md) | `section-uls/1` |
| `poinconnement` | [poinconnement/en/TUTO-IA.md](../../poinconnement/en/TUTO-IA.md) | `poinconnement/1` |
| `assemblages-ec3` | [assemblages-ec3/en/TUTO-IA.md](../../assemblages-ec3/en/TUTO-IA.md) | `assemblages-ec3` (field `version` = 1) |
| `beam` | [beam/en/TUTO-IA.md](../../beam/en/TUTO-IA.md) | `poutres-continues` |
| `charges-climatiques` | [charges-climatiques/en/TUTO-IA.md](../../charges-climatiques/en/TUTO-IA.md) | `charges-climatiques-saisie/1` |
| `dispositions-constructives` | [dispositions-constructives/en/TUTO-IA.md](../../dispositions-constructives/en/TUTO-IA.md) | `dispositions-constructives/1` |
| `colonne_ec2` | [colonne_ec2/en/TUTO-IA.md](../../colonne_ec2/en/TUTO-IA.md) | `colonne_ec2/1` |
| `sections-ec3` | [sections-ec3/en/TUTO-IA.md](../../sections-ec3/en/TUTO-IA.md) | `sections-ec3/1` |
| `sol-renforce` | [sol-renforce/en/TUTO-IA.md](../../sol-renforce/en/TUTO-IA.md) | `sol-renforce/1` |
| `schema-statique` | [schema-statique/TUTO-IA.md](../../schema-statique/TUTO-IA.md) (French only) | no `format` field (see the manual) |
| `regard` | [regard/TUTO-IA.md](../../regard/TUTO-IA.md) (French only) | `webaedificium/regard-maconnerie` |
| `pieux` | [pieux/en/TUTO-IA.md](../../pieux/en/TUTO-IA.md) | `pieux/1` |
| `radier` | [radier/en/TUTO-IA.md](../../radier/en/TUTO-IA.md) | `radier/1` |
| `maconnerie` | [maconnerie/en/TUTO-IA.md](../../maconnerie/en/TUTO-IA.md) | `maconnerie/1` |
| `silo` | [silo/en/TUTO-IA.md](../../silo/en/TUTO-IA.md) | `silo/1` |
| `poussees` | [poussees/en/TUTO-IA.md](../../poussees/en/TUTO-IA.md) | `poussees/1` |
| `dalle-ec2` | [dalle-ec2/en/TUTO-IA.md](../../dalle-ec2/en/TUTO-IA.md) | `dalle-ec2/1` |
| `charges` | [charges/en/TUTO-IA.md](../../charges/en/TUTO-IA.md) | `charges/1` |
| `linteau-ec2` | [linteau-ec2/en/TUTO-IA.md](../../linteau-ec2/en/TUTO-IA.md) | `linteau-ec2/1` |
| `voile-ec2` | [voile-ec2/en/TUTO-IA.md](../../voile-ec2/en/TUTO-IA.md) | `voile-ec2/1` |
| `feu` | [feu/en/TUTO-IA.md](../../feu/en/TUTO-IA.md) | `feu/1` |
| `precontraint-ec2` | [precontraint-ec2/en/TUTO-IA.md](../../precontraint-ec2/en/TUTO-IA.md) | `precontraint-ec2/1` |
| `clouage-ec7` | [clouage-ec7/en/TUTO-IA.md](../../clouage-ec7/en/TUTO-IA.md) | `clouage-ec7/1` |
| `tassement-ec7` | [tassement-ec7/en/TUTO-IA.md](../../tassement-ec7/en/TUTO-IA.md) | `tassement-ec7/1` |
| `renforcements-composites` | [renforcements-composites/en/TUTO-IA.md](../../renforcements-composites/en/TUTO-IA.md) | `renforcements-composites/1` |
| `fixations-beton` | [fixations-beton/en/TUTO-IA.md](../../fixations-beton/en/TUTO-IA.md) | `fixations-beton/1` |
| `portiques` | [portiques/en/TUTO-IA.md](../../portiques/en/TUTO-IA.md) | `aedificium-portiques/1` |
| `bois-ec5` | [bois-ec5/en/TUTO-IA.md](../../bois-ec5/en/TUTO-IA.md) | `bois-ec5/1` |
| `clt-ec5` | [bois-ec5/clt/en/TUTO-IA.md](../../bois-ec5/clt/en/TUTO-IA.md) | `clt-ec5/1` |
| `assemblages-ec5` | [bois-ec5/assemblages/en/TUTO-IA.md](../../bois-ec5/assemblages/en/TUTO-IA.md) | `assemblages-ec5/1` |

## Advised method for the AI

1. Read the manual of each app used (`TUTO-IA.md`) before writing its `donnees`.
2. Fill **one complete origin sheet**, then the others as `d_apres` with `modifie`.
3. Never invent a key missing from the app manual; keep the units of the manual.
4. Redo the example of the app manual and compare with its expected results before returning the file.

## Prompt template

> Here is my project: … Produce an `aedificium-lot/1` file following the project manual and the
> manuals of the apps used. One sheet per variant; one complete origin sheet, the others as
> `d_apres`.

File produced by an AI: review it in each tool before signing a note.
