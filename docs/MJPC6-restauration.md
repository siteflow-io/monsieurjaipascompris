# « BUG » — LA RESTAURATION D'URGENCE

## 03/09 — POINT DE RETOUR AVANT LA PROMOTION DU LOT 2ter


## 05/09 — POINT DE RETOUR AVANT LA BORNE DES DATES DE L'ANNÉE

| | |
|---|---|
| **état d'avant** | `index.html` **1 769 457 o**, md5 **`8837063de4466afb71622e89181ae44a`**, version **8.73.0-⑪** |
| **commit d'avant** | **`c5e893bbc208`** — c'est celui à restaurer |
| **état d'après** | `index.html` **1 774 212 o**, md5 **`a841534fce9661bad089af862900b9a9`**, version **8.73.0-⑭** |
| **commit de promotion** | **`8a95be5ffbe7`**, blob `13ac6c351fa2` |

**Ce que revenir en arrière ferait perdre** : la borne des dates de l'année — le prévu reposerait des séances **avant la rentrée déclarée de Paul**, ses heures perdues et sa photo du prévu recompteraient ces heures, et la liste des destinations les reproposerait.

**Ce que revenir en arrière ne toucherait PAS** : les heures jouées et les décisions — **elles n'ont jamais été bornées**, c'est la règle du mandat.

**Si le site en ligne pose problème, voici où revenir.**

| | |
|---|---|
| **état d'avant** | `index.html` **1 522 853 o**, md5 **`6c7560afa9e431f23f89aa6fe167bb6b`**, version **8.70.1** |
| **commit d'avant** | **`75c8b77f`** — c'est celui à restaurer |
| **état d'après** | `index.html` **1 769 457 o**, md5 **`8837063de4466afb71622e89181ae44a`**, version **8.73.0-⑪** |
| **commit de promotion** | **`c5e893bbc208`**, blob `a260fef9d13e` |

**Ce que revenir en arrière ferait perdre** : tout l'emploi du temps (il n'existait pas avant), **et le correctif du mode test du 27/08** — sans lui, quarante écritures repartent au vrai hub quand le mode test est allumé.

**Le candidat est aussi au sas**, intact : `siteflow-io/mjpc-chantier`, `PONT/EDT/index.html`.

*Convention instituée par Paul le 18/07/2026. Mécanisme TESTÉ à blanc le jour même.*

### POINT DE RETOUR — `dictee_universelle.html` AVANT promotion M9 (22/07/2026)
- **Commit de référence** : `5076cfd6be` (2026-07-14T12:25:33Z)
- **Fichier** : 1 928 589 o · md5 `ab51c348324b309b8947e200c55e2956` · APP_VERSION 1.x, socle MJPC-CORE 1.0.0
- **Restauration** : `contents/dictee_universelle.html?ref=5076cfd6beeeef608cfd66e1edb5de19ec6eaeff` (API authentifiée) → PUT du contenu récupéré.
- **Motif** : promotion M9 (passe complète : socle 1.1.0 + shunt §8, portail identité unique `/codes`, « Mes dictées », garde-corbeille P1 sur les 4 gestes destructeurs, dictionnaire de textes, présence, navigation prof à 2 niveaux, pastille 2.0.0, D16, tactile ≤480px, extrait de texte réservé au professeur).

### POINT DE RETOUR — jumelles réécriture AVANT lot micro « métas anti-cache » (22/07/2026)
- `reecriture.html` : commit `8cc669b46b` · md5 `c2e41fccc1983b758902fa265d671315`
- `reecriture_bb4e.html` : commit `094b0c8d1e` · md5 `5798f2527221b80679873dd50b5aa546`
- **Motif** : dette M10 soldée — insertion des 3 métas anti-cache (Cache-Control / Pragma / Expires) après le viewport. Aucun code touché.

### POINT DE RETOUR — `dictee_universelle.html` AVANT lot micro « bilan à la 1re personne » (22/07)
- commit `6783936dcd` · md5 `afdf2820f1955f288f32d4ad97ca9682`
- **Motif** : dette M9 soldée — 6 mentions « par le professeur » du bilan exporté passées à la 1re personne (apostrophe typographique, chaînes JS intactes).

### POINT DE RETOUR — AVANT promotion M11 (22/07/2026)
- `analyse_logique.html` : commit `8c0daa21ba` · 138414 o · md5 `35313d011c6f3522bc4ade6b03d75c6d`
- `index.html` : commit `3f443fb191` · 363446 o · md5 `c9c3d326d85081a9fce45bfe68158d09`
- **Motif** : M11 — passe complète `analyse_logique` v2.0.0 (vendorisation, socle 1.1.0 + shunt élève ET prof, identité unique `/codes`, Q4 motifs cumulables, mode test point 16, corbeille, présence, nav 2 niveaux, pastille, ≤480px) + extraction de l'onglet Analyse logique côté site (27 lignes).

### POINT DE RETOUR — `index.html` AVANT promotion M12 (22/07/2026)
- commit `f82be1360d` · 365 082 o · md5 `f2bfefb648fcd42f3e3b3bddee119824` · v8.4.3
- **Motif** : M12 — écran corbeille (consulter/exporter/restaurer avec confirmation chiffrée), modales admin (7 prompt + 14 confirm), genres analyse_logique/applaudimetre/worktrack + réparation tache, marqueur et zone autonomie, séances publiées TOUJOURS visibles, texte de séance sans document ÉDITABLE, bloc diagnostic, pastille 8.5.0.

### POINT DE RETOUR — `worktrack.html` AVANT promotion M13 (23/07/2026)
- commit `167ad67e2e` · 790 029 o · md5 `05b38757b8bd33ff4acba5c2963d47d2` · socle 1.0.0
- **Motif** : M13 — vendorisation, socle 1.1.0 + shunt élève ET prof, portail par lane sur `/codes`, **verrou de classe du poste LEVÉ** (décision Paul : postes mixtes en étude), chapitre par lane, seed régénéré mécaniquement (S0-⑥), mode test 16bis (portail réel éprouvé, purge vérifiée), corbeille sur delChapter, présence hub, nav 2 niveaux, dictionnaire de textes, diagnostic, tactile 390.

### POINT DE RETOUR — `analyse_logique.html` AVANT LOT-COUTURES (27/07/2026)
- commit `e0a3392fb1` · 522047 o · md5 `93fb6e32fa4243afd2fc344fc9bca510` · v2.0.0
- **Motif** : LOT-COUTURES — gestes de base (Modifier/Supprimer/Dupliquer, verrou texte, archive avant destruction), sous-onglet 🧪 Outils, deep-link ?travail=, corbeille vers racine canonique.

### POINT DE RETOUR — `dictee_universelle.html` AVANT LOT-COUTURES (27/07/2026)
- commit `833bdda5a1` · 1956829 o · md5 `f8362a876ceefe1dc1e6d7f668f00848` · v2.0.0→2.0.1
- **Motif** : LOT-COUTURES — corbeille _meta.chemin+data si paths.length===1.

### POINT DE RETOUR — `worktrack.html` AVANT LOT-COUTURES (27/07/2026)
- commit `c6e17d54a8` · 1017258 o · md5 `9bd370fb43940b9cba9ba495d5cf2eb1` · 2026-07-23a→27a
- **Motif** : LOT-COUTURES — corbeille contenu:→data: (bug M13, bouton Restaurer).

### POINT DE RETOUR — `index.html` AVANT correctif v8.5.1 (27/07/2026)
- commit `f3e2e9c6df` · 393 791 o · md5 `c09a8bff758ed368b22c4e24c245be46` · v8.5.0
- **Motif** : filière micro — ① `switchTab` passe par `hideAllTabs` (accumulation de `tab-analyse` sous les autres onglets, constat Paul) ; ② cantonnement par niveau des `.doc-item[data-niveau]` + compteur recalculé (fiche « Analyse logique 3e » en dur visible en 6e).

### POINT DE RETOUR — `index.html` AVANT correctif v8.5.2 (27/07/2026)
- commit `fd4b44d0de` · 394 508 o · md5 `2af3b0428890f865ec1d4967153b6af8` · v8.5.1
- **Motif** : micro — rendu initial vide à l'endroit prof/fantôme (personne ne chargeait `/classes` à l'endroit ; `_isPubAny` → `_lvlClasses` → liste vide → aucun chapitre publié par classe visible ; l'aller-retour Ctrl+Espace les chargeait via `_renderLensBar`). `loadPublished` attend désormais `loadClasses` avant le premier `applyPublished`.

### POINT DE RETOUR — `applause_meter.html` AVANT M14 (27/07/2026)
- commit `650aa0ec7b` · 565 216 o · md5 `11a8971573b6e27bdde8722fc726f5ec` · socle 1.0.0, sans version d'app
- **Motif** : M14 « passe + code » — socle 1.1.0+shunt, portail à code par zone, mode test patron QCM (6 fictifs, purge vérifiée), corbeille format A, présence, dictionnaire, diagnostic, mouchard côté prof, pastille 2.0.0, critères en amont, Mes lectures, tactile 480.

## La convention
**Paul écrit `BUG` (seul, en majuscules) → la conscience restaure IMMÉDIATEMENT l'app concernée dans son état d'avant la dernière promotion, sans poser de question, sans diagnostic préalable.**
- Le diagnostic vient APRÈS, une fois l'usage rendu.
- Aucune justification n'est demandée à Paul : il peut être en classe, devant ses élèves.
- Si plusieurs apps ont été promues récemment, la conscience demande UNIQUEMENT « laquelle ? » — rien d'autre.
- Variante : `BUG <app>` si Paul veut préciser d'emblée (ex. `BUG dictée`).

## Le mécanisme (prouvé, ne dépend d'aucun fichier local)
L'historique Git EST le point de restauration. La conscience :
1. `GET /repos/siteflow-io/monsieurjaipascompris/commits?path=<app>` → liste des commits du fichier ;
2. identifie le commit **précédant** la promotion (le dernier commit dont le message ne commence pas par `[conscience] PROMOTION`) ;
3. `GET /contents/<app>?ref=<sha_precedent>` → récupère le contenu exact ;
4. `PUT /contents/<app>` avec ce contenu, message `[conscience] RESTAURATION D'URGENCE (BUG) — retour à <sha>` ;
5. vérifie le md5 en ligne et confirme à Paul en une ligne.
**Durée : quelques secondes.** Aucune dépendance au conteneur, au disque local ou à la mémoire de la conversation — une conscience neuve peut le faire.

## Registre des points de restauration
*Tenu à jour à CHAQUE promotion : app · md5 promu · md5 antérieur (le point de retour) · date.*

| App | Promotion (md5) | POINT DE RETOUR (md5 antérieur) | Date |
|---|---|---|---|
| `pilotage_debat_s3.html` | `a0c5c93d14b5573d07345df92e4d8057` (retouche M5ter) | commit `9d1307d3` | 17/07 |
| `pilotage_debat_s3.html` | `3973f8f88e5c95270c56acb28f53c882` (responsive + version) | commit `4eb68160` (= a0c5c93d) | 17/07 |
| `correction_dictee.html` | `61b3747f96eec43d073c49384fdb31c9` (M6 v6.0.0) | **`e6f44978c9eaccc7...`** — commit `3202d88030` | 18/07 |
| `correction_dictee.html` | `7e7241fc49a925c4a355f1e0b81586c9` (M6bis+M6ter) | **`61b3747f96eec43d...`** — commit `bbb94b1d6c` | 18/07 |
| `correction_dictee.html` | `2f7f88ba863ebfe77ec900daaeedd867` (M6quater→sexies) | **`7e7241fc49a925c4...`** — commit `bed2bf1741` | 18/07 |
| `correction_dictee.html` | `7b5b5fae760ffda22dde4f5b4d3df21e` (**M6-solde, souche close**) | **`2f7f88ba863ebfe7...`** — commit `7a60e02753` | 18/07 |

## Règle liée : la promotion note toujours son point de retour
Avant toute promotion, la conscience relève le md5 et le sha du fichier en place, et les inscrit dans ce registre. **Une promotion sans point de retour inscrit est interdite.**

## Ce que la restauration NE fait PAS
- Elle ne touche **pas** aux données Firebase (le hub garde son état). Si un bug a écrit des données fautives, c'est un travail distinct, à faire après.
- Elle ne supprime pas le travail : la version bugguée reste dans l'historique Git, disponible pour le diagnostic.
- Elle ne remplace pas le test : elle limite les dégâts quand le test a laissé passer quelque chose.
| `evaluation-qcm.html` | `8637a41b34a1c39639090c9e4c18cdba` (**M7**) | **`712059bdb427b7b0...`** — commit `87f022a3e4` | 18/07 |
| `correction_dictee.html` | `2d0d39417bcb5f7126bb24e0ba0425aa` (M-TEST) | **`9145d8b88629617a...`** — commit `8f45fb2337` | 18/07 |
| `evaluation-qcm.html` | `f35653745b3bf2627bab29db00fcb457` (M-TEST) | **`8637a41b34a1c396...`** — commit `2c28dc7fd5` | 18/07 |
| `pilotage_debat_s3.html` | `405d11bb461d804a93ba383262fab659` (M-TEST) | **`3973f8f88e5c9527...`** — commit `02291d2f50` | 18/07 |

## Point de retour — PROMOTION M8 (index.html), 19/07/2026
- **Fichier** : `index.html` (production)
- **État AVANT promotion** : md5 `5ef03759ef0600907f6e15c90b0e0bb8`, 300 071 o, version sans pastille
- **État APRÈS promotion** : md5 `93db733dc3fb7fde4da027dd8fcf1193`, 327 344 o, `APP_VERSION="8.0.0"`
- **Restauration en cas de BUG** : commits du fichier → contenu au sha du commit PRÉCÉDANT la promotion → PUT (mécanisme standard du registre)
- **Contenu promu** : M8 lot 1 — ① toutes classes du niveau · ② annonces `site/annonces` · ③ alerte règles J+29 · ⑤ brevet éditable `site/config/brevetDates` · ⑥ contrat annonces prouvé · manifeste explicite (`preserver: site, site/annonces, site/config`)

## Point de retour — PROMOTION M8bis (index.html), 19/07/2026
- **Fichier** : `index.html` (production)
- **État AVANT** : md5 `93db733dc3fb7fde4da027dd8fcf1193`, 327 344 o, v8.0.0 (M8 lot 1)
- **État APRÈS** : md5 `f939e60d0d23fbb4b291f460b3277709`, 352 684 o, v8.1.0
- **Restauration si BUG** : commits du fichier → contenu au sha précédant la promotion → PUT
- **Contenu promu** : ④ éditeur de taxonomie (arborescence 5 domaines / 40 familles / 154 notions, création, renommage prof+élève+niveaux+exemple, désactivation réversible ; aucune suppression, aucun id éditable ; bandeau mode test ; `meta/version` incrémentée à chaque écriture)
- **Audit** : parseurs rejoués, diff = 2 lignes remplacées + 460 ajoutées, MJPC_PURGE intact au caractère près, interdits vérifiés au navigateur, trafic réseau surveillé (GET seuls en mode test), captures desktop + 390 px

## Point de retour — PROMOTION M8-MOBILE (index.html), 20/07/2026
- **Fichier** : `index.html` (production)
- **État AVANT** : md5 `f939e60d0d23fbb4b291f460b3277709`, 352 684 o, v8.1.0
- **État APRÈS** : md5 `5b6eb7e1aee516da6e04aeb08745d19e`, 356 815 o, v8.2.0
- **Restauration si BUG** : commits du fichier → contenu au sha précédant la promotion → PUT
- **Contenu promu** : passe tactile de la console — accordéon exclusif (un seul bloc ouvert), cibles ≥ 44 px, pleine largeur sous 480 px, zéro débordement horizontal
- **Audit** : parseurs rejoués · diff 3 retirées/51 ajoutées/5 hunks conforme · **les 5 fonctions `_bloc*` identiques md5 avant/après** · `_sitePut`/`_siteDelete`/`fetch`/`PUT` en nombres identiques · mesures au harnais tactile refaites par la conscience (sommaire 3 195 px → 289 px, 24 cibles sous-norme → 0) · desktop non dégradé (boutons internes inchangés) · zéro écriture hub

## Point de retour — PROMOTION M8-FUSION (index.html), 20/07/2026
- **État AVANT** : md5 `5b6eb7e1aee516da6e04aeb08745d19e`, 356 815 o, v8.2.0
- **État APRÈS** : md5 `bf6ba1e165640f8ae3f51fb13720f0f3`, 358 720 o, v8.3.0
- **Restauration si BUG** : commits du fichier → contenu au sha précédant la promotion → PUT
- **Contenu promu** : UNE SEULE ADMINISTRATION — la console quitte `page-level` et ses 5 blocs deviennent des sections du Panneau prof (Annonces, Brevet, Taxonomie sous Contenu ; Règles en tête de « Configuration & Firebase », zone dangereuse en bas) ; mode test en bascule d'en-tête + point orange sur le bouton flottant, visible panneau fermé ; « Outils prof » → « 📚 Mes applications » sans ses 3 entrées grisées ; Panneau prof en premier bouton ; première media query `tprof` du fichier (768 px)
- **Audit conscience** : parseurs rejoués · **5 fonctions `_bloc*` identiques md5** (déplacées, non réécrites) · seules `_m8Accordeon` et `m8ToggleBloc` disparues (périmètre Q1) · 4 orphelines à zéro · diff 50/85/23 avec les 50 lignes retirées classées une par une · mobile : contenu 98 → 364 px, 0 cible sous-norme, 0 débordement · desktop : sidebar 230 px verticale, boutons 229×41 INCHANGÉS · garde admin vérifiée · point orange vérifié (none → inline-block, ambre) · zéro écriture hub

## Point de retour — PROMOTION M8-IDENTITÉ (index.html), 21/07/2026
- **État AVANT** : md5 `bf6ba1e165640f8ae3f51fb13720f0f3`, 358 720 o, v8.3.0
- **État APRÈS** : md5 `02d84dcbf46bdc352cfe31a239e1fae1`, 363 353 o, v8.4.1
- **Restauration si BUG** : commits du fichier → contenu au sha précédant la promotion → PUT
- **Contenu promu** : le site applique sa propre doctrine — I1 un seul chemin de lecture de la publication (`_visiblePourSession`) · I5 clé unique en slug avec TOLÉRANCE DE LECTURE aux deux sens (aucune migration : les publications existantes restent lisibles) · I2 le site ne liste plus d'objet nominatif (carte unique vers l'app) · I3 portail à trois champs code+nom+prénom, avec bouton « Afficher » du code (demande de Paul, 8.4.1) · I4 `DEV_MODE` SUPPRIMÉ, une seule identité prof, `basculerVue()` et les trois axes · I6 le prof atterrit sur « choisir son niveau », jamais sur le refus élève · liseré ambre à la place du bandeau admin
- **Audit conscience** : parseurs rejoués · **`isPubFor` extraite et exécutée sur 8 cas, 8 OK** (dont les données actuelles de Paul, le sens inverse, la forme `true`, le mixte, une classe accentuée) · **porte prof prouvée au navigateur** (code 1312 + nom et prénom VIDES → session prof) · `DEV_MODE`/`activateAdmin`/classe `'DEV'` à 0 occurrence de code · diff conforme (49/106/36 puis 4/20/5) · élève + Ctrl+Espace = rien · trois cas d'un jour de classe refusés · portail 390 px sans cible sous-norme · bouton code 71×44, champ `password` au chargement · zéro écriture hub

## Point de retour — PROMOTION 8.4.2 (index.html), 21/07/2026
- **État AVANT** : md5 `02d84dcbf46bdc352cfe31a239e1fae1`, 363 353 o, v8.4.1
- **État APRÈS** : md5 `b1deabcc72ca47efee6eec25eaab7586`, 363 510 o, v8.4.2
- **Restauration si BUG** : commits du fichier → contenu au sha précédant la promotion → PUT
- **Contenu promu** : correctif de la vue ENDROIT du professeur — les cinq rendus (`renderChapitres` L2144, `renderChapterCard` L2191/L2193, `renderSeance` L2224, `renderItem` L2242) passent de `isPubFor(x,_eleveClasse())` à `_visiblePourSession(x,level)` ; pour un prof, `_eleveClasse()` vaut « PROF » et filtrait tout (écran vide constaté par Paul en production). Diff total : 6 lignes (5 coutures + pastille).
- **Audit conscience n°3** : diff intégral conforme · double parseur OK · complétude (2 occurrences restantes de `_eleveClasse` : définition + branche élève de `_visiblePourSession`) · **preuve hors navigateur sur données réelles, fonctions extraites verbatim : 5 contextes à 3/3, ancien chemin 0/3 (bug reproduit)** · parcours au navigateur en lecture seule stricte, desktop + 390 px : envers 3 → endroit 3 → envers 3, captures livrées · 4 écritures avortées (manifeste, présence, Apps Script) · pastille 8.4.1→8.4.2.

## Point de retour — PROMOTION 8.4.3 (index.html), 21/07/2026
- **État AVANT** : md5 `b1deabcc72ca47efee6eec25eaab7586`, 363 510 o, v8.4.2
- **État APRÈS** : md5 `c9c3d326d85081a9fce45bfe68158d09`, 363 446 o, v8.4.3
- **Contenu promu** : M8-BADGE (exécutant) + complément (conscience, décision Paul) — bandeau dev retiré, badge = pastille de version permanente `'v'+APP_VERSION` (plus de témoin « ⚡ ADMIN », y compris via `restoreSession` ; « 👁 TEST » conservé, restauré par la couture `loginAsProf`), zone tactile ≥ 44 px.
- **Audits** : exécutant (note à preuves) + conscience n°3 (diff re-mesuré, parseurs, harnais deux tailles, cinq tapes deux sens, bottom-nav en vif, session prof + reload). Écritures : zéro (avortées).

## Point de retour — PROMOTION 8.4.3 (index.html), 21/07/2026
- **État AVANT** : md5 `b1deabcc72ca47efee6eec25eaab7586`, 363 510 o, v8.4.2
- **État APRÈS** : md5 `c9c3d326d85081a9fce45bfe68158d09`, 363 446 o, v8.4.3
- **Contenu promu** : M8-BADGE (exécutant : retrait du bandeau dev, badge = pastille de version dynamique, zone tactile ≥44 px) + complément conscience (décision de Paul : plus de témoin « ⚡ ADMIN », le badge reste « v+APP_VERSION » en session prof ; la couture `loginAsProf` restaure aussi la version après le mode test — témoin « 👁 TEST » intact).
- **Audit** : diff 7 changements (exécutant) + 2 lignes (conscience), double parseur, harnais lecture seule aux deux tailles, cinq tapes deux sens, restoreSession rejouée, zéro écriture partie, captures livrées.

## Points de retour — PROMOTION M10, les jumelles réécriture (21/07/2026)
### reecriture.html
- **AVANT** : md5 `a4a731298a28…` (239 262 o, socle 1.0.0) — **APRÈS** : md5 `c2e41fccc1983b758902fa265d671315` (251 985 o, v2.0.0, socle 1.1.0)
### reecriture_bb4e.html
- **AVANT** : md5 `5798f2527221…` (108 540 o, socle 1.0.0) — **APRÈS** : md5 `ea93996a3c3b824f191e2909cf4bb8aa` (121 250 o, v2.0.0, socle 1.1.0)
- **Restauration si BUG** : commits du fichier → contenu au sha précédant la promotion → PUT (jumelles : restaurer LES DEUX ensemble).
- **Contenu promu** : portail code+nom+prénom (MENEY retiré, faille `?mode=prof` fermée), socle 1.1.0 + shunt MJPC (§8), « Mes réécritures » multi-lots, pastille 2.0.0 + panneau « ? » (annonces lecture seule), passe tactile ≤480 px, bloc diagnostic, textes élève (5 coutures conscience sur signalement Paul : clôture sur l'effort, attente sans acteur, « ton prof » éradiqué casse-insensible, 1re personne). Moteur de pièges 6/6 md5-intact.

## Point de retour — PROMOTION RÉPARATION bb4e (reecriture_bb4e.html), 29/07/2026
- **Fichier** : `reecriture_bb4e.html` (production)
- **État AVANT** : md5 `4001e58d0f2f86bd0b3da228fb594a8c`, **108 706 o**, blob sha `bea2a85755591c846e56da1f22f2f1a38d794950`, socle 1.0.0, aucune pastille — **c'est l'état FAUTIF** : la version du 15/07 augmentée des trois métas du 22/07, la promotion M10 ayant été écrasée par le micro `028bac17ff`. Re-téléchargé et vérifié à l'instant du PUT.
- **État APRÈS** : md5 `fe2492c69e5f1c5051fb03bf4f44db86`, **121 416 o**, v2.0.1, socle 1.1.0
- **⚠ PARTICULARITÉ — LIRE AVANT DE RESTAURER** : cette promotion est une **RESTAURATION**, pas une évolution. Le « commit précédent » du mécanisme standard ramènerait donc **à l'état fautif**, pas à un état sain. En cas de `BUG` sur cette livraison, la cible de restauration n'est PAS le commit précédent mais **le commit `094b0c8d1e` (M10 promue, md5 `ea93996a3c3b824f191e2909cf4bb8aa`, 121 250 o)** — la seule version antérieure qui porte le portail à code. Restaurer l'état fautif rouvrirait l'accès des copies d'un élève à un autre.
- **Base dont part la livraison (déclaration exigée par la règle gravée le 29/07)** : commit `094b0c8d1e`, md5 `ea93996a3c3b824f191e2909cf4bb8aa`, vérifié avant édition. **Exception assumée et motivée à la règle « la base doit égaler l'état de production »** : la base est délibérément différente de la production, puisque la production est précisément ce que l'on répare. C'est le seul cas où l'écart est voulu, et il se déclare.
- **Contenu promu** : restauration intégrale de la livraison M10 (portail code + nom + prénom sur `/codes`, socle MJPC-CORE 1.1.0 + shunt §8, pastille de version, bloc diagnostic, passe tactile ≤480 px, textes élève corrigés, faille `?mode=prof` fermée) **plus** les trois métas anti-cache du 22/07, **plus** la pastille portée de 2.0.0 à 2.0.1.
- **Audit** : diff contre M10 promue = **4 lignes exactement** (3 métas + pastille) · ancres uniques vérifiées avant substitution, exemple commenté du socle écarté · double parseur `node --check` 1/1 et `acorn` ES2020 1/1 · relevé de conformité avant/après (portail 0→3, `lireSessionMJPC` 0→1, `MJPC_CORE_VERSION` 1.0.0→1.1.0, pastille 0→1, diagnostic 0→3) · trois faux positifs levés par lecture des lignes et non par supposition · production re-téléchargée à l'instant du PUT et trouvée inchangée depuis l'audit.

## Point de retour — PROMOTION SITE-COURS-1 (index.html), 29/07/2026
- **Fichier** : `index.html` (production)
- **État AVANT** : md5 `dcbc4afe4d31a0b56bbd11c80cb045fb`, **395 148 o**, blob sha `31769c4fb76a49c102ac8384ce3208ad197baffe`, version **8.5.2**. Re-téléchargé et vérifié inchangé à l'instant du PUT.
- **État APRÈS** : md5 `317f0a1205267b07951f7c02ed81c299`, **490 755 o**, version **8.6.0** (date 2026-07-29).
- **Base dont part la livraison (déclaration exigée par la règle du 29/07)** : `dcbc4afe4d31a0b56bbd11c80cb045fb` — **identique à l'état de production**, comme la règle l'exige. L'exécutant a re-téléchargé sa base juste avant d'éditer et l'a déclarée au rapport.
- **Contenu promu** : l'ATELIER DE COMPOSITION (SITE-COURS-1) — schéma déclaratif de **121 composantes** (114 codées, 7 places réservées), cases en langage clair groupées en trois, champs édités en direct, aperçu navigable qui EST le document imprimé (`srcdoc` → `contentWindow.print()`), charte sobre du document en dur, impression A4 et demi-A4, produit « Fiche de séance », rattachement niveau/classe/élève/lot, grisage qui conseille sans verrouiller, persistance à `site/atelier/documents/<id>`, brouillon local et reprise, quatre gestes de base avec corbeille, mode test par routage `_site*`.
- **Restauration en cas de `BUG`** : mécanisme standard — le commit précédent ramène à l'état 8.5.2 ci-dessus, qui est un état sain (contrairement au cas bb4e). Aucune particularité.
- **Audit de la conscience (tout recalculé, rien repris de la parole de l'exécutant)** : diff 7 hunks / 1 355 ajoutées / 4 retirées, les 4 retirées étant exactement les 4 remplacements déclarés · **406 fonctions communes, 0 modifiée, 0 supprimée**, 71 ajoutées · double parseur 1/1 et 1/1 · `<script>` 1/1 inchangé, `<style>` 4→5 ouvrantes et fermantes · schéma **121 entrées uniques, 0 doublon**, familles A→K, natures `donnee`/`rendu`/`structure` · table de couverture **121 testées ↔ 121 déclarées**, 0 déclarée non testée, 0 testée non déclarée, 114 OK / 0 échec · script de couverture contrôlé NON complaisant (exige apparition ET disparition ET HTML différents, s'arrête si la tranche extraite ne correspond pas aux sources) · journal réseau : **11 écritures, toutes dans `site/atelier/documents/*` ou `corbeille/*`**, ordre PUT corbeille AVANT DELETE prouvé, **page élève = 4 requêtes, aucune vers `site/atelier`** · 35/35 verdicts verts · 6 captures présentes au sas.
- **Non testé, déclaré par l'exécutant** : dialogue d'impression réel (non éprouvable en headless), clic de restauration depuis l'écran Corbeille (format d'archive prouvé conforme, geste non joué), rendu visuel des 114 composantes une à une, polices Google en ligne.

## Point de retour — MICRO d'après SITE-COURS-1 (index.html), 29/07/2026
- **État AVANT** : md5 `317f0a1205267b07951f7c02ed81c299`, **490 755 o**, blob sha `b337a2ce605d0d7d1adfea25fe2d87980e2da108`, version **8.6.0**. Re-téléchargé depuis la production juste avant édition (règle du 29/07) et déclaré ici comme base.
- **État APRÈS** : md5 `ba698e667635164fb855282e844eb2fc`, **492213 o**, version **8.6.1**.
- **Contenu** : ① les 4 reformulations de textes élève validées par Paul (« Temps majoré » → « Tu as plus de temps », « Ce qu'on te demande vraiment » → « Autrement dit », « Pour t'alléger » → « Tu peux faire seulement », « Sous tes yeux » → « Pour t'aider ») ; ② l'**accord singulier/pluriel** des libellés selon le nombre réel (Paul : « au pluriel quand il y en a plusieurs, au singulier quand il n'y en a qu'un ») sur 6 libellés, par une table unique `AT_ACCORDS` + `atAccord()` + `atCompterLignes()` — pour accorder un libellé de plus, on ajoute une ligne et rien d'autre ; « Prérequis » reste invariable, « Domaine du socle » et « Attendus de fin de cycle » gardent leur vocabulaire institutionnel exact sur décision de Paul ; ③ **`textes/seanceSansDoc` → `/site/textes/seanceSansDoc`** (2 occurrences) : le chemin sans slash initial construisait une URL à hôte invalide, le `catch` renvoyait null en silence, et **le champ éditable demandé par Paul en M12 n'a jamais fonctionné depuis le 22/07**.
- **Audit** : diff 12 hunks / 29 ajoutées / **9 retirées, chacune justifiée une par une** (2 chemins, 1 pastille, 4 intitulés, 2 rendus de mots-clés) · ancres assertées uniques avant chaque substitution · double parseur `node --check` 1/1 et `acorn` 1/1 · invariants : **477 fonctions communes, 3 modifiées et ce sont exactement les 3 attendues** (`_chargerTextesSite`, `_editerTexteSeanceSansDoc` pour le chemin, `atelierDocumentHTML` pour les mots-clés), 0 supprimée, 2 ajoutées (`atAccord`, `atCompterLignes`) — *les deux formes `ATELIER_FORMES.ancrage_ligne/liste` sont anonymes assignées, donc hors du détecteur `function NOM(` : elles sont modifiées et c'était l'objet du lot* · **banc d'exécution réel : 15/15** (accords testés sur champ libre avec lignes vides, sur listes, et invariabilité de « Prérequis » vérifiée).
- **Restauration en cas de `BUG`** : mécanisme standard, le commit précédent ramène à la 8.6.0 saine.

## Point de retour — PROMOTION M-ÉCHECS-1 (index.html + mjpc-core.js), 30/07/2026
- **`index.html` AVANT** : md5 `ba698e667635164fb855282e844eb2fc`, **492 213 o**, blob sha `dc280b26154ca9ea0bb1b257f11e67d67fb925e5`, v**8.6.1**. Re-téléchargé et vérifié inchangé à l'instant du PUT.
- **`index.html` APRÈS** : md5 `8122689e00c615728ab77a71b045d387`, **508 257 o**, v**8.7.1**, socle MJPC-CORE **1.2.0**.
- **`mjpc-core.js` APRÈS** : md5 `04b3d303fe613434ce2c3e0c71657c32`, 13 496 o, 1.2.0 — **verbatim identique à l'embarqué** (16 fonctions comparées une à une, aucun écart d'octet).
- **Base dont part la livraison** : `ba698e667635164fb855282e844eb2fc` — identique à l'état de production, comme la règle du 29/07 l'exige.
- **Contenu promu** : le mécanisme des TROIS ISSUES d'une écriture (acceptée / refusée / panne) au socle, et son application à 52 écritures du site. `_sitePut`/`_siteDelete` ne répondent plus « c'est fait » sur un refus HTTP. `_applyPubCascade` n'affiche plus la publication avant d'avoir tous les verdicts et nomme les échecs chemin par chemin. `applyLinkChanges` ne met plus l'état local à jour sur refus. Bandeau unique anti-rafale avec « Tout réessayer ». `_corbeillePuis` distingue enfin refus et panne. Mode test inchangé, aucune fausse alerte.
- **⚠ POURQUOI 8.7.1 ET NON 8.7.0** : la livraison auditée au sas portait 8.7.0 ; la conscience y a ajouté une correction avant promotion (voir ci-dessous). **Deux fichiers différents ne doivent jamais porter le même numéro** — c'est la leçon directe de l'écrasement `reecriture_bb4e`. Le 8.7.0 n'est jamais allé en production et n'y ira jamais.
- **CORRECTION DE LA CONSCIENCE, sur ordre de Paul (« tu la fais mais tu fais attention »)** : `mjpcEcrireRest` était écrit `fetch().then(A).catch(B)` avec le callback appelé DANS A. **Défaut prouvé par exécution** : serveur répondant **200**, un bug quelconque en aval du callback était attrapé par le `.catch` destiné aux pannes réseau, qui rappelait le callback avec un verdict **PANNE** — callback joué **deux fois** et verdict **faux**, le bug lui-même avalé en silence. Même famille que le défaut réparé par ce morceau : une erreur qui se déguise en une autre. **Corrigé** en `.then(onOk, onErr).then(cb)` : le second argument de `.then` ne capture que le rejet du fetch, jamais le premier handler. **Preuve avant/après** : AVANT 2 appels (« acceptee » puis « panne »), verdict falsifié, bug invisible ; APRÈS **1 appel** (« acceptee »), verdict juste, bug visible en console. Appliquée aux DEUX fichiers pour que le canon reste identique à l'embarqué.
- **Audit du morceau par la conscience (tout recalculé)** : diff exécutant 49 hunks / 107− / **323+** *(son rapport annonçait 340+ — écart de comptage relevé, confirmé par `diff`, `diff -u` et `git diff --numstat`)* · invariants **479 communes, 43 modifiées et ce sont exactement les 43 du périmètre**, 0 supprimée · double parseur 1/1 et 1/1 sur les deux fichiers · `<style>` 6/6 · canon verbatim ✓ · **banc en mémoire de la conscience : 22/22** (trois issues exécutées, rétrocompatibilité des 12 appelants, mode test sans réseau ni fausse alerte, cascade qui attend ses verdicts et nomme ses échecs, corbeille refus ≠ panne avec option sûre, LIER qui ne modifie plus l'état local sur refus, zéro jargon, principe cardinal respecté) · diff de la correction de conscience : 3 hunks, **une seule fonction modifiée**, 0 supprimée, 0 ajoutée.
- **Vérification décisive du circuit de l'exécutant** : son journal montrait 8 écritures « ok » sur des chemins d'apparence réelle. **Contrôlé aux données du hub : RIEN n'est parti** — `site/3e/chapitres/1/title` toujours « Poésie et peinture au XIXe », `eleves_index/martin_lucas` `null`, `/eleves` 1 entrée, `/presence` 2, `/site/annonces` 1, `classes/3e_temoin` inexistant. Le « ok » était le verdict de son interception, pas une émission.
- **NON COUVERT, déclaré sans fard** : les clics réels sur la barre admin (le navigateur headless ne tient pas ce fichier de 507 Ko dans les conteneurs — frame détachée, trois configurations essayées, page triviale OK ; **trou laissé au test de Paul**) · un succès réel contre le hub (mandats de l'exécutant ET de la conscience en lecture seule : c'est structurellement le test de Paul) · le rendu visuel et le mobile 390 px (mesurés et capturés par l'exécutant, non rejoués par la conscience).
- **Restauration en cas de `BUG`** : mécanisme standard, le commit précédent ramène à la 8.6.1 saine. `mjpc-core.js` existait déjà en production : son commit précédent le ramène à 1.1.0.

## Point de retour — PROMOTION M-SÉCU-1 (index.html + mjpc-core.js), 31/07/2026
- **`index.html` AVANT** : md5 `8122689e00c615728ab77a71b045d387`, **508 257 o**, blob sha `02aa6acdb0ab1bf09ca056cac1bdd1e8bf107aa7`, v**8.7.1**. Re-téléchargé et vérifié inchangé à l'instant du PUT.
- **`index.html` APRÈS** : md5 `ecb3b356b793b3d9ab7490b1a86ff967`, **531 732 o**, v**8.8.0**, socle **1.3.0**.
- **`mjpc-core.js` AVANT** : md5 `04b3d303fe613434ce2c3e0c71657c32`, 13 496 o, blob sha `289e6628c289bdff803ff6de88491381818c43c2`, 1.2.0. **APRÈS** : md5 `f5e81602f8aee1ca17a9721546066efa`, 17 620 o, **1.3.0** — verbatim identique à l'embarqué (26 fonctions comparées, aucun écart d'octet).
- **Base dont part la livraison** : `8122689e00c615728ab77a71b045d387` — identique à l'état de production.
- **Contenu promu** : le COFFRE. §11 du socle (dérivation PBKDF2 310 000, AES-GCM, empreinte PBKDF2 100 000 à sel par entrée). Clé prof saisie **une fois par appareil**, mémorisée en `localStorage`, **jamais envoyée**, validée par **canari** AES-GCM en `/site/config/coffreCanari`. Migration non destructive par PATCH par élève : `chiffre` + `sel` + `empreinte` ajoutés, **le clair est conservé**. Affichage déchiffré prioritaire, repli clair. Sans clé : `✻✻✻✻` et gestes de génération, régénération et impression bloqués avec explication. Fiches d'appareils avec avertissement « poste partagé ». Porte prof : `PROF_CODES` continue **et** la clé ouvre. Empreintes des codes prof posées en `/site/config/profEmpreintes` pour M-SÉCU-2. Bloc DIAGNOSTIC enrichi.
- **⚠ CE MORCEAU NE PROTÈGE ENCORE RIEN** : le clair reste, côté élèves et côté professeur. **La protection ne prend effet qu'à M-SÉCU-3**, au retrait du clair. Ce qui est installé ici, c'est le coffre et sa clé.
- **Audit de la conscience — tout recalculé** : diff **13 hunks, 12− / 371+** au chiffre près · invariants **493 communes, 7 modifiées et ce sont exactement les 7 du périmètre** (`_putCode`, `_genererCodesClasse`, `_regenCodeEleve`, `_resetAllCodesClasse`, `_printCodesClasse`, `_profSectionEleves`, `doLogin`), 0 supprimée, 32 ajoutées · canon ↔ embarqué **26 fonctions, aucun écart** · double parseur sur les DEUX fichiers · **29/29 verdicts au banc en mémoire**, aucun non-vert.
- **PREUVE DÉCISIVE, REFAITE PAR LA CONSCIENCE** : le secret de test du banc (`ma phrase de coffre 2026`) cherché dans les **134 requêtes** du journal sous quatre formes — clair, base64, encodé URL, échappé JSON : **absent partout**. Tout est parti vers `hub.example`, jamais le vrai hub, avec des élèves fictifs dérivés des six canoniques (`bernard_emma_t_001`…).
- **Captures vérifiées visuellement** : écran verrouillé (`✻✻✻✻`, encart de saisie, trois boutons grisés, avertissement « poste partagé » en clair) · après rechargement, codes revenus **sans ressaisie**.
- **Écart relevé** : le rapport annonce 522 914 o pour un fichier qui en fait **531 732** — chiffre mesuré avant le dernier correctif de l'exécutant (l'encart déplacé en tête, qui était après le `return` « aucune classe active » et donc invisible sans classe). Le md5 fait foi ; un rapport à preuves ne doit pas porter un chiffre périmé.
- **Honnêteté de l'exécutant à consigner** : validation à 13,2 s au rechargement, **instruite au lieu d'être écartée**, prouvée artefact de la latence d'interception puppeteer (1,9 s hors navigation, < 0,6 s au banc) — et c'est cette instruction qui a fait trouver le défaut de l'encart.
- **NON COUVERT, déclaré** : hub réel (aucune écriture de production) · clics humains réels (gestes joués par `evaluate`) · impression papier · **Chrome Windows réel — recette de Paul nécessaire**.
- **Restauration en cas de `BUG`** : mécanisme standard sur les DEUX fichiers ; le commit précédent ramène `index.html` à 8.7.1 et `mjpc-core.js` à 1.2.0, deux états sains.

## Point de retour — MICRO ÉTANCHÉITÉ + PORTE DE RÉÉCRITURE (index.html), 31/07/2026
- **AVANT** : md5 `ecb3b356b793b3d9ab7490b1a86ff967`, **531 732 o**, blob sha `6ea7d58c22fc9121364a6bdf331f715f8da94930`, v**8.8.0**. Re-téléchargé depuis la production juste avant édition.
- **APRÈS** : md5 `faa6e9500d8a5fcafb301d9f498ebb78`, **534107 o**, v**8.8.1**.
- **DÉCLENCHEUR — recette réelle de Paul** : connecté en navigation privée comme une élève de 3e (AUDEBERT Élise), il visite le niveau 4e et **les outils qu'il avait dépubliés en 3e réapparaissent**. Sa décision de professeur se contournait en un clic.
- **CONTENU** : ① `_niveauOutils(level)` — pour un élève, le niveau de SES outils est le sien, jamais le niveau consulté ; pour le professeur, rien ne change. ② les onglets d'outils et ③ le bloc « Brevet blanc 4e » y passent. ④ **la porte « Mes réécritures »** vers `reecriture.html?mode=eleve`. ⑤ le texte de l'outil non branché devient élève-compatible.
- **CE QUI ÉTAIT DÉJÀ ÉTANCHE, vérifié avant de coder** : les CHAPITRES et SÉANCES ne fuyaient pas — `_visiblePourSession` filtre un élève sur SA CLASSE, pas sur le niveau affiché. *La conscience avait d'abord affirmé le contraire ; lecture faite, c'était faux.* Seuls les onglets et les extras, publiés PAR NIVEAU, fuyaient.
- **CE QUE LA DÉCISION DE PAUL PRÉSERVE** : l'élève navigue partout — le spiralaire l'exige — mais il retombe sur ses propres outils. Son argument : *« au lieu de croire qu'il pourra accéder à un outil de 4e, il se retrouvera juste dans le même outil »*.
- **`bb4e` se résorbe sans ligne supplémentaire** : le bloc était déjà conditionné par `if(level==='4e')` ; `level` devenant le niveau de l'élève, la condition tombe en 3e.
- **LA PORTE DE RÉÉCRITURE — cause de l'oubli, trouvée à l'historique** : la dictée, le QCM et l'analyse logique ont chacune leur porte (`openMesDictees`, `openEvalConn`, `openAnalyse`) ; la réécriture n'avait que celle de la variante 4e (`openBB4E`). **M8-IDENTITÉ (21/07, v8.4.0) formulait son point I2 comme un RETRAIT** — « le site ne liste plus d'objet nominatif » — et les portes en furent la CONSÉQUENCE, jamais l'objet. **La réécriture n'ayant aucune liste nominative à retirer, elle est passée à travers.** L'audit de l'époque a vérifié ce que I2 annonçait, il n'a pas demandé si l'essentiel manquait.
- **RÈGLE POSÉE PAR PAUL LE 31/07** : *« il ne faut pas qu'il y ait une méthode pour un outil, une autre pour un autre, sinon je ne saurai jamais comment afficher un travail d'élève. »* **UN SEUL MODÈLE : ① le travail rangé, listé par chapitre depuis les items liés · ② la porte de l'outil, bloc fixe ouvrant l'app en mode élève.**
- **Audit** : diff **6 hunks, 18 ajoutées, 4 retirées**, chacune justifiée · ancres assertées uniques · double parseur 1/1 et 1/1 · invariants **525 communes, 3 modifiées et ce sont les 3 attendues** (`applyPublished`, `showReecritureList`, `showEmptyTab`), 0 supprimée, 2 ajoutées (`_niveauOutils`, `openMesReecritures`) · **banc d'exécution 7/7** : élève de 3e consultant la 4e, la 3e, la 6e ; niveau avec majuscule et espace ; professeur qui voit le niveau consulté ; élève sans niveau et visiteur non identifié qui se replient sans casser.
- **TEXTES ÉLÈVE SOUMIS À PAUL, non validés** : « Mes réécritures — Identifie-toi et retrouve ton travail » · « Cet outil ouvrira plus tard. » (élève) et « Cet outil n'est pas encore branché. Il faut le brancher avant de le publier. » (professeur). *L'ancien texte disait à l'élève « Tu dois d'abord le créer avec Claude » — message destiné au professeur, affiché à des collégiens, et mettant le professeur en position d'inaccompli devant eux (principe cardinal).*
- **Restauration en cas de `BUG`** : mécanisme standard, le commit précédent ramène à la 8.8.0 saine.

## Point de retour — MICRO « PRÉVENU, PAS BLOQUÉ » (index.html), 31/07/2026
- **AVANT** : md5 `faa6e9500d8a5fcafb301d9f498ebb78`, **534 107 o**, blob sha `41466cb7f0deecd6c0aef5509f021198d1ff4977`, v**8.8.1**.
- **APRÈS** : md5 `73bb96e982b7c3b3810f87621d875cad`, **536 908 o**, v**8.8.2**.
- **DÉCISION DE PAUL (31/07)** : *« Non, elle ne doit pas être publiable indépendamment de son onglet. Simplement, si effectivement je publie sur une classe où il n'a pas de travaux, il faut que le site m'alerte en clair, avec une phrase qui explique précisément ce que l'élève va voir si je poursuis cette action. Principe, toujours pareil : prévenu, mais pas bloqué. »*
- **CONTENU** : `_apercuOngletVide(level,tabId)` compose un avertissement qui **DÉCRIT L'ÉCRAN DE L'ÉLÈVE** — il ne dit pas « c'est vide », il dit ce qui s'affichera. Deux cas distincts : onglet **non branché** (`image`, `etude`, `redaction`) → « une page avec une clé à molette et la phrase Cet outil ouvrira plus tard. Rien d'autre. » · onglet **branché mais sans travail rangé** → « la mention Aucun élément disponible pour le moment, puis le bouton *Mes réécritures* qui ouvre l'application. S'il n'y a rien à son nom dedans, il y arrivera sur un écran vide », suivi du rappel que le travail apparaît quand il est relié par le bouton LIER. Les deux se terminent par « Publier quand même ? ».
- **L'AVERTISSEMENT NE PARAÎT QUE SUR UNE PUBLICATION**, jamais sur une dépublication : retirer un outil n'a jamais besoin d'être plaidé.
- **FAMILLE DOCTRINALE** : même principe que le grisage de l'atelier (la machine conseille, elle ne décide jamais) et que `_corbeillePuis` (l'échec est un choix offert, jamais un silence, et l'option sûre est nommée).
- **Audit** : diff **3 hunks, 38 ajoutées, 1 retirée** (la pastille) · ancres assertées uniques · double parseur 1/1 · invariants **527 communes, 1 seule modifiée** (`togglePublishTab`), 0 supprimée, 1 ajoutée (`_apercuOngletVide`) · **banc d'exécution 5/5**, les textes joués pour de vrai : onglet non branché, onglet vide avec porte nommée, onglet AVEC travail rangé qui ne déclenche AUCUNE alerte, dictée vide, et absence de jargon vérifiée. **Défaut trouvé au banc par la conscience et corrigé avant promotion** : le cas « non branché » ne se terminait pas par « Publier quand même ? », donc le `confirm` posait une question muette.
- **CE QUI N'EST PAS FAIT, et pourquoi** : Paul avait signalé que la porte « Mes réécritures » et le bloc « Brevet blanc » se ressemblent et se comportent différemment (l'un sans bouton, l'autre publiable). **Mesure faite** : les 3 portes existantes n'ont aucun régime admin ; seul `bb4e` en a un, parce que c'est un EXTRA publiable et non une porte. La divergence n'est donc pas dans le comportement mais dans le **placement** — deux cartes d'aspect identique côte à côte. **La conscience ne l'a pas corrigé de son chef** : le placement était son choix, pas celui de Paul, et refaire un choix personnel serait répéter la faute. Question soumise, non tranchée.
- **Restauration en cas de `BUG`** : mécanisme standard, le commit précédent ramène à la 8.8.1 saine.

## Point de retour — MICRO PLACEMENT (index.html), 31/07/2026
- **AVANT** : md5 `73bb96e982b7c3b3810f87621d875cad`, 536 908 o, blob sha `a1e618372e89eb2d901ae065150bcad190c208dc`, v8.8.2. **APRÈS** : md5 `a1390f1db5f78d711761f8c8a48a27b4`, 537198 o, v**8.8.3**.
- **Décision de Paul** : *« le placement du bloc doit être comme les autres »*. La porte « Mes réécritures » passe **en dernier**, après le bloc Brevet blanc — comme chez la dictée, où la porte clôt l'onglet. Placée avant, elle mettait côte à côte deux cartes de même aspect aux comportements différents (l'une sans bouton, l'autre publiable parce qu'extra).
- **Audit** : diff **2 hunks, 2 ajoutées, 2 retirées** · double parseur 1/1 · invariants **528 communes, 1 seule modifiée** (`showReecritureList`), 0 supprimée, 0 ajoutée · ordre vérifié après coup : liste par chapitre → Brevet blanc → porte → affichage.
- **Textes élève VALIDÉS par Paul le 31/07** : « Mes réécritures — Identifie-toi et retrouve ton travail » · « Cet outil ouvrira plus tard. » (élève) · « Cet outil n'est pas encore branché. Il faut le brancher avant de le publier. » (professeur).
- **Restauration en cas de `BUG`** : commit précédent, 8.8.2 saine.

## Point de retour — PROMOTION M-SÉCU-2 (les NEUF apps), 31/07/2026
**Chaque app a son point de retour propre.** Un `BUG` sur une seule se restaure sans toucher aux huit autres.

| app | AVANT (md5 · o) | blob sha AVANT | APRÈS (md5 · o) | pastille |
|---|---|---|---|---|
| `analyse_logique` | `75f9f3695ffba9224c5ac8cdbf2dab0b` · 538786 | `158495edf98ad89ad69286602e2a3c821d17b676` | `2ddee5aa0a460eb8aa197044c3fe420a` · 555994 | 2.2.0 |
| `applause_meter` | `e58ce3ec8f2a7831103ef7a18453b3a2` · 623213 | `1e24f2f3ded9874d2338a9ed21558ae7cb1da72d` | `a362fa9044bc30b13c39380be3639541` · 640462 | 2.1.0 |
| `correction_dictee` | `2d0d39417bcb5f7126bb24e0ba0425aa` · 541588 | `d0ee40857e5d382f5c41d7ea562786edbc1d8b41` | `059988d3006c9687c64478c40c13dd8c` · 558504 | 6.1.0 |
| `dictee_universelle` | `6342dd533fe20c9107af27fe824a7aa2` · 1957540 | `b29191038cc6fb479685795de334800a8fbece8a` | `a91f72f0ee66f509ba6c324a6e07ce73` · 1975134 | 2.1.0 |
| `evaluation-qcm` | `f35653745b3bf2627bab29db00fcb457` · 503435 | `48201ec40cb7926d6deaf57efd468f35bcb69723` | `a230f5f0c0ad2082e6ff9709780bc1a9` · 520280 | 7.1.0 |
| `pilotage_debat_s3` | `405d11bb461d804a93ba383262fab659` · 452006 | `aff824a111e4a446551b92d8922408fda9ae9c45` | `905d5a5d10c206725016470bd0a5d4c2` · 468750 | 2026-07-31-1 |
| `reecriture` | `192eb26b741d1e171efa2a13187bd674` · 252151 | `61424c9fa14594b84803ebcbb2d0ebcfbb7b4e76` | `2a9fcbb34b8f1d5c44f1b5bdfa7046c6` · 271100 | 2.1.0 |
| `reecriture_bb4e` | `fe2492c69e5f1c5051fb03bf4f44db86` · 121416 | `4df6f23423ec2f692aea2a0b7eef50af34e74fc1` | `bf2c94acb074a5e99caf37cf05297d40` · 140365 | 2.1.0 |
| `worktrack` | `e37a0f8ad9f259f23020184d954a5bce` · 1017371 | `91354abe8b8a621c96a13d110dc4ea244d004244` | `ae4b8689268b8fd5138d34e0f05c0ef5` · 1034559 | 2026-07-31a |

- **Base** : chaque app re-téléchargée depuis la production à l'instant de l'édition, les neuf md5 déclarés au rapport et **recalculés un par un par la conscience**.
- **Contenu promu** : le canon **MJPC-CORE 1.3.0 ENTIER verbatim** remplace le socle 1.1.0 dans les neuf (§9 écritures + §11 coffre), et la section **« M-SÉCU-2 — LA VÉRIFICATION PAR EMPREINTE »**, identique à l'octet partout : `mjpcEntreeCode` (les quatre tolérances historiques de `codeAttendu`, prolongées pour retourner l'ENTRÉE), `mjpcVerifierCode` (empreinte prioritaire, **repli sur le clair**, discordances comptées), `mjpcVerifierProf` (code clair effectif · CLÉ ≥ 8 validée par le canari puis mémorisée · empreintes de `/site/config/profEmpreintes`), `mjpcProfDejaLa`, `mjpcOublierCleIci`, bandeau auto-monté. **La section est en LECTURE SEULE : aucune écriture au hub.**
- **⚠ RIEN N'EST ENCORE PROTÉGÉ** : le clair reste, côté élèves et côté professeur. **La protection prend effet à M-SÉCU-3**, au retrait du clair et des `PROF_CODES` des huit fichiers.
- **Q1 tenu, avec sa contrepartie** : le bandeau « La clé de chiffrement est mémorisée sur cet appareil » porte **à côté** du bouton d'ouverture le bouton « Oublier la clé sur cet appareil », dans CHAQUE app — exigence posée par la conscience parce que Paul travaille devant trente élèves et qu'une clé laissée sur un poste de salle devient une porte professeur en un clic. **Prouvé** : l'oubli fait depuis une page éteint le bandeau dans les neuf (même origine, même `localStorage`).
- **Q2 tenu** : repli sur le clair même en cas d'empreinte discordante — aucun élève dehors —, **avec comptage** (`MJPC_SECU2_DIAG`). Zéro discordance au hub à ce jour. **C'est là que se lira la liste des codes à régénérer avant M-SÉCU-3.**
- **Q3 tenu** : les surcharges Firebase des trois apps restent maîtresses ; les voies clé et empreinte s'ajoutent, rien ne se retire.
- **AUDIT DE LA CONSCIENCE — tout recalculé** : les neuf md5 de base ET de livraison, tailles comprises · socle **1.3.0 dans les neuf** · **canon ↔ embarqué : 26 fonctions comparées à l'octet, aucun écart** · double parseur script par script sur les neuf.
- **DEUX FAUX POSITIFS DE LA CONSCIENCE, INSTRUITS AU LIEU D'ÊTRE SIGNALÉS** : ① un script d'`analyse_logique` échoue au parseur — **même script, même longueur exacte (46 393 o), même début `<!DOCTYPE html>` dans la BASE** : c'est un gabarit HTML dans une balise script, pas du JavaScript, pré-existant ; ② la fonction `clean` semblait diverger du canon — `analyse_logique` en porte **deux, déjà dans la base**, une locale à un gestionnaire de pointeur et celle du canon, et le comparateur prenait la première. **La version du canon est bien présente à l'octet.**
- **LE PIÈGE DES COUTURES, RENCONTRÉ DEUX FOIS PAR L'EXÉCUTANT ET INSTRUIT** : ① le premier `</head>` de `dictee_universelle` est à l'octet **1 015 143, dans une chaîne SheetJS** — script cassé, trouvé par un parse script par script, pas par lecture ; ② l'ancre de repli `<body` est tombée sur le `"<html><body>"` du **SDK Firebase vendorisé** dans les trois apps qui l'embarquent au head. **Ancre finale : `^<body` en début de ligne.** C'est exactement la méthode que le registre des pièges réclame.
- **Preuves** : **110/110** au banc mémoire (les trois cas du login ×9, chaîne nue de vestige, discordance comptée, rattrapage `sanMJPC(name)`, prof par code/clé/empreinte, clé fausse refusée, oubli, et **la clé cherchée sous quatre formes dans le journal de chaque app : absente**) · **23/23** au banc navigateur sur serveur local (même origine réelle) : **la clé posée par une page est retrouvée par les neuf sans ressaisie**, mobile 390 mesuré, 136 requêtes sans fuite.
- **NON COUVERT, déclaré** : hub réel · clics humains · **Chrome Windows, recette de Paul** · SDK Firebase en conditions réelles (aborté au banc) · écrans prof complets après ouverture par le bouton · impression.
- **Restauration en cas de `BUG`** : par app, le commit précédent ramène à l'état AVANT du tableau ci-dessus, tous sains.

## Point de retour — PROMOTION M-SÉCU-3 · LE CLAIR DISPARAÎT (les DIX), 31/07/2026
**Point de retour par fichier.** Un `BUG` sur un seul se restaure sans toucher aux neuf autres.

| fichier | AVANT (md5 · o) | blob sha AVANT | APRÈS (md5 · o) | pastille |
|---|---|---|---|---|
| `index` | `a1390f1db5f78d711761f8c8a48a27b4` · 537198 | `aad13778818e877a38ce7214e9a16bc10a2cd418` | `939345b34af41af2cb0764b1f3772bb1` · 545789 | 8.9.0 |
| `analyse_logique` | `2ddee5aa0a460eb8aa197044c3fe420a` · 555994 | `011cdf006a6eb06aed7ab1607297b6e808ac6dfd` | `4e49d6d714b40b362679e507ea7f840d` · 555950 | 2.3.0 |
| `applause_meter` | `a362fa9044bc30b13c39380be3639541` · 640462 | `5c8112dbed6187db6b22638fe8a925b7acd5a0d9` | `c94e6f88020c830f8af0a6c61145dba5` · 640373 | 2.2.0 |
| `correction_dictee` | `059988d3006c9687c64478c40c13dd8c` · 558504 | `2b50bc4c0bf114f1a08be19bf4d3dde5133c56bd` | `d86e56fa79377389c21621b063f97355` · 558431 | 6.2.0 |
| `dictee_universelle` | `a91f72f0ee66f509ba6c324a6e07ce73` · 1975134 | `947197de84de52113bccc012ce52ecccb308ae4e` | `db6f242b4aeb0714209fdd796fcf3e4e` · 1974360 | 2.2.0 |
| `evaluation-qcm` | `a230f5f0c0ad2082e6ff9709780bc1a9` · 520280 | `df34ebdeda12995c9d2108cb63a316ea52443281` | `542ba6c50a25d1d01eb8e3da7858cc39` · 520197 | 7.2.0 |
| `pilotage_debat_s3` | `905d5a5d10c206725016470bd0a5d4c2` · 468750 | `3ebbc758dc54bc489bd2b74c8ed0e752859d8eaf` | `1cd9feeb3311d42abc8408e0256f06f1` · 468885 | 2026-07-31-2 |
| `reecriture` | `2a9fcbb34b8f1d5c44f1b5bdfa7046c6` · 271100 | `c09d2fa127f7db90a7641d5f2583068b07159070` | `359a56e5d3c0c5087909f5cdfa1ffa51` · 271443 | 2.2.0 |
| `reecriture_bb4e` | `bf2c94acb074a5e99caf37cf05297d40` · 140365 | `481904b5b39200d6f96839ea5eefbfcd7cd8d7da` | `764d2f5af79bfc902de3799c5f665724` · 140708 | 2.2.0 |
| `worktrack` | `ae4b8689268b8fd5138d34e0f05c0ef5` · 1034559 | `7c162a6cab88560397a4714fd89e0a345dbe44e7` | `2dfe32e911b4064851fcd09ba6f89683` · 1034102 | 2026-07-31b |

- **Contenu** : `PROF_CODES` **disparaît des dix fichiers** ; le **repli sur le clair disparaît** des neuf apps (une entrée sans empreinte est refusée) ; le site perd sa voie d'entrée par code clair et gagne la voie par empreinte ; `_allCodesTaken` devient asynchrone **par déchiffrement** (la clé est de toute façon exigée pour générer) ; **chaque code candidat est testé contre les empreintes prof et rejeté s'il correspond** — sans quoi un élève aurait pu se voir attribuer `1312` ; et **LE BOUTON « Retirer les codes en clair »**.
- **⚠ L'ORDRE EST INVIOLABLE, et il appartient à Paul** : promotion → **déploiement** → **vérification qu'un élève entre encore** → **alors seulement** le clic sur le bouton. Aucun retrait automatique n'existe dans le code (vérifié par la conscience : le retrait n'est atteignable que par `onclick`).
- **La chaîne du bouton, lue en entier par la conscience** : garde de clé → recalcul de l'empreinte de **chaque** code → **refus nommé** en cas de discordance ou d'entrée jamais préparée → dénombrement → **archive intégrale en `/corbeille/retrait-clair-<ts>`** → **ABANDON si l'archive échoue** (« aucun code n'a été retiré. Jamais de suppression sans archive ») → `Promise.allSettled` de PATCH `{code:null}` → compte rendu chiffré, et **le geste se déclare NON terminé** si un seul retrait échoue. **L'archive précède la purge dans le code** (position 135 contre 964), pas seulement dans le rapport.
- **QUATRE PORTES OUVERTES TROUVÉES AU-DELÀ DU MANDAT par l'exécutant** : ① l'aide d'`evaluation-qcm` **affichait « Codes prof : 1312 ou 3141 » à l'écran** ; ② `pilotage_debat_s3` **posait `1312` au hub** via `ensureProfPassword` (fonction supprimée ; **le nœud `debat_config/profPassword` vaut encore `1312`, cesse d'être lu, à purger**) ; ③ l'export de `dictee_universelle` **embarquait les codes prof en clair dans chaque fichier distribué aux élèves** ; ④ la sortie clavier du plein écran de `worktrack` comparait la frappe aux codes en clair.
- **AUDIT DE LA CONSCIENCE** : les dix md5 base et livraison · **canon ↔ embarqué, aucun écart dans les dix** · socle 1.3.0 partout · double parseur script par script (seul reliquat : le gabarit `@@ENDSCRIPT@@` d'`analyse_logique`, **KO à l'identique dans la base**, pré-existant) · aucune écriture automatique · **hub réel vérifié intact avant promotion** (122 entrées, 120 clairs, aucune archive de retrait).
- **MICRO DE LA CONSCIENCE, FAIT DANS LE STAGING AVANT PROMOTION** : un **commentaire** subsistait dans `applause_meter` — *« Gate code 1312 sur tout accès prof… »*. Le code était nettoyé, mais le commentaire restait un panneau indicateur au-dessus d'une porte murée. Corrigé avant le PUT (`applause_meter` : 640 373 o, md5 `c94e6f88020c830f8af0a6c61145dba5`), et **le rapport de l'exécutant annonçait « 0 occurrence, commentaires compris » : inexactitude sur le point qu'il désignait lui-même comme le premier à vérifier**.
- **DETTE CRÉÉE PAR CE MORCEAU, EN TÊTE DE M-DETTES** : *« le littéral est mort, PAS la valeur »* — les empreintes du hub dérivent des codes historiques, donc **`1312` et `3141` ouvrent encore la session professeur** pour qui les a déjà lus. Et le site **ne sait plus poser de nouvelles empreintes** : `secuPoserEmpreintesProf` n'est qu'un constat. **M-SÉCU-4 comble cette dette.**
- **Restauration en cas de `BUG`** : par fichier, le commit précédent ramène à l'état AVANT du tableau, tous sains. **Si le bouton a déjà été cliqué**, la restauration du code ne suffit pas : le clair est en `/corbeille/retrait-clair-<ts>` et doit être réinjecté depuis là.

## Point de retour — PROMOTION M-SÉCU-4 · CHANGER LE CODE PROFESSEUR (index.html), 31/07/2026
- **AVANT** : md5 `939345b34af41af2cb0764b1f3772bb1`, **545 789 o**, blob sha `9ce17af2730a9e0631f8a7eef9c69b2fe3e6cdc8`, v**8.9.0**. **APRÈS** : md5 `4bdc68b5c4c4dfe5c7d849884f64e12b`, **559 176 o**, v**8.10.0**.
- **LA DETTE COMBLÉE** : M-SÉCU-3 avait fait disparaître `PROF_CODES` des dix fichiers, **mais emporté la seule source qui savait POSER les empreintes prof**. Résultat constaté par Paul à sa recette : *« 1312 fonctionne dans le champ code, sans nom »* — depuis n'importe quel appareil, sans la clé, parce que les empreintes du hub dérivent des codes historiques. *« Le littéral est mort, PAS la valeur. »* **Cet écran rend la rotation possible.**
- **CONTENU** : l'écran « Code professeur », accès par l'encart sécurité (garde `secuExigeCle`), sous-vue du panneau. État : N fiches **datées** (`ts` sur les nouvelles, « posé avant ce jour » pour les deux historiques), **aucun code jamais affiché**. Trois gestes : ajouter · retirer (fiche identifiée **par son sel**, jamais par un indice périssable) · remplacer tout.
- **LA GARANTIE ZÉRO-FICHE, lue dans le code** : `if(fiches.length<=1)` → refus **avant tout réseau**, avec la sortie indiquée (« ajoute d'abord un nouveau code, retire ensuite l'ancien ») · remplacement en **écrire-d'abord-retirer-ensuite** : la nouvelle fiche est écrite, relue, son empreinte recalculée et confrontée AVANT tout retrait ; un échec à mi-course laisse anciennes + nouvelle, jamais zéro · **archive `/corbeille/code-prof-<ts>` avant CHAQUE geste, poursuite conditionnée à `a.ok`** · double saisie concordante exigée avant tout réseau · statut « effectif » seulement après relecture et recalcul.
- **GARDE AJOUTÉE PAR L'EXÉCUTANT, non demandée** : si la fiche visée n'est plus dans la liste (modifiée depuis un autre appareil), il **relit l'état** au lieu d'écrire par-dessus.
- **DETTE M-SÉCU-1 FERMÉE AU PASSAGE** : la **double saisie de la première clé**. Sur `canari-absent`, un champ de confirmation apparaît avec le texte du risque (« une faute de frappe ici ne se découvrirait qu'au prochain appareil ») ; discordance → refus, rien posé. Quand le canari existe, rien ne change.
- **AUDIT DE LA CONSCIENCE** : diff **6 hunks, 200 ajoutées, 2 retirées** (la pastille et un commentaire remplacé) · `1312`/`3141`/`PROF_CODES` : **0 occurrence** · canon ↔ embarqué **aucun écart** · double parseur vert · invariants **533 communes, 3 modifiées et ce sont les 3 attendues** (`_renderProfSection`, `secuEncartHtml`, `secuPoserCle`), 0 supprimée, 14 ajoutées · **hub réel vérifié intact avant promotion** (2 fiches, aucune archive `code-prof`).
- **Deux fausses alertes du banc, instruites et non écartées par l'exécutant** : deux écritures observées avant le geste — c'était la fiche d'appareil de M-SÉCU-1, légitime au chargement. L'ordre archive→écriture du geste reste absolu.
- **DÉCLARÉ, À SAVOIR** : la rotation vaut pour les **nouvelles entrées** ; une session professeur déjà ouverte sur un autre appareil n'est pas révoquée (elle vit sa durée, ou se ferme par « Oublier la clé sur cet appareil »).
- **Restauration en cas de `BUG`** : mécanisme standard, le commit précédent ramène à la 8.9.0 saine. **Si des fiches ont déjà été modifiées**, l'état précédent est en `/corbeille/code-prof-<ts>`.

## Point de retour — PROMOTION M-SÉCU-5 · LE PROFESSEUR REVOIT SES CODES (index.html), 31/07/2026
- **AVANT** : md5 `4bdc68b5c4c4dfe5c7d849884f64e12b`, **559 176 o**, blob sha `01cc301d192aa4d0865fe964d472d3b655e6158b`, v**8.10.0**. **APRÈS** : md5 `efade683cf072fc1249b803ff2cb163b`, **563 248 o**, v**8.10.1**.
- **CE QUI ÉTAIT CASSÉ EN PRODUCTION, et découvert par la recette de Paul** : après le retrait du clair, `secuCodeAffiche` sortait sur `!e.code` **avant de regarder le chiffré** → Paul ne voyait plus aucun code, la colonne affichait « — ». Sa question : *« si je ne les vois pas, comment je peux dépanner un élève qui l'a oublié ? »* Même cause pour `_eleveCode`, qui sert aussi de compteur : le bouton « Générer N manquants » s'affichait et ne faisait rien. Et `_putCode` **réécrivait le clair** à chaque geste : le retrait de M-SÉCU-3 se défaisait.
- **🔴 DEUX TROUS SUPPLÉMENTAIRES TROUVÉS PAR L'EXÉCUTANT, absents du prompt** : ① **le portail élève du SITE comparait `found.code!==code` en clair** — depuis le retrait, `found.code` vaut vide, donc **AUCUN élève ne pouvait plus se connecter par le site**, découvrable à la première connexion de septembre. *(Le test de Paul passait parce que la régénération d'`audebert_elise` à 16h35 lui avait reposé un clair.)* ② **l'impression sortait des puces** au lieu des codes, `_printCodesClasse` lisant `_eleveCode`. **Ni l'un ni l'autre n'étaient dans le prompt : c'est la contestation sourcée, et elle a évité une rentrée sans connexion.**
- **CAUSE RACINE DU TROU, à retenir** : le prompt de M-SÉCU-3 demandait de traiter `_allCodesTaken` — ce qui **vérifie** — et pas les fonctions qui **lisent** le clair pour l'**afficher** ni celles qui l'**authentifient**. **Un morceau qui retire une donnée doit lister TOUT ce qui la lit, pas seulement ce qui la vérifie.**
- **CONTENU** : `_eleveAUnCode` (nouveau, booléen clair OU chiffré : répare compteur, colonne et bouton) · `_eleveCode` (la valeur connue) · `secuCodeAffiche` (déchiffrement à la volée alimentant `SECU.cache`) · `_secuVerifCodeEleveSite` (nouveau, login élève par empreinte, **aucune clé requise**) · `_printCodesClasse` (déchiffre AVANT d'écrire, fenêtre ouverte dans le geste pour le bloqueur) · `_putCode` **n'écrit plus le champ `code`** · `secuRetirerClair` annonce proprement « 0 code ne porte encore son clair ».
- **MEILLEUR QUE LA PROPOSITION DE LA CONSCIENCE** : elle avait posé un `setTimeout` redessinant toute la section ; l'exécutant a fait un **rendu par ligne** (`code-aff-<san>`), sans redessin, sans bataille avec une saisie en cours. Il a aussi constaté que `secuDechiffrerCache` existait déjà depuis M-SÉCU-1 : les deux mécanismes coexistent, prouvé au banc.
- **AUDIT** : diff **14 hunks, 85 ajoutées, 13 retirées** — plus large que les 6/+39/−6 annoncés par la conscience, **parce que les deux trous n'y étaient pas** · double parseur vert · **canon ↔ embarqué aucun écart** · invariants **547 communes, 8 modifiées** (les 5 attendues + les 3 des trous sourcés), **0 supprimée**, 2 ajoutées · `found.code!==code` : **0 occurrence** · `_putCode` n'écrit plus le clair : vérifié.
- **PREUVES** : banc mémoire **15/15**, banc navigateur **8/8** avec les captures exigées par Paul (codes visibles avec la clé, `✻✻✻✻` sans, mobile 390, bouton « Générer 1 manquant » qui génère vraiment et n'écrit **aucun** clair).
- **CE QUE « TOUT RÉGÉNÉRER » FERA APRÈS CETTE PROMOTION** : `_putCode` écrit en **PUT**, donc il **remplace l'entrée entière** — chaque élève reçoit un nouveau code chiffré, sans clair, et **le clair résiduel d'`audebert_elise` disparaît par écrasement**. À faire classe par classe (il n'y a pas de bouton global), puis redistribuer.
- **Restauration en cas de `BUG`** : mécanisme standard, le commit précédent ramène à la 8.10.0 — **mais elle porte le portail élève cassé** : ne restaurer qu'en cas de défaut plus grave.

## Point de retour — PROMOTION SITE-COURS-2a · LA ZONE PROMPT IA → JSON (index.html), 31/07/2026
- **AVANT** : md5 `efade683cf072fc1249b803ff2cb163b`, **563 248 o**, blob sha `15b7dfca1b38cbf0dc9ab5a46d47f1a9a9cbd390`, v**8.10.1**. **APRÈS** : md5 `7731b10b421579055596816be4597b84`, **585 177 o**, v**8.11.0**.
- **POURQUOI CE MORCEAU PASSAIT AVANT TOUT LE RESTE** : Paul, trois fois dans la journée — *« je veux commencer à remplir mes documents de chapitres, EN PARALLÈLE de la fin du codage du site »*. **Il ne demandait pas une fonctionnalité mais de pouvoir travailler pendant que le chantier continue.**
- **CONTENU** : section `§ ZONE PROMPT IA → JSON`, bouton **✨ Écrire avec une IA** dans l'atelier. Trois temps sur le patron `worktrack` (`PROMPT_CHAPTER`, `promptView`, `injectView`, `doInject`, `validateChapter`, lus sur pièces) : ① un prompt qui **impose la discussion de cadrage** et ne libère le résultat que sur l'ordre explicite de Paul ; ② collage → **vérification à refus nommés** ; ③ **aperçu** puis choix.
- **LA LISTE DES COMPOSANTES EST GÉNÉRÉE, PAS RECOPIÉE** — décision de Paul du 29/07 contre la proposition d'un langage intermédiaire. `atPromptComposantes()` balaie `ATELIER_COMPOSANTES`, **exclut les 7 réservées**, énumère les **114** restantes avec identifiant, libellé français et type de champ. **VÉRIFIÉ PAR LA CONSCIENCE EN EXÉCUTANT LA FONCTION EXTRAITE DU FICHIER LIVRÉ : 114 identifiants présents, 0 réservée, 12 393 caractères.** Une composante ajoutée demain paraîtra sans qu'aucune liste soit retouchée (prouvé par composante factice au banc de l'exécutant).
- **Q1 tranchée par la conscience CONTRE la proposition de l'exécutant** : toutes les non-réservées, pas le bornage par zones. Motif : *un prompt long ne coûte rien à Paul, il le copie ; une composante absente de la liste, il ne saura jamais qu'elle existait* — c'est le mécanisme d'oubli payé deux fois le 31/07 (le cockpit, la porte de réécriture). **Le produit borne les CASES PRÉ-COCHÉES, pas le vocabulaire disponible.**
- **LE JSON ÉPOUSE `atDocNeuf`** (`produit`/`titre`/`cases`/`valeurs`/`blocs`) : l'injection est une recopie contrôlée passant par `atValeurTypee` — **aucun traducteur, aucune table en double**. Meilleure idée du cadrage.
- **LE PROMPT VIT EN FIREBASE** (`/site/atelier/prompts/fiche_seance`, `_siteGet` / `atSitePut`), **seed en dur** en repli si la base est muette : la dette de `worktrack` (prompt mémorisé sur le seul poste) n'est pas reproduite. Table indexée par produit — ajouter un des sept autres = une entrée de plus.
- **LE REMPLACEMENT EST EXPLICITE**, exigence répétée deux fois par Paul : deux boutons de même classe, **aucun présélectionné** · seconde confirmation qui **CHIFFRE ce qui sera perdu** (« 4 case(s) cochée(s) et 1 bloc(s) de contenu ») et annonce la corbeille · **archive `{_meta,data}` AVANT** · **ABANDON si elle échoue** (« rien n'a été remplacé »). **Ordre prouvé au journal réseau : `corbeille/…/atelier-remplacement_080313` précède la réécriture du document.**
- **AUDIT DE LA CONSCIENCE** : diff **4 hunks, 348 ajoutées, 1 retirée** — la seule ligne retirée est la pastille · invariants **549 communes, UNE SEULE modifiée** (`atRendreEditeur`, qui gagne le bouton), **0 supprimée**, 19 ajoutées · **`ATELIER_COMPOSANTES` identique à l'octet** : le schéma a été lu, jamais modifié · canon ↔ embarqué aucun écart · double parseur vert · **27/27** au banc mémoire, **11/11** au banc navigateur · captures nettes, **overlay des règles neutralisé** comme demandé.
- **Deux symptômes instruits par l'exécutant, non écartés** : les écritures `/manifestes/index` et `/presence/prof` au journal sont **pré-existantes** (publication du manifeste et présence prof au chargement) ; les écritures `/site/atelier/documents` avant le geste viennent de son propre banc. Assertions reformulées en **delta du geste** : entre la vérification et le choix, rien ne s'écrit.
- **SIGNALEMENT POUR LE MORCEAU DE LA CASCADE D'ADRESSES** : l'IA remplit `chapitre`, `seance`, `niveau`, `classe` (Q2). **Un CHEMIN D'ÉCRITURE EXISTE DÉSORMAIS** par `atIAAppliquer` — rendre les champs non éditables *à la main* ne suffira pas à le fermer ; il faudra décider s'il reste ouvert (l'exécutant pense que oui : c'est un remplissage, pas une saisie).
- **NON TESTÉ, déclaré** : le hub réel · une vraie discussion avec une IA et la qualité de ce qu'elle renvoie · le presse-papier réel (repli « copie à la main » câblé, non éprouvé) · Chrome Windows · l'impression · la recette de Paul.
- **Restauration en cas de `BUG`** : mécanisme standard, le commit précédent ramène à la 8.10.1 saine.

## Point de retour — PROMOTION M-PROMPT-1 · LE CANON DE LA ZONE PROMPT, 01/08/2026
- **`mjpc-core.js` AVANT** : md5 `f5e81602f8aee1ca17a9721546066efa`, 17 620 o, blob sha `696706fc88c96613907c33a3c9665562d1456a55`, **1.3.0**. **APRÈS** : md5 `d89d456389f598c7a731cf894a60a4cb`, **25 143 o**, **1.4.0**.
- **`correction_dictee.html` AVANT** : md5 `d86e56fa79377389c21621b063f97355`, 558 431 o, blob sha `482c034a5b3f03fe802c1dcb258444944a9dd2af`, **6.2.0**. **APRÈS** : md5 `9b700154a45d0f589bcf0d6caf957471`, **577 012 o**, **6.3.0**.
- **POURQUOI CE MORCEAU** : Paul veut un prompt maître qui produise un chapitre entier à partir de ses documents. **Mesure préalable : 7 apps sur 9 portent déjà une zone prompt, dont 4 chaînes complètes.** Le chantier appelait donc **une passe d'unification, pas une construction** — comme MJPC-CORE pour l'identité. Paul : *« on fait le plus propre, je ne veux pas avoir à revenir en arrière »*, écartant explicitement la voie courte.
- **CONTENU — §12 du canon** : `MJPC_PROMPT_CADRAGE` (le texte de `worktrack`, constante réutilisable) · `mjpcPromptVocabulaire` (**génère** la liste depuis une source fournie, réservées exclues, types traduits) · `mjpcPromptComposer` (assemble directives + cadrage + format + vocabulaire, **substitue les jetons `{{…}}`**) · `mjpcPromptChemin/Charger/Enregistrer` (persistance **par app ET par produit**, défaut en dur si la base est muette, écriture par verdict) · `mjpcVerdictOk` · `mjpcValidation` (**l'accumulateur**) · `mjpcInjecterAvecArchive` (**archive AVANT s'il y a quelque chose à perdre, ABANDON si elle échoue**).
- **LE CANON EST EXTRAIT, PAS INVENTÉ** — tableau de correspondance au rapport : la composition en pièces et la persistance viennent de `correction_dictee` ; le cadrage imposé de `worktrack` ; l'interpolation `{{JSON_DICTEE}}` de `correction_dictee`, généralisée ; le vocabulaire généré du patron `atPromptComposantes` de SITE-COURS-2a. **Seule l'archive-avant-écrasement n'est dans AUCUNE des quatre** : elle vient du chantier (M-SÉCU-3/-4), et l'exécutant l'a noté honnêtement.
- **DEUX ANOMALIES DU CANON TROUVÉES PAR L'EXÉCUTANT, SIGNALÉES ET NON RANGÉES** : le doublon **§8** (Manifeste L153, Session L169) était connu ; **mais le canon N'A PAS DE §10** (sections 1→8, 8, 9, 11) — **non relevé par quatre audits de la conscience le 31/07**. Il prend **§12**.
- **Q1 tranchée** : la persistance des prompts passe aux verdicts (c'est un RÉGLAGE) ; **l'injection des exercices reste sur le SDK** (elle porte le TRAVAIL de Paul, et changer son comportement hors-ligne n'est pas le mandat) → dette signalée, rejoint M-ÉCHECS-2.
- **Q2 tranchée** : aperçu et confirmation systématiques, archive **seulement s'il y a quelque chose à perdre** — *une archive de rien n'est pas une sécurité, c'est du bruit*. **Exigence ajoutée par la conscience** : quand il n'y a rien à perdre, la confirmation doit le DIRE (« cette banque est vide, rien ne sera perdu ») au lieu de poser la même question à l'identique, sinon Paul apprend à confirmer sans lire.
- **🔴 UN DÉFAUT RÉEL TROUVÉ PAR L'EXÉCUTANT ET CORRIGÉ AVANT LIVRAISON** : il avait écrit `mjpcEcrireRest(url,opts,function(ok,issue){…})` alors que **le canon appelle `cb(issue)` — un seul argument**. Son `ok` recevait l'objet, donc **toujours vrai** : un échec d'écriture serait passé pour un succès — **exactement le défaut que M-ÉCHECS a réparé le 30/07, réintroduit par-dessus**. Corrigé par `mjpcVerdictOk`, posée au canon et utilisée par les trois appelants.
- **LA LEÇON, À GRAVER POUR LES HUIT PASSES SUIVANTES** : *son banc mémoire ne l'a pas vu **parce que son propre stub appelait `cb(true,{…})`** — le stub était faux. C'est le banc NAVIGATEUR, sur le vrai code, qui l'a attrapé.* **Un stub qui ne copie pas la signature réelle valide un code faux.**
- **AUDIT DE LA CONSCIENCE** : md5 des documents et des quatre chaînes identiques aux siens · diff app 13 hunks / 334+ / 33− (2 retraits hors motifs, lignes déplacées dans des blocs asynchrones) · **canon ↔ embarqué, 34 fonctions, aucun écart** · invariants app **246 communes, 5 modifiées, 0 supprimée**, 17 ajoutées · double parseur vert sur les deux · **22/22** mémoire, **9/9** navigateur, dont **5 verdicts de NON-RÉGRESSION explicites** · journal réseau : une seule écriture, `/dictee_settings/promptDirectives`. **La conscience a EXÉCUTÉ elle-même les trois pièces neuves** : l'accumulateur rend trois motifs d'un coup dont un citant l'élément, le vocabulaire exclut la réservée et traduit les types, le jeton `{{X}}` est substitué et le cadrage imposé présent.
- **NON TESTÉ, déclaré** : hub réel · une vraie IA · Chrome Windows · l'écran prof en usage · l'impression · le presse-papier · les huit autres apps.
- **Restauration en cas de `BUG`** : mécanisme standard sur les deux fichiers ; le commit précédent ramène le canon à 1.3.0 et l'app à 6.2.0, deux états sains.

## Point de retour — PROMOTION M-PROMPT-2 · LES TROIS CHAÎNES AU CANON, 01/08/2026
| app | AVANT (md5 · o) | blob sha AVANT | APRÈS (md5 · o) | pastille |
|---|---|---|---|---|
| `worktrack` | `2dfe32e911b4064851fcd09ba6f89683` · 1 034 102 | `6d8254a898a94a3de8dda91bd31c723619568fe1` | `2518f6162a9029f325eeec8f0c20e52d` · 1 048 372 | meta `2026-08-01a` |
| `dictee_universelle` | `db6f242b4aeb0714209fdd796fcf3e4e` · 1 974 360 | `747cbe310bfd517dd8453c8c82ac4022806550a3` | `dfee9df9ebb5fb437e8a0fa8c8ddc339` · 1 985 615 | 2.3.0 |
| `pilotage_debat_s3` | `1cd9feeb3311d42abc8408e0256f06f1` · 468 885 | `22ffffbfb4bbaf77c853fec5ea9e6fd50c6e18ba` | `8d33882eff1b3b2b94067fa4b9819712` · 479 275 | 2026-08-01-1 |

- **Contenu** : les trois passent du socle **1.3.0 à 1.4.0** et adoptent la **§12** (canon de la zone prompt, promu le 01/08 avec `correction_dictee` 6.3.0).
- **LES TROIS DETTES FERMÉES** : ① **le prompt de `worktrack` n'était persisté NULLE PART** — `saveTpl(){ this.tpl=…; toast("Template enregistré."); }`, zéro `lsSet`, zéro Firebase, **et l'infobulle annonçait « mémorisées sur ce poste »**. Le chantier documentait « mémorisé sur le poste, pas en Firebase » : **c'était pire que documenté**. Désormais écrit par verdict, relu au chargement, défaut en dur en repli, infobulle corrigée. ② **`validateDebatImport` ne rendait qu'un booléen nu** (`!!(payload && (payload.debat || payload.binomes))`) → toast muet ; rend maintenant des motifs nommés. ③ **les validations s'arrêtaient au premier motif** ; elles accumulent et citent.
- **TROUVÉ HORS MANDAT PAR L'EXÉCUTANT** : `doInject` de `dictee_universelle` **se déclarait « Terminé » même quand des écritures avaient échoué** — corrigé (« Terminé pour N sur M… relance : seuls ceux qui manquent seront repris »).
- **LE GARDE-FOU seed↔production DE `worktrack` EST INTACT À L'OCTET** : `validateChapter` md5 `7f63aa1ffc10` et `chapterDefaults` md5 `5cf1abeef1ab`, **identiques base et livré** (vérifié par la conscience). La validation accumulatrice est une fonction **NOUVELLE posée à côté**, jamais à la place : aucune divergence possible entre l'injection et le comparateur, donc aucun faux positif introduit.
- **Q1 — LE PROMPT DE LA CONSCIENCE SE TROMPAIT** : `validateCarnetForDictee` n'est pas une pièce de la chaîne prompt mais une **validation prof d'un carnet d'élève** (`orderByChild("dicteeId")` → `profValidated`). Rangée à tort dans le prompt **sans que la fonction ait été lue**. Non touchée ; `parseInjectJson` traitée à sa place.
- **Q2 — `validerDocumentsJSON` LAISSÉE VOLONTAIREMENT** : elle accumule déjà (22 accumulations, 3 sorties précoces) et ses messages sont éprouvés. **Le canon existe pour rattraper ce qui manque, pas pour uniformiser ce qui marche.** La raison est **écrite dans le commentaire du fichier livré**, pour qu'aucune conscience ne la « range » plus tard.
- **Q3 vérifiée avant d'être affirmée** : la confirmation dit que les progressions ne sont pas touchées — **prouvé sur pièces**, le chapitre vit sous `MJPC.ROOT+"/chapitres"`, les progressions sous `progress/<chapId>/<uid>`, chemin distinct.
- **AUDIT DE LA CONSCIENCE** : les trois bases exactes · socle **1.4.0 dans les trois** · **canon ↔ embarqué : aucun écart, trois fois** · **0 fonction supprimée ×3** · double parseur 4/4, 8/8, 1/1 · diffs 8/+240/−10, 6/+205/−14, 5/+186/−4 · **32/32** au banc mémoire, **10/10** au banc navigateur, **13 verdicts de non-régression nommés**.
- **DEUX FAUX POSITIFS DE LA CONSCIENCE, INSTRUITS** : `make_xlsx_lib` semblait modifiée dans `dictee_universelle` — l'écart est **le canon lui-même** (1.3.0 → 1.4.0), englobé dans la portée textuelle de la fonction par l'extracteur, pas la bibliothèque SheetJS ; `ProfDebug` est le **périmètre exact** (tolérance aux clôtures ``` et accumulateur à la place du comptage).
- **DEUX SYMPTÔMES INSTRUITS PAR L'EXÉCUTANT** : ① sa section s'était retrouvée dans une **portée LOCALE** (`generateAnalysePrompt` est interne à un composant React) — attrapé par le banc NAVIGATEUR, pas par le banc mémoire. **Leçon : vérifier la PORTÉE de l'ancre, pas seulement son unicité.** ② le débordement mobile de `pilotage` à 390 px est **pré-existant, mesuré base ET livré, valeurs identiques** — dette signalée, à traiter avec la refonte multi-classes.
- **Restauration en cas de `BUG`** : par app, le commit précédent ramène à l'état AVANT du tableau, tous sains.

## Point de retour — PROMOTION M-PROMPT-3 · LES TROIS APPS « PARTIELLES » AU CANON, 01/08/2026
| app | AVANT (md5 · o) | blob sha AVANT | APRÈS (md5 · o) | pastille |
|---|---|---|---|---|
| `evaluation-qcm` | `542ba6c50a25d1d01eb8e3da7858cc39` · 520 197 | `fd0ccd0f297ec3a4c0ac209d49c9282c317061a5` | `7cec4f78285fce830f6a50fc6b7f9d69` · 534 063 | 7.3.0 |
| `analyse_logique` | `4e49d6d714b40b362679e507ea7f840d` · 555 950 | `ae2eecd0e99c2191c5f469a17d78df26812b7020` | `90b8401a0dbac5b9b38cc2c55f8bc649` · 568 116 | 2.4.0 |
| `applause_meter` | `c94e6f88020c830f8af0a6c61145dba5` · 640 373 | `31553ef7468dbf9389146651c26d8969953d22ac` | `4b1c6bdffac9f1cc04a251e0508e89fa` · 651 889 | 2.3.0 |

- **⚠ LE MANDAT DE LA CONSCIENCE ÉTAIT FAUX SUR LES TROIS APPS, et l'exécutant l'a prouvé** : elles n'étaient pas « partielles, sans chaîne constituée ». Vérifié par la conscience : `PROMPT_IA_DEFAUT` fait **3 324 caractères** (elle avait lu la première ligne d'une concaténation) et le prompt d'`evaluation-qcm` était **déjà persisté** en `qcm/settings/promptIa` ; **`parseCorrige` EST la validation du collage** d'`analyse_logique` (format à lignes `PROP|CODE|texte`, pas JSON) et `promptCorrige` **générait déjà** son vocabulaire depuis `ref.etiquettes` ; `parseCriteresJSON` existe dans `applause_meter`. **Deuxième erreur du même type en deux morceaux** → règle gravée au DISPOSITIF le 01/08.
- **CE QUI EST LIVRÉ** : les trois passent du socle 1.3.0 à **1.4.0** et adoptent la §12 **à hauteur de ce qui a du sens pour elles** — écriture par verdict, validations qui **accumulent et citent**, prompts **persistés** (`analyse_logique` et `applause_meter` ne l'étaient pas du tout), vocabulaire **généré** là où une source énumérable existe.
- **TROIS INJECTIONS REFUSÉES, ARGUMENTÉES — la meilleure part du morceau** : `evaluation-qcm` protège par **versionnement** (une éval qui a servi crée une version, résultats jamais mélangés) — **plus fin qu'une corbeille**, y superposer une archive-avant l'aurait brouillé · `analyse_logique` **affiche, elle n'écrit rien au hub** : poser une injection aurait été inventer un usage · `applause_meter` remplit un formulaire **que Paul ajuste avant d'enregistrer** — une injection directe aurait court-circuité l'ajustement que l'écran promet. **Une capacité inutile est une dette, pas un progrès.**
- **Q1 tranchée** : chemin historique conservé pour `evaluation-qcm` — **canoniser le mécanisme, pas l'adresse** ; déplacer aurait risqué de perdre le prompt déjà écrit par Paul, pour zéro gain.
- **Q2 tranchée, et elle a produit une règle de doctrine** : le vocabulaire d'`analyse_logique` est canonisé **à sortie identique**, alors que `validerDocumentsJSON` avait été laissée telle quelle à M-PROMPT-2. La différence : **on ne réexprime pas ce que PAUL lit et qui marche ; on canonise ce que la MACHINE consomme.** Gravée à la DOCTRINE.
- **AUDIT DE LA CONSCIENCE** : les trois bases exactes · **canon ↔ embarqué aucun écart ×3** · **0 fonction supprimée ×3** · modifiées : `ModalCreerEval`+`ModalPromptIA`+`tryParse` (qcm), `promptCorrige` (analyse), `CarteIACriteres`+`appliquer` (applause) — le périmètre exact · double parseur vert, **seul KO le gabarit `@@ENDSCRIPT@@` d'`analyse_logique` : 46 393 o, même début, IDENTIQUE base et livré**, pré-existant · **les CINQ `valider` d'`applause_meter` : cinq dans la base, cinq dans le livré, md5 identiques — intactes à l'octet** · **32/32** mémoire, **11/11** navigateur · journal réseau : **trois écritures, toutes des nœuds de prompts** · mobile mesuré **en delta base↔livré : aucun débordement introduit**.
- **RÈGLE DU 01/08 APPLIQUÉE PAR L'EXÉCUTANT** : chaque fonction posée **vérifiée présente sur `window`** dans la page réelle (8 par app), pas seulement en mémoire — c'est le contrôle né de l'incident de portée de M-PROMPT-2.
- **🔴 BUG PRÉ-EXISTANT TROUVÉ, SIGNALÉ, NON RÉPARÉ** : `evaluation-qcm` porte **deux déclarations de pastille** — la vraie à l'octet 116 552, puis **un gabarit de commentaire resté en dur, `var APP_VERSION = "…"`, à l'octet 119 267, qui l'ÉCRASE**. Vérifié par la conscience sur la base ET le livré. `window.APP_VERSION` vaut littéralement `…` : **la pastille de cette app ne dit plus sa version depuis un moment**, et la 7.3.0 restera invisible tant que le gabarit est là. **Isolé à cette app.** Un morceau d'une ligne suffit → M-DETTES.
- **Trois symptômes de banc instruits, aucun code en cause** : `evaluation-qcm` charge **React 17** et le **SDK Firebase v8** (le banc ne servait que React 18 et le SDK 9) ; ses balises portent `crossorigin`, donc une réponse sans en-tête CORS est rejetée. **Vérifié à chaque fois contre la base : comportement identique.** Corrigé côté banc, jamais côté code.
- **Restauration en cas de `BUG`** : par app, le commit précédent ramène à l'état AVANT du tableau.

## Point de retour — PROMOTION SITE-COURS-2c · LE PROMPT MAÎTRE DE CHAPITRE (index.html), 01/08/2026
- **AVANT** : md5 `7731b10b421579055596816be4597b84`, **585 177 o**, blob sha `1c73e4a936aaac1cea729bb61644eee4a79892e4`, v**8.11.0** (socle embarqué **1.3.0**). **APRÈS** : md5 `ff0d05badcd7ffd485ebc7875ba55386`, **623 281 o**, v**8.12.0**, socle **1.4.0**.
- **⚠ DÉCOUVERTE MAJEURE, À RETENIR POUR TOUT MORCEAU FUTUR SUR `index.html`** : **le socle embarqué N'EST PAS CONTIGU.** La pastille `APP_VERSION` et son en-tête de commentaire sont **INSÉRÉS AU MILIEU du socle**, entre la §9 et la §11 — mesuré par la conscience : socle 156 078 → 175 840, **pastille à 171 981**. **Remplacer le socle en bloc, comme dans les huit apps, aurait supprimé la pastille et tout son en-tête de restauration.** L'exécutant l'a mesuré et a **ajouté la §12 seule, verbatim** : canon ↔ embarqué **34/34 à l'octet**.
- **Autre mesure non prévue au mandat** : `index.html` **embarquait encore le canon 1.3.0** — SITE-COURS-2a (8.11.0) est antérieur à M-PROMPT-1, donc le site n'avait jamais reçu la §12 dont ce morceau dépend.
- **CONTENU** : le produit **CHAPITRE** s'ajoute à la zone prompt de l'atelier. Prompt composé par le canon : cadrage imposé · **demande de SES documents** (la progression vient de Paul, l'IA la structure) · consignes de **mise en cohérence** (séance sans compétence, notion hors attendus, trou, doublon — **rendues en discussion, pas dans le JSON**) · les **7 types de séance mesurés** · **la taxonomie ENTIÈRE générée** (154 notions + compétences, niveaux affichés). Longueur : **14 346 c.**, sous les 14 974 du `PROMPT_CHAPTER` de `worktrack` qui tourne en production. **Aucun bornage** — argumenté au cadrage : borner par niveau retirerait 7 notions sur 154 et priverait Paul du spiralaire.
- **LA PROMESSE DE SITE-COURS-2a EST TENUE, ET PROUVÉE** : « ajouter un produit = une entrée de plus ». **Les NEUF fonctions de la mécanique** (`atIAChargerPrompt`, `atIACopier`, `atIAModifier`, `atIAEnregistrerTpl`, `atIAValider`, `atIAApercu`, `atIAAppliquer`, `atIAInjecterNeuve`, `atIARemplacer`) sont **identiques à l'octet** — vérifié par la conscience. Seule `atPromptTexte` change, d'une ligne.
- **L'INVENTAIRE FACE À FACE** (exigence de Paul : *« lister précisément l'existant, pas simplement faire le compte »*) : chaque séance, chaque item avec son outil et son état de liaison, en regard **NOUVEAU / DÉJÀ LÀ / DIFFÉRENT**. **Notions nommées EN LIBELLÉ**, jamais l'identifiant seul.
- **TROIS VOIES, AUCUNE PRÉ-CHOISIE** : **compléter** (ne retouche jamais un item existant ; les différences sont listées et laissées à Paul) · **remplacer** (**archive AVANT**, arch@0 < doc@1, **ABANDON si elle échoue**) · **jumeau** (rang neuf, titre suffixé « (proposition) », **non publié**).
- **ÉCRITURE PAR INDEX, PROUVÉE AU JOURNAL RÉSEAU** : `/site/3e/chapitres/3/seances/1/items/…`, `/…/notions`, `/…/seances/2` — **jamais la liste entière, jamais `push`**. Le **trou d'index 0 est traversé, jamais supprimé** : le réécrire décalerait les neuf chapitres d'un rang et tous leurs `ordre`.
- **`published` N'EST JAMAIS ÉCRIT PAR L'INJECTION** : publier reste le geste de Paul — *« activable en un bouton »*. Vérifié au banc mémoire (nettoyage récursif) et au journal réseau.
- **LA LISTE DE TRAVAIL** : « À lier toi-même (N) » — séance, item, outil, raison. C'est le travail d'été que Paul annonce : *« lier, uploader les fichiers »*.
- **AUDIT DE LA CONSCIENCE** : diff **7 hunks, 623+, 3 retirées** (pastille, version du socle, la ligne de branchement) · **canon ↔ embarqué aucun écart** · invariants **568 communes, 2 modifiées, 0 supprimée**, 24 ajoutées · double parseur vert · **25/25** mémoire, **13/13** navigateur · **hub RÉEL vérifié intact** (chapitre 3 : 8 séances, 10 items) · mobile **1 débordement en base → 0 dans le livré**.
- **PORTÉE (règle du 01/08)** : les **19 fonctions vérifiées présentes sur `window`** dans la page réelle. **Une ancre a failli être fausse** : `/* ═══ fin § ZONE PROMPT IA ═══ */` existe **deux fois**, une en CSS et une en JS — rattrapé par ancrage contextuel.
- **Les deux graphies de `published`** (`3e_charles_de_gaulle` / `3E Charles de Gaulle`) : **signalées à l'écran, non corrigées** — dette assumée, sur des données que Paul s'apprête à vider.
- **NON TESTÉ, déclaré** : hub réel · une vraie discussion avec une IA · Chrome Windows · l'impression · deux chapitres de même titre (le premier gagne, déclaré non éprouvé) · la recette de Paul.
- **Restauration en cas de `BUG`** : mécanisme standard, le commit précédent ramène à la 8.11.0 saine.

## Point de retour — MICRO LES DEUX PORTES DE L'ATELIER (index.html), 01/08/2026
- **AVANT** : md5 `ff0d05badcd7ffd485ebc7875ba55386`, 623 281 o, blob sha `12cd0693dbaa3f23fbb5a1b80ff4bcec012d83a4`, v8.12.0. **APRÈS** : md5 `3f68b6a46cfe2ce9f012af0f02f3cb2f`, 626088 o, v**8.12.1**.
- **CONSTAT DE PAUL** : *« le chemin pour arriver au prompt de chapitre est trop caché. On passe par ouvrir une feuille, c'est étrange. Pareil pour le prompt de séance, en soi. »* **Mesuré** : le bouton vivait dans `atRendreEditeur`, **donc n'existait que si une feuille était ouverte**.
- **LE DÉFAUT N'ÉTAIT PAS L'ENDROIT MAIS LE MOMENT** : SITE-COURS-2a avait posé la zone IA dans l'éditeur parce qu'elle garnissait **la feuille ouverte** — c'était logique. SITE-COURS-2c y a greffé le chapitre, **qui ne produit aucune feuille** et n'avait donc rien à faire derrière une feuille ouverte. *Un produit greffé hérite du chemin d'accès du premier, même quand ce chemin n'a plus de sens pour lui.*
- **DÉCISION DE PAUL** : *« tout doit rester dans Atelier car c'est de l'édition dans les deux cas »* — séparer aurait dispersé la fabrication à deux endroits. **Les deux prompts sont des POINTS DE DÉPART : ils vivent désormais à l'ENTRÉE de l'atelier**, sur l'écran qui liste les Documents de travail.
- **CONTENU** : deux portes sur l'accueil — **« ✨ Construire un chapitre avec une IA » en premier** (le geste le plus large, celui de l'été de Paul) puis **« ✨ Nouvelle feuille avec une IA »**. La seconde crée la feuille **et enchaîne directement sur la zone IA** : *la feuille naît remplie*, Paul ne voit plus l'étape vide. **Le bouton de l'éditeur SUBSISTE** — garnir une feuille déjà commencée est un autre besoin.
- **Audit** : diff **4 hunks, 42 ajoutées, 2 retirées** (la pastille et la ligne d'accueil) · double parseur 1/1 · invariants **592 communes, UNE SEULE modifiée** (`atRendreListe`), **0 supprimée**, 1 ajoutée (`atNouvelleFeuilleIA`) · **CSS vérifié posé DANS une balise `<style>`**, pas dans du JS · **banc d'exécution** : `atNouvelleFeuilleIA` enchaîne « feuille enregistrée → prompt chargé (fiche_seance) → zone IA affichée », `AT_IA.tpl` et `AT_IA.charge` remis à zéro · ordre des portes vérifié dans le HTML produit : **chapitre avant feuille**.
- **Cibles ≥ 44 px** (`min-height:44px` sur `.at-porte`) et rendu resserré sous 430 px.
- **Restauration en cas de `BUG`** : mécanisme standard, le commit précédent ramène à la 8.12.0 saine.

## Point de retour — PROMOTION SITE-COURS-3a · LES DIAPOSITIVES DEVIENNENT DU TEXTE, 01/08/2026
- **AVANT** : md5 `3f68b6a46cfe2ce9f012af0f02f3cb2f`, **626 088 o**, blob sha `028a84e797d5013d06c304adb1b368a4e169b13b`, v**8.12.1**. **APRÈS** : md5 `2849b68059f6a554ce32368d170a0f5c`, **655 836 o**, v**8.13.0**.
- **CE QUE ÇA VAUT (doctrine du site XIII.3)** : *une diapositive n'est pas une image, c'est du texte mis en page.* La photographier perd le **reflow au téléphone**, le texte **sélectionnable et lu par un lecteur d'écran**, la **trouvabilité par la recherche**, et la correction d'une coquille en un champ. **Et le bénéfice décisif** : les diaporamas viennent de PowerPoint d'années différentes — en passant par le gabarit, ils ressortent TOUS dans la charte de Paul. **Le site cesse d'être un patchwork.** C'est aussi ce qui débarrasse Paul de ses gros fichiers Drive.
- **TRANCHÉ PAR LA DOCTRINE, APPLIQUÉ** : **JSON, pas HTML** — si l'IA produisait du HTML, chaque diapositive arriverait avec son style et l'on retomberait dans le patchwork. **Le JSON décrit le CONTENU, le gabarit applique la FORME.**
- **ONZE BLOCS, GÉNÉRÉS** : `titre`, `sous_titre`, **`paragraphe`**, `puces`, `numeros`, `definition`, `exemple`, `citation`, `tableau`, `note`, `image`. **Écart au cadrage assumé et signalé** : `paragraphe` ajouté aux dix prévus — *sans lui, l'IA aurait détourné `note` ou `exemple` pour rendre un texte courant*. Raisonnement retenu. Un bloc factice ajouté au schéma paraît dans le prompt sans qu'aucune liste soit retouchée.
- **L'IA NE CHOISIT JAMAIS LA FORME** : `style`, `couleur`, `police`, `taille`, `classe`, `align`, `css`, `html` → **refusés EN ÉTANT NOMMÉS** (« la forme est décidée par le site, retire-le »). **L'alternative textuelle est obligatoire sur `image`** — l'exécutant l'a imposée sans qu'on le demande : *sans elle on perd le lecteur d'écran, qui est l'un des motifs du morceau*. Tableau au-delà de 3 colonnes refusé avec la conduite à tenir.
- **LA RELECTURE EST BLOQUANTE** : chaque bloc s'affiche **dans sa forme finale ET avec son texte brut en regard**, une case « relu » par bloc, un compteur, **et le bouton d'enregistrement reste `disabled` tant que tout n'est pas relu**. Le raccourci « tout marquer relu » passe par une confirmation qui dit *« c'est toi qui réponds de ce qui sera publié »* — **Paul assume, il n'est pas piégé**. Le texte brut d'un bloc `image` **montre son alternative textuelle**, *« ce que personne ne relit jamais »*. Motif : la doctrine dit qu'une règle recopiée de travers *« se propage aux élèves avec l'autorité du site »*.
- **LE RENDU MESURÉ — la raison d'être du morceau** : **390 px, les onze blocs, ZÉRO débordement horizontal** ; **le tableau bascule en paires libellé/valeur** (`td` en `display:block`, en-tête par `::before`/`attr(data-ent)`) — **capture vérifiée par la conscience** ; **vrai texte** (ni canvas, ni svg) donc sélectionnable et lisible par un lecteur d'écran ; **aucune dépendance externe** ; **impression vérifiée deux fois**, dont sous `emulateMediaType('print')`.
- **STOCKAGE `/site/diaporamas/<id>`** — *l'atelier est l'établi, le site est la maison* : un diaporama rangé dans l'atelier pourrait être supprimé comme un brouillon et **casserait les items qui le désignent**. Deux durées de vie ne se mêlent pas.
- **LE VIEWER ÉLÈVE EST LIVRÉ** (branche dans `openItem`, patron `gallery`) : sans lui, le morceau aurait produit **des données que rien ne lit**. Un diaporama devient item par `{kind:'diaporama', source:'firebase_app', ref}` — **les trois champs existaient**, `CH_SOURCES` inchangé, **`CH_KINDS` gagne une valeur** pour que le prompt maître de chapitre puisse le désigner.
- **AUDIT DE LA CONSCIENCE** : diff **8 hunks, 425+, 3 retirées** (pastille, `CH_KINDS`, la ligne du bouton) · **canon ↔ embarqué 34 fonctions, aucun écart** · invariants **593 communes, 3 modifiées** (`atPromptTexte`, `atIARendre`, `openItem` — le périmètre exact), **0 supprimée**, 17 ajoutées · **la mécanique 11/11 identique à l'octet — troisième fois que « ajouter un produit = une entrée de plus » tient** · **28/28** mémoire, **9/9** navigateur · les 19 fonctions vérifiées sur `window`.
- **LE PIÈGE DES ANCRES DOUBLES S'EST REPRÉSENTÉ** : `fin § PROMPT MAÎTRE DE CHAPITRE` existe **deux fois** (CSS @87157, JS @505789) — évité par ancrage contextuel, comme à 2c.
- **NON TESTÉ, déclaré** : hub réel · une vraie IA et la qualité de ses transcriptions · Chrome Windows · l'impression papier réelle · la recette de Paul.
- **Restauration en cas de `BUG`** : mécanisme standard, le commit précédent ramène à la 8.12.1 saine.

## Point de retour — PROMOTION M-PROMPT-4 · LA PRÉSENTATION DE MJPC DANS TOUS LES PROMPTS, 01/08/2026
| fichier | AVANT (md5 · o) | blob sha AVANT | APRÈS (md5 · o) | pastille |
|---|---|---|---|---|
| `mjpc-core.js` | `d89d456389f598c7a731cf894a60a4cb` · 25143 | `08e627d6682f153e9f67712536fd4b826eda08e1` | `d9b40cc390a5034b294fbc8e31ca15cf` · 32040 | 1.5.0 |
| `index.html` | `2849b68059f6a554ce32368d170a0f5c` · 655836 | `6934a7006cad480b49be0a2bffa0a27091769d48` | `adb8623f19929e52f4862b3ea244ec87` · 663038 | 8.14.0 |
| `correction_dictee.html` | `9b700154a45d0f589bcf0d6caf957471` · 577012 | `07f3fa20930d5d236867ee15c335a3b0585739c4` | `e0d1e1b70bd94867b090f4fa6028fd93` · 584381 | 6.4.0 |
| `worktrack.html` | `2518f6162a9029f325eeec8f0c20e52d` · 1048372 | `8dfda13d84ba732a709299b5cd0bed188ee567cc` | `176a45573b2c198b0c96b84f259352fd` · 1055561 | 2026-08-01b |
| `dictee_universelle.html` | `dfee9df9ebb5fb437e8a0fa8c8ddc339` · 1985615 | `5292b08098ff7c786001eddc0e3c47a5bcd2fb94` | `c81e6a86da0972f262d273dd32fd5464` · 1992950 | 2.4.0 |
| `pilotage_debat_s3.html` | `8d33882eff1b3b2b94067fa4b9819712` · 479275 | `a6d7130cbfc19974785fde27e823a6c27544df39` | `f32f0eed58130067c468f39b7a665e2f` · 486485 | 2026-08-01-2 |
| `evaluation-qcm.html` | `7cec4f78285fce830f6a50fc6b7f9d69` · 534063 | `969cd8cfd75b7886272b4447dcdb9c68987a7eae` | `8e65e5183b34951c6b6e8486e8b2a173` · 541240 | 7.4.0 |
| `analyse_logique.html` | `90b8401a0dbac5b9b38cc2c55f8bc649` · 568116 | `629af44bd74a84e89e822266ba12dba3d7813fe0` | `ca3fb3d1f326bb600eb0256d0ae335fa` · 575400 | 2.5.0 |
| `applause_meter.html` | `4b1c6bdffac9f1cc04a251e0508e89fa` · 651889 | `f5cb038ba4a18ae378b8244bc4bdc8ce48b99888` | `77d24e20f0831de2d30985db1fa507cd` · 659222 | 2.4.0 |

- **LE DÉFAUT, constaté par Paul** : *« à aucun moment l'instance ne sait qu'elle code pour MJPC. Il faut qu'elle le lise d'abord, c'est l'évidence même. Sinon elle tirera la conversation dans un sens où je devrais la recadrer systématiquement. D'autant plus que je peux lui demander des conseils en cours de route. »* **Mesuré : 12 prompts sur 12, ZÉRO occurrence de « MJPC ».** La conséquence dépasse le recadrage : **un conseil hors sol est pire qu'un silence** — l'IA proposait une activité orale générique alors que Paul a une application de débat.
- **CONTENU** : la pièce **`presentation`** au canon **§12 (MJPC-CORE 1.5.0)**, placée **EN TÊTE** de l'assemblage — *l'IA doit savoir où elle est avant qu'on lui dise quoi faire*. Elle dit quatre choses : ① **où ça atterrit** (MJPC, niveaux → chapitres → séances → items, **et c'est Paul qui publie**) ② **avec quels outils** — liste **GÉNÉRÉE depuis `/manifestes`** ③ **ce qui commande** (le professeur jamais mis en cause, le papier premier, la mécanique au service de l'humain, **c'est Paul qui décide**) ④ **que l'IA peut être consultée en route** et doit raisonner avec les outils de Paul.
- **`usage` ET `quandPas` ENTRENT DANS `MJPC_APP`**, et remontent au hub par `publierManifeste`. **L'exécutant a ABANDONNÉ sa propre proposition (`MJPC_OUTILS`, une structure parallèle) parce qu'elle doublonnait `MJPC_APP.nom`** — le nom et l'usage vivent **au même endroit, dans le fichier de l'app**, celui qu'on modifie quand on change son métier.
- **SA MESURE PROUVE QUE LES DEUX SOURCES SONT NÉCESSAIRES** : `MJPC_APP.nom` dit « Dictée universelle » et « L'Applaudimètre » — **ni l'un ni l'autre ne dit la coévaluation**. Le nom canonique donne le **nom** ; le `<title>` et les écrans donnent le **quand**.
- **LE DOSAGE FAIT SON TRAVAIL** : tronc complet (3 373 c.) aux trois prompts du site ; forme brève (721 c.) aux sept apps. `worktrack` **+5 %**, `pilotage` **+10 %**, `correction_dictee` **+12 %**. **Sans la forme brève, `applause_meter` aurait subi +1 620 %.**
- **NON-ÉCRASEMENT PROUVÉ** : `mjpcPromptAvecPresentation` place la présentation **devant** et rend **intact à l'octet** le texte persisté — vérifié au banc mémoire et à l'écran sur `index`. **Aucun prompt existant n'est réécrit sur le fond.**
- **L'ABSENCE EST RENDUE VISIBLE** : une app sans `usage` paraît quand même — *« (usage à décrire : cette application existe mais personne n'a dit quand la proposer) »*. **Hub muet → la présentation le DIT** au lieu d'inventer. `reecriture` et `bb4e`, hors canon, paraissent ainsi : **comportement voulu**.
- **DEUX ERREURS DE MESURE, DE LA CONSCIENCE PUIS DE L'EXÉCUTANT, MÊME CAUSE** : tous deux ont écrit que **les manifestes étaient vides**. **C'est faux** — la première occurrence de `MJPC_MANIFESTE` dans chaque fichier est **le gabarit COMMENTÉ du canon**, identique partout. C'est **le piège de l'exemple commenté**, que la grille ordonne d'écarter *« avant toute regex »*. **Règle née de l'incident, retenue : *une mesure qui donne le même résultat dans neuf fichiers différents doit être suspectée avant d'être publiée.*** Une uniformité parfaite n'est presque jamais un fait.
- **AUDIT DE LA CONSCIENCE** : **les neuf md5 exacts, un par un** · canon **1.5.0, 38 fonctions** · **canon ↔ embarqué aucun écart, huit fois** · socle 1.5.0 partout · `usage` présent dans les sept apps · **la pastille d'`index` intacte à l'octet 179 489, DANS le socle non contigu — non écrasée** · **21/21** mémoire, **13/13** navigateur · **ZÉRO écriture réseau**.
- **DETTE ANNULÉE AU PASSAGE** : `debat_singes` vaut **`null`** au hub — supprimé le 17/07 comme le déclarait le manifeste de `pilotage_debat_s3`. Le signalement de l'exécutant était juste.
- **LES SEPT TEXTES `usage`, validés par Paul** (le huitième et le neuvième — les réécritures — restent « usage à décrire »). Ils sont dans `MJPC_APP.usage` de chaque app et **se corrigent en une ligne**.
- **Restauration en cas de `BUG`** : par fichier, le commit précédent ramène à l'état AVANT du tableau.

## Point de retour — PROMOTION M-DOC-1 · LE DESCRIPTIF PROF, PREMIER LOT, 01/08/2026
| app | AVANT (md5 · o) | blob sha AVANT | APRÈS (md5 · o) | pastille |
|---|---|---|---|---|
| `applause_meter` | `77d24e20f0831de2d30985db1fa507cd` · 659 222 | `494c91c2b8034749210f79091ee11f14f5da37ec` | `62cee16d74e95662e14354d6651199a6` · 665 724 | 2.5.0 |
| `analyse_logique` | `ca3fb3d1f326bb600eb0256d0ae335fa` · 575 400 | `b345569b172f910ed74fe0fb4e47d05d63c0985a` | `5e3663bf86625a581a7468fae31d6dd5` · 581 601 | 2.6.0 |
| `evaluation-qcm` | `8e65e5183b34951c6b6e8486e8b2a173` · 541 240 | `0e41b0ba7c547154a63ee3996f09dc5f134ddb63` | `2588a35aa077f02796dab999cce55652` · 547 444 | 7.5.0 |

- **LE CANON EST `worktrack`** (demande de Paul du 11/06, confirmée le 01/08). Forme reproduite : section **« 📖 Comment l'app fonctionne — pédagogie et mécanique »** en **queue des réglages prof**, volets **`<details>` NATIFS, zéro JavaScript**, **intention en italique D'ABORD puis mécanique chiffrée**, **lexique en dernier volet**.
- **RAISON D'ÊTRE** : *mémoire institutionnelle — pour soi-même dans six mois, pour répondre aux contestations d'élèves AU CHIFFRE PRÈS, pour les tiers : collègues, parents, inspection.* **Pendant PROF du « ? » élève** : l'aide élève reste intacte à l'octet dans les trois.
- **22 VOLETS** : 8 · 7 · 7.
- **TROIS NUANCES DÉBUSQUÉES PAR LA VÉRIFICATION AU CODE — c'est l'objet même du morceau** : ① `applause_meter` calcule **une MÉDIANE, pas une moyenne** — *un descriptif naïf aurait écrit « moyenne », et Paul aurait répondu FAUX à un élève qui conteste* ; ② `evaluation-qcm` en mode partiel a **un plancher à 0 ET un plafond** — *un élève qui coche une bonne et trois mauvaises obtient 0, pas moins 2* ; ③ `analyse_logique` : **une dimension de poids zéro ne compte pas dans le total possible**, donc **ne pénalise pas** — nuance trouvée en rédigeant, dans aucun cadrage.
- **🔴 CE QUE LE BANC ÉCRAN A TROUVÉ, ET QUE LE STATIQUE NE POUVAIT PAS VOIR** : `evaluation-qcm` n'avait que **SIX volets** alors que le rapport en annonçait sept — le septième portait *« à préciser au moment de la rédaction »* et **n'avait jamais été écrit**. **Comblé** : « Le déroulé d'une passation », écrit depuis les boutons mesurés, intention *« le professeur garde la main sur le rythme — le chronomètre cadence, il ne commande pas »*. **C'est exactement l'exigence de Paul : « on ne peut pas décrire une app partiellement ».**
- **PREUVE D'ÉCRAN — 21/21** : volets rendus en `<details>` natifs (8, 7, 7 comptés dans le DOM) · **un clic ouvre le volet sans aucun JavaScript** · intention en tête · lexique en dernier · **390 px tous volets ouverts : zéro débordement**, cibles ≥ 44 px · **impression** : tous les contenus visibles même volets fermés, chaque volet non coupé.
- **AUDIT** : diffs 4, 4 et 5 hunks · **0 fonction supprimée ×3** · une seule fonction modifiée par app · **l'aide ÉLÈVE intacte à l'octet ×3** · les **cinq `valider` d'`applause_meter` inchangées** · parseurs verts.
- **CORRECTIF HORS MANDAT, prouvé** : le gabarit qui **ÉCRASAIT la pastille** d'`evaluation-qcm` est retiré — elle dit enfin sa version.
- **NON PROUVÉ, déclaré** : que Paul CONNECTÉ voie la section à sa place exacte (pose vérifiée statiquement, **pas cliquée**) · Chrome Windows · l'impression papier réelle.
- **DETTE OUVERTE, décidée par Paul le 01/08** : **`DOC_PROF_HTML` est entièrement EN DUR.** Or ce descriptif est **la source de l'IA de conception de chapitre** : figé dans le code, chaque précision exigerait un morceau de développement, **donc il vieillira**. **À rendre ÉDITABLE ET PERSISTÉ, volet par volet**, sur le mécanisme du canon §12. **Morceau suivant.**
- **Restauration en cas de `BUG`** : par app, le commit précédent ramène à l'état AVANT du tableau.

## Point de retour — PROMOTION SITE-COURS-2e · LE CHAPITRE DÉCLARE ET SE RÉSUME, 02/08/2026
- **AVANT** : md5 `adb8623f19929e52f4862b3ea244ec87`, **663 038 o**, blob sha `3f227ab775145f8dc88f09db054c0d8006124413`, v**8.14.0**. **APRÈS** : md5 `97bf48794e7dc4cd5821332ae467d9e6`, **679 981 o**, v**8.15.0**.
- **⚠ CE MORCEAU EST LE PREMIER MAILLON D'UNE CHAÎNE** (avertissement du plan-index, posé le 01/08) : chapitre → Concordance → profil longitudinal → conseil → M20. **Le champ `notions` n'est pas une étiquette : c'est le point d'entrée de M15, M20, du COCKPIT et de la famille K.** Les neuf apps portent toutes `notions: []` — **elles ne savent pas ce qu'elles font travailler. Le chapitre le sait désormais.**
- **① LA RÉPARATION — ET LA MESURE DE LA CONSCIENCE ÉTAIT FAUSSE.** Le mandat annonçait *« `chInjecterConfirme` n'écrit pas les tags, zéro occurrence »*. **Faux : 5 occurrences de `notions` et 4 de `competences`** — mesure prise sur une fenêtre tronquée, **même faute que pour les manifestes le 01/08**. **Le vrai trou, trouvé par l'exécutant, est plus fin** : `if(m.se.items && m.se.items[k]) return;` — *« jamais un item existant »* — donc **un item déjà là ne recevait JAMAIS ses notions**, et c'est le cas le plus fréquent (les chapitres de 3e portent des items sans tags). **Réparé** : les tags s'ajoutent **s'il n'en a pas**, par écriture ciblée `…/items/<k>/notions`, **sans jamais toucher au reste de l'item**. Prouvé au journal réseau. **Onzième contestation sourcée fondée depuis le 31/07.**
- **RESTE VOLONTAIRE, et dit pour que personne n'y voie un oubli** : sur une **séance** qui a déjà des tags, l'injection ne les écrase pas. *« Compléter ne touche à rien » s'applique à ce qui EST écrit ; un champ ABSENT se remplit.*
- **② LE CHAPITRE DÉCLARE** : `entree`, `competencesMajeures` (**une LISTE** — *« une compétence majeure ou plusieurs, c'est MOI qui dit, et l'IA CONSEILLE »*), `competencesMineures`. Écrits **par les trois voies**, y compris « compléter ». **Fondement du programme du cycle 4** : *« les professeurs hiérarchisent des compétences majeures et mineures, et en équilibrent l'ensemble sur l'année »* ; le **projet d'apprentissage** (3-4 semaines) remplace la séquence — **c'est l'échelle du chapitre**, et **un projet = une compétence majoritaire**.
- **6e ET 5e RESTENT OUVERTES, SANS VALEUR INVENTÉE** : *« la liste des entrées de ce niveau n'est pas encore arrêtée : ce que tu écriras sera accepté tel quel, et je te le redemanderai le jour où elle le sera. »* **Aucun refus.** *Un champ rempli d'office avec une valeur inventée est pire qu'un champ vide : personne ne saurait qu'il faut le corriger.* Paul enseigne 3e et 4e : la décision peut attendre.
- **③ L'ÉTAT DE L'ANNÉE, GÉNÉRÉ** : `chEtatAnnee` lit **la liste entière** des chapitres du niveau (là où `chInventaire` n'en regarde qu'un) et rend par chapitre : rang, titre, entrée, **compétences majeures EN LIBELLÉ** (règle des deux publics), plus deux synthèses — **« déjà majeures plusieurs fois »** (le matériau de l'alternance) et **« entrées pas encore abordées »**. Le trou de liste (`chapitres[0] === null`) est traversé. **L'alternance porte sur le POIDS des compétences, pas sur le type de séance** : *« un atelier d'écriture reste possible au chapitre 2 — mais l'écriture n'y est plus majeure. »*
- **⚠ LE QUANTITATIF ANNUEL N'EST PAS MESURABLE** — rien ne déclare les œuvres intégrales, les cursives ni les groupements. **Le prompt dit explicitement à l'IA : « DEMANDE-MOI le décompte, ne le devine pas. »** *Pas de champ `oeuvres` posé dans ce morceau : il serait rempli sur un chapitre et vide sur les huit autres, et l'aval lirait ce vide comme une information.* Objet à instruire d'un coup.
- **④ LE SOMMAIRE — séance de rang 0, CALCULÉ** : entrée, majeures et mineures en libellé, plan des séances, notions rencontrées (séances ET items, dédoublonnées), plus la **zone écrite** (`problematique`, `aRetenir`). *Un sommaire écrit mentirait dès qu'une séance change ; celui-ci se recalcule.* **Séance ordinaire** : il porte des items comme les autres (*« si je veux y ajouter un lien de film, une ressource externe, c'est parfait »*). **Publiable** — *« sinon l'élève a en permanence sous les yeux les 8 résumés de l'année et il n'y a plus de découverte »* — et **`published` n'est jamais écrit par l'injection**.
- **PROPOSÉ, COCHÉ PAR DÉFAUT, DÉCOCHABLE** : *un chapitre « doit toujours commencer » par lui, mais l'écrire sans le dire serait une écriture non demandée.* Décoché : rien n'est écrit, prouvé.
- **IL SE SUFFIT À LUI-MÊME, et le dit** : critère *pouvoir dire ce que le chapitre a travaillé sans relire les séances*. S'il manque quelque chose, **l'écran le NOMME** (« ⚠ Il manque à ce sommaire : … Il sera créé quand même, mais le chapitre suivant en saura moins »).
- **🔴 CE QUE LE BANC ÉCRAN A TROUVÉ — deuxième fois de la journée qu'il voit ce que le statique ne peut pas voir** : le sommaire s'écrit **au rang 1 de la liste** avec `ordre:0` (la liste n'est pas décalée). **Le site trie-t-il par `ordre` ou par position ?** Mesuré : **les trois tris du fichier sont `(a.ordre||0)-(b.ordre||0)`** — vérifié par la conscience dans le fichier livré. **Le sommaire s'affiche donc en tête sans qu'aucun index ait bougé.** *Si le tri avait été positionnel, il serait apparu en dernier.*
- **AUDIT DE LA CONSCIENCE** : diff **14 hunks, 260 ajoutées, 8 retirées** toutes justifiées — dont **la ligne « jamais un item existant »**, objet de la réparation · **canon ↔ embarqué 38 fonctions, aucun écart** · invariants **615 communes, 6 modifiées et ce sont les 6 attendues, 0 supprimée**, 11 ajoutées · double parseur vert · **19/19** banc mémoire, **15/15** banc écran · journal réseau : 14 écritures, **aucune hors les nœuds attendus, aucun `published`** · le socle non touché · ancre prise par contexte (marqueur en double, CSS @87157 / JS @521350).
- **NON TESTÉ, déclaré** : l'impression papier réelle (rendu `print` vérifié, spouleur non) · le hub réel · une vraie IA (que l'état de l'année produise une alternance fondée ne se prouve qu'à l'usage) · Chrome Windows · **le rendu chez l'élève** (le sommaire est écrit et trié en tête, jamais ouvert depuis un compte élève).
- **SIGNALEMENT DE L'EXÉCUTANT, à ne pas perdre** : **une séance de poésie n'a aujourd'hui aucune notion à porter** — la taxonomie ne couvre que la langue. Un chapitre « Poésie » déclarera son entrée et ses compétences, **mais ses séances resteront sans notions, et l'aval lira ce vide**. Le pan littéraire est un morceau à part, **à instruire avant que le profil longitudinal ne s'en serve**.
- **Restauration en cas de `BUG`** : mécanisme standard, le commit précédent ramène à la 8.14.0 saine.

## Point de retour — PROMOTION M-TAXO-LIT · LE PAN LITTÉRAIRE DE LA TAXONOMIE, 02/08/2026
- **`taxonomie_atelier.json` (dépôt) AVANT** : md5 `62d0ed999ab3569310d86f77ca8485eb`, **80 663 o**, blob sha `e9f500239b48416d8e5ddfe543ab62516dfd1088`, **v1.3.1**. **APRÈS** : md5 `26128f95a0c0b59f45f6cc672218497b`, **93 110 o**, **v1.4.0**.
- **`/taxonomie` (hub) AVANT** : 5 domaines, 154 notions, v1.3.1 — identique au dépôt. **APRÈS** : le MÊME fichier.
- **L'IDENTITÉ DES DEUX SUPPORTS EST GARANTIE PAR CONSTRUCTION** : le générateur sérialise **une seule chaîne JSON** et l'écrit dans les deux destinations. *Ce n'est pas une comparaison après coup.* Vérifié par la conscience : **md5 égaux, 93 110 o des deux côtés.**
- **POURQUOI CE MORCEAU** : depuis le 02/08, le chapitre tague ses séances — et **une séance de poésie n'avait AUCUNE notion à porter**. Paul : *« je ne commence pas à écrire mon chapitre sans qu'il soit entièrement rattachable dans la taxo. »* **Premier maillon de la chaîne** chapitre → Concordance → profil → conseil → M20.
- **CE QUI EST LIVRÉ** : **2 domaines, 11 familles (`fam-41` à `fam-51`), 56 notions.** Total : 5→**7 domaines**, 40→**51 familles**, 154→**210 notions**. `meta.version` **1.4.0**.
- **⚠ LA MÉTHODE EST CE QUI DONNE SON AUTORITÉ AU RÉSULTAT.** Les 154 notions de langue venaient d'un audit Éduscol (20/07) ; le pan littéraire est bâti de même. **L'exécutant a lu EN ENTIER les trois « ATTENDUS de fin d'année » (5e, 4e, 3e)** — documents **distincts du programme**, et c'est là que se trouve ce que le programme laissait en catégories.
- **DEUX COLONNES, ÉCRITES DANS LA DONNÉE ELLE-MÊME** : chaque notion porte un champ **`source`** — soit `ATTENDU — <niveau> : « citation verbatim »`, soit `CHOIX DE PROGRESSION DE PAUL`. **La distinction survit au rapport : un inspecteur peut la lire dans le fichier.** **28 prescrites · 28 choix de Paul.**
- **VALIDATION DE LA CONSCIENCE, notion par notion, contre les trois documents relus** : **les 28 citations de la colonne A sont EXACTES, aucune approximative, aucune empruntée à un document non lu.** Et **aucun des 28 termes de la colonne B ne figure dans les trois documents** — le classement est juste.
- **DEUX NUANCES QUI DISTINGUENT UN RÉFÉRENTIEL HONNÊTE D'UN RÉFÉRENTIEL COMPLAISANT** : ① **l'antithèse est en B** alors que « figures d'opposition » est prescrit en 4e — *la citation nomme la CATÉGORIE, pas la figure* ; ② **la focalisation narrative est en B** alors que « point de vue » est prescrit — *mais pour l'IMAGE* (« plans, cadrage et point de vue »). **Les deux sont rangées à côté de la notion prescrite qui les appelle** (`fam-45` après les figures d'opposition, `fam-42` avec les voix narratives) : ce qui compte est leur statut, pas leur famille.
- **CE QUE LA LECTURE DE LA 5e A CHANGÉ, et qui justifie à elle seule l'aller-retour** : **sept notions basculent de B vers A** — situation d'énonciation, genres littéraires, images, rythme, sonorités, sonnet, procédés du comique. *Sans elle, Paul aurait présenté comme choix personnel ce que le programme attend d'un élève de cinquième.*
- **LA JUSTIFICATION DE PAUL POUR LA COLONNE B, retenue telle quelle** : *« j'ai choisi un ensemble cohérent plutôt qu'une approche de survol »* — **fondée par les attendus eux-mêmes** : on ne récite pas un sonnet en respectant son **rythme** (5e) et on ne relie pas **les mots à la rime** (4e) sans compter des syllabes. **Notions à part entière, identifiants propres** : *un mètre n'est pas une rime, et les confondre produirait un profil illisible.*
- **L'ANALYSE DE L'IMAGE — DEUX RAISONS, PAS UNE** : ① prescrite aux trois niveaux ② **`CH_TYPES_SEANCE` porte `intro_image`, LE PREMIER TYPE de la progression de Paul** — la séance 1 de chacun de ses chapitres est une analyse d'image, **et elle n'avait aucune notion à porter**. Même trou que la poésie, sur le type de séance le plus fréquent.
- **ANTI-DOUBLON vérifié notion par notion** : discours direct/indirect/indirect libre (`fam-17`), sens propre et figuré (`fam-37`), champ lexical (`fam-40`), niveaux de langue (`fam-38`), **forme emphatique (`gram-022`)**, formes active/passive (`fam-15`) **NON dupliqués — RÉUTILISÉS**. *L'emphase est citée par les attendus 3e comme technique de l'ironie ; la réutiliser permettra à la Concordance de relier la grammaire et l'analyse littéraire.*
- **AUDIT DE LA CONSCIENCE — compatibilité de format** : **aucun champ retiré**, clés racine identiques, **les 154 anciennes notions intactes À L'OCTET** (0 modifiée, 0 supprimée) · champs ajoutés : `source` sur les notions nouvelles, `actif` sur les domaines et familles nouveaux. **L'asymétrie du champ `actif` est SANS EFFET, prouvé par le code** : l'éditeur teste partout `actif === false`, **jamais `=== true`** — l'absence vaut « actif ». Les domaines de langue s'afficheront normalement.
- **POIDS REMESURÉ, non estimé** : vocabulaire 13 226 → **15 610 c.**, prompt de chapitre 14 346 → **≈16 730 c.** — **sous l'estimation du cadrage** (17 550) et du même ordre que le `PROMPT_CHAPTER` de `worktrack` qui tourne depuis juillet. **Aucun bornage nécessaire** : *une notion absente du prompt ne peut pas être taguée.*
- **NON VALIDÉ PAR LA CONSCIENCE, et dit** : les `libelleEleve` et les `exemple` relèvent du **jugement pédagogique de Paul**, pas d'une vérification documentaire. Paul les a validés.
- **Restauration en cas de `BUG`** : le commit précédent ramène le dépôt à v1.3.1 ; **le hub doit être ramené séparément** — les deux supports se restaurent ensemble ou pas du tout.

## Point de retour — PROMOTION M-MANIFESTE · LES FICHES ARRIVENT AU HUB SANS GESTE CACHÉ, 04/08/2026
| fichier | blob sha AVANT | APRÈS (o) |
|---|---|---|
| `mjpc-core.js` | `ac8cf6a8fc3e02c832b5c978c8f8db5d09bc78c7` | 33062 |
| `index.html` | `b3c776bcb144b40a38734e9df6da95321f0b375c` | 707335 |
| `correction_dictee.html` | `09821dcc2dd186277ba6df006fe89c52991db9ec` | 586505 |
| `worktrack.html` | `40b4cc9c40eb85c1c27b869b8c9dd876fea27da4` | 1057685 |
| `dictee_universelle.html` | `bb2a3a48386fab75b87be5e8e8f4b51635890a59` | 1995074 |
| `pilotage_debat_s3.html` | `b69f16c4d32c663890302145e24ccbb86b4a8c0a` | 488609 |
| `evaluation-qcm.html` | `14e6307ea68832838989565843c8bf41330814e1` | 549568 |
| `analyse_logique.html` | `8ac7805713fbb385089e38fc4b6dc491c7740149` | 583725 |
| `applause_meter.html` | `84f101423d7971c4380920f750fda59df1674339` | 667848 |
| `reecriture.html` | `6c0ac0fb535cf3af5a122b107e6b34e2f3055fda` | 273567 |
| `reecriture_bb4e.html` | `0a1be24b78f4b63e11aa63caa4e83b94d8434fa4` | 142832 |

- **CANON 1.5.0 → 1.6.0** (`mjpcManifesteAJour`) · **`index` 8.15.0 → 8.21.0** · les neuf apps reçoivent la publication conditionnelle.
- **LE DÉFAUT D'ORIGINE** : `publierManifeste` vit dans un `useEffect` d'un composant **qui ne se monte qu'APRÈS le portail prof**. **Ouvrir une app ne publiait rien : il fallait y entrer avec le code prof.** Fiches du hub datées du **17/07 au 31/07** pour un socle 1.6.0 — jusqu'à quatre versions de retard, **sans que rien ne le signale**, et le prompt maître de chapitre lisait ces déclarations périmées.
- **PAUL A REFUSÉ LE CONTOURNEMENT** (ouvrir les neuf apps à la main) : *« je n'ai pas à bricoler. Ce n'est pas parce que faire un chapitre est une priorité qu'il faut bâcler les étapes. »* → **règle gravée : un geste manuel de Paul est un défaut de conception, pas une étape.**
- **LIVRÉ** : ① **publication conditionnelle** — l'app compare et **ne republie que s'il y a écart** (*elle RÉDUIT les écritures : avant, elles réécrivaient à chaque ouverture*) ② **un BOUTON au TABLEAU DE BORD** qui lit les neuf fichiers **à la source, même origine**, extrait `MJPC_APP` et publie — **aucune copie embarquée, donc aucune divergence** ③ **un OVERLAY BLOQUANT** à l'ouverture du panneau prof quand un écart existe ④ **l'écran des fiches** déménagé de l'atelier vers le tableau de bord.
- **LE BUG `atEsc`, TROUVÉ PAR UNE CAPTURE** : l'expression cherchait l'apostrophe **droite** (U+0027), la table déclarait la **courbe** (U+2019), **sans garde-fou** → toute apostrophe droite rendait **`undefined`**. **133 appels concernés.** Corrigé : les deux formes couvertes, `\u2019` écrit **en échappement**, `||c` posé. **Éprouvé sur 11 cas rendus DANS LA PAGE, zéro `undefined`.**
- **⚠ DEUX MESURES FAUSSES PUBLIÉES AVANT LA BONNE** — conscience et exécutant ont chacun lu une apostrophe pour l'autre. **Constat de Paul, sur huit mois** : *« l'apostrophe, les tokens, c'est le symptôme permanent. Quand ça bugue, quand vous dérapez, le symptôme est toujours l'apostrophe ou les tokens. »* → **règle gravée : toute manipulation de chaîne s'éprouve EN CODEPOINTS, jamais à l'œil.**
- **🔴 CE QUE LES CAPTURES ONT RÉVÉLÉ, ET QU'AUCUN AUDIT SUR PIÈCES N'AVAIT VU** : ① **`index.html` était resté au socle 1.5.0 sans `mjpcManifesteAJour`** — l'écran comparait à un socle périmé ② **à 390 px le bouton était HORS ÉCRAN** : sept apps sur neuf, liste coupée — **un overlay bloquant dont le bouton de sortie est inatteignable est un piège** ③ un « Fermer » présent **avant** le clic ④ `reecriture_bb4e` en **identifiant technique** ⑤ *« date illisible »* pour une app **jamais publiée** ⑥ *« peut-être périmée »*, qui affaiblissait une alerte que le socle tranche.
- **TOUS CORRIGÉS ET PROUVÉS PAR CAPTURE** : boutons **ancrés en bas**, la liste défile au-dessus (390 px et 360 px) · **aucun « Fermer » avant clic**, il apparaît après **quel que soit le résultat** · nom lisible partout · *« jamais publiée »* seul · raison réécrite : *« sa fiche date d'une version antérieure du socle : le prompt de chapitre travaille avec cette version-là, pas avec celle qui tourne »*.
- **PAUL NE PROMEUT QUE SUR CAPTURES** — décidé pendant ce morceau : *« là ça fait trop de bugs de vous deux »*. **Trois séries ont été nécessaires, et chacune a trouvé ce que l'audit sur pièces avait manqué.** → **règle gravée : les captures se livrent EN CONVERSATION, d'office.**
- **AUDIT FINAL** : 16/16 · parseurs verts (seul KO le gabarit `@@ENDSCRIPT@@` d'`analyse_logique`, pré-existant) · socle **1.6.0** dans les neuf apps et le site ; `reecriture` et `reecriture_bb4e` restent en **1.3.0** (hors canon §12) · **deux écritures réseau**, attendues.
- **⚠ CE QUI RESTE À FAIRE CÔTÉ PAUL** : **ouvrir le panneau prof et cliquer UNE FOIS sur « Mettre les fiches à jour »**. C'est le mécanisme qu'il a demandé — *le site ne met jamais à jour tout seul* — et non un bricolage. Le geste ne se répète qu'après une promotion touchant le socle.
- **Restauration en cas de `BUG`** : par fichier, le commit précédent ramène à l'état AVANT du tableau.

## Point de retour — PROMOTION M-USAGES · LES DESCRIPTIFS D'APPS DISENT LE VRAI, 04/08/2026
| fichier | APRÈS |
|---|---|
| `index.html` | 713 866 o · 8.24.0 |
| `dictee_universelle.html` | 1 995 155 o · 2.6.0 |
| `reecriture.html` | 274 114 o · 2.4.0 |
| `reecriture_bb4e.html` | 143 238 o · 2.4.0 |
| `worktrack.html` | 1 057 796 o · 2026-08-01d |
*(blob sha AVANT : voir le commit de promotion, un par fichier.)*

- **POURQUOI** : les `usage` posés par M-PROMPT-4 étaient **faux ou incomplets**. Paul les a relus un par un. **Cas fondateur** : `dictee_universelle` déclarait « chaque élève écrit sur son appareil » alors que **l'app dit d'elle-même « il écrit la dictée sur papier au stylo bleu »** et porte une section « Copies papier ». **Le descriptif contredisait le principe cardinal — le papier premier pour ce que l'élève produit.**
- **LA CAUSE, identifiée au mot près** : l'app contient « Complète = il retape tout le texte », phrase qui décrit **LE CORRECTEUR** — le commentaire du code le dit : « le correcteur retape ce qu'il VOIT sur la copie ». **L'exécutant a lu la phrase SANS SON SUJET et a inféré.** Paul : *« tu vas lire les apps précisément, et ne pas inférer un fonctionnement en supputant probablement que c'est tel fonctionnement. »*
- **QUATRE DESCRIPTIFS RÉÉCRITS, chacun attesté par une phrase de l'app** : `dictee_universelle` (dictée sur papier, correction en binômes sur l'appareil) · `reecriture` (**correction prof à l'écran, pièges détectés par l'app, PUIS autocorrection élève et suivi** — la première version était réductrice, Paul l'a relevé) · `reecriture_bb4e` (format brevet blanc) · `worktrack` (**un chapitre entier**, pas « une séquence longue » ; l'élève choisit écran ou cahier par séance).
- **⚠ NON ATTESTÉ, DÉCLARÉ** : pour `reecriture_bb4e`, « le professeur y reporte aussi la note de rédaction » **n'est confirmé par aucune phrase lue dans l'app**. L'exécutant a posé le texte de Paul tel quel **et l'a signalé**.
- **TROIS APPS À VENIR entrent dans la liste** (`etude_texte`, `redaction`, `entrainement`), **posées en dur** puisqu'elles n'ont ni fichier ni fiche. Décision de Paul : *« on met dans le prompt comme si elles existaient »*. **Marquées « (à venir) »** — ajout de l'exécutant, retenu. **Elles n'entrent PAS dans l'écran d'écart**, prouvé.
- **DEUX RETRAITS** : `taxonomie` et `index` quittent la liste des outils — ce ne sont pas des outils pédagogiques, et **le prompt donne déjà les 210 notions**. Leurs fiches restent au hub.
- **LE PARAGRAPHE DU DOUTE**, demandé par Paul : les descriptions disent **QUAND** proposer, pas **COMMENT** ça marche ; les adresses des neuf apps sont données ; les **quatre descriptifs prof intégrés** sont nommés (vérifiés app par app) ; conclusion : *« une précision demandée coûte une phrase, une erreur reprise coûte une séance ».*
- **LE MICRO `mjpcPromptOutils`** : elle lisait `e.usage` alors que `publierManifeste` écrit `{app:{nom,usage,quandPas},…}` — **un niveau trop haut**, donc **les onze entrées affichaient « usage à décrire »**. Corrigé. *Cause : les deux fonctions ont été écrites dans deux morceaux séparés **sans que personne vérifie qu'elles s'emboîtent**.*
- **MICRO DE LA CONSCIENCE, sur demande de Paul** : **le prompt est VISIBLE ET ÉDITABLE sur place**. Bouton d'enregistrement **grisé tant que rien n'a changé** (*un bouton actif sans rien à enregistrer apprend à cliquer sans regarder*) · l'ancien écran devient **« Retravailler le prompt… »** (nom demandé par Paul) et garde le retour au texte d'origine · **si Paul modifie sans enregistrer puis copie, C'EST CE QU'IL VOIT QUI PART** (*copier autre chose serait un mensonge d'interface*) · écriture par `atSitePut`, **le chemin déjà éprouvé**.
- **AUDIT** : diff `index` **8 hunks / 47+ / 3−** · invariants **650 communes, 2 modifiées, 0 supprimée, 3 ajoutées** · parseurs verts ×5 · **8/8** verdicts · **390 px sans débordement** · bouton « Copier le prompt » **éprouvé dans un navigateur réel**.
- **NON PROUVÉ, déclaré** : le presse-papiers avec les usages et la taxonomie RÉELS (banc ne servant pas ces nœuds) · le hub réel.
- **⚠ CE QUI RESTE À FAIRE CÔTÉ PAUL** : **ouvrir le panneau prof et cliquer une fois sur « Mettre les fiches à jour »**. **Sans ce clic, les quatre descriptifs corrigés ne remontent pas.**
- **Restauration en cas de `BUG`** : par fichier, le commit précédent ramène à l'état AVANT.

## Point de retour — PROMOTION M-PROMPT-ARCHIVES · LE PROMPT S'ÉDITE, S'ARCHIVE ET SE COMPARE, 04/08/2026
- **AVANT** : `index.html` md5 `718e6d287678d40805b4108069e8ee0a`, **713 866 o**, blob sha `a6e769afa8ba2d0d04b5de60aa231a4b4dd3a0ed`, **8.24.0**. **APRÈS** : md5 `6f905311565fcb4f3eb6a4c28c7b09c9`, **728 634 o**, **8.27.0**.
- **CE QUE PAUL A DEMANDÉ, ET POURQUOI** : *« je dois pouvoir modifier ET enregistrer. Cependant ça écrase la version précédente. Pas grave, il faudra l'archiver avant la modification. Ainsi je me retrouverai à un moment donné avec une liste d'archives de prompts, et ça me permettra aussi de voir ce que j'améliore à chaque fois — et que je n'ai pas en tête actuellement vu que je n'ai pas encore commencé à créer de chapitres. C'est un peu mon principe du prompt rétro-ingénié, mais appliqué à la composition de prompts elle-même. »* Puis : *« il faudrait que j'aie le différentiel entre chaque prompt. L'app peut faire la comparaison et me sortir juste le différentiel. Comme ça pas besoin de tout relire. Et ça peut lui permettre de me dire si j'ai touché une zone critique. »*
- **LIVRÉ** : ① **le champ éditable dans les TROIS écrans** (`atIARendre`, `chRendre`, `diapoRendreEcran`) ② **il montre le PROMPT COMPLET**, celui qui part (18 007 c. pour la fiche de séance), aucun repère `@@` résiduel ③ **archive avant écrasement**, `/site/atelier/prompts_archives/<produit>/<horodatage>`, **abandon si l'archive échoue** ④ **le différentiel à l'enregistrement**, avec les **zones critiques NOMMÉES** ⑤ **la liste des archives** : relire, restaurer (qui archive à son tour), **comparer deux archives** avec le même différentiel ⑥ **la phrase sur l'outil diaporama** dans la présentation.
- **⚠ CE N'EST JAMAIS UN REFUS** : *« Ce n'est pas un refus : tu peux enregistrer. C'est toi qui décides — l'ancienne version part à l'archive de toute façon. »* Le signalement informe, il ne bloque pas.
- **AUCUN PLAFOND D'ARCHIVES, argumenté** : quelques kilo-octets par archive, et **c'est l'historique qui intéresse Paul** — un plafond effacerait justement ce qu'il veut voir.
- **🔴 DÉFAUT DE LA CONSCIENCE, CORRIGÉ DANS CE MORCEAU** : elle avait posé le champ **dans `atIARendre` seulement**, croyant que c'était l'écran du chapitre. **Il y a TROIS écrans**, et Paul devait cliquer sur « Retour » depuis le chapitre pour trouver la version à jour — **deux versions empilées**, vu sur ses captures. *Leçon : une capture qui montre le bon contenu ne prouve pas qu'on est sur le bon écran — la conscience avait forcé le produit « chapitre » dans l'écran des feuilles.*
- **🔴 DEUX ERREURS SYMÉTRIQUES DE L'EXÉCUTANT, ET C'EST LEUR SYMÉTRIE QUI INSTRUIT** : ① il signale « le champ est vide sur `atIARendre` » → **mesuré, le défaut N'EXISTAIT PAS** : son banc lisait le champ avant que l'écran soit prêt. **Le défaut était dans l'instrument.** ② il signale « la liste rend 0 archive » et propose un écart de chemin → **faux aussi, mais dans l'autre sens** : la conscience a mesuré que `atArchivesLire` rendait bien les deux archives, et a trouvé la vraie cause — **`<div id="at-arch-zone">` était écrit À L'INTÉRIEUR d'`atArchivesRendre`**, la fonction qui commence par `getElementById('at-arch-zone'); if(!z) return;`. **Elle se cherchait elle-même, ne se trouvait pas, et sortait.** Le bloc HTML existait, dans du code qui ne s'exécutait jamais. **Le défaut était dans le produit, et l'instrument ne pouvait pas le voir** puisqu'il appelait la fonction sans passer par l'écran.
- **LEÇON GRAVÉE DANS LE BANC DE L'EXÉCUTANT** : ***un banc qui appelle une fonction sans passer par le chemin réel ne prouve pas que le chemin réel existe.*** Son banc clique désormais le bouton, comme Paul le ferait.
- **AUDIT** : invariants **653 communes, 5 modifiées** (les quatre écrans + `fichesExtraireObjet`, **faux positif connu** : elle fait 143 Ko et englobe textuellement `diapoRendreEcran`), **0 supprimée**, 19 ajoutées · parse VERT · **11/11 verdicts d'écran, par le chemin réel** · **13 écritures, toutes dans `/site/atelier`** · 390 px sans débordement, actions ≥ 44 px · **vérification indépendante par la conscience** : `atArchivesLire` rend deux archives triées, la liste s'affiche avec ses trois gestes.
- **NON TESTÉ, déclaré** : le hub réel · un vrai téléphone · une vraie IA · l'impression · Chrome Windows · **le comportement au-delà de quelques archives** (deux au banc ; la liste défile à `max-height:46vh`, cinquante entrées non éprouvées) → **dette ouverte**.
- **RIEN N'EST ATTENDU DE PAUL** après cette promotion.
- **Restauration en cas de `BUG`** : le commit précédent ramène à la 8.24.0 saine.

## Point de retour — RÉPARATION BUG 8.27.1 · LA ZONE DE COLLAGE AVAIT DISPARU, 04/08/2026
- **AVANT** : `index.html` md5 `6f905311565fcb4f3eb6a4c28c7b09c9`, 728 634 o, **8.27.0**. **APRÈS** : 729 520 o, **8.27.1**, commit `3c3408bd44`.
- **LE DÉFAUT, signalé par Paul** : *« les zones d'injection des JSON ONT DISPARU. BUG. »* Mesuré : **`atIARendre` était passée de 2 842 à 963 octets** — elle avait perdu **l'étape 2 en entier** : la zone de collage `at-ia-coller`, le bouton « Vérifier », la zone de message et l'aperçu. **Plus aucune injection de fiche de séance n'était possible.**
- **LA CAUSE, et elle est de la CONSCIENCE** : en posant le bloc d'édition commun (`atBlocEdition()`) au morceau M-PROMPT-ARCHIVES, **le remplacement de motif a emporté tout le bas de la fonction**. `chRendre` et `diapoRendreEcran` avaient gardé la leur — **leur motif différait**, le remplacement ne les a pas touchées. C'est pourquoi le chapitre fonctionnait encore et que le défaut est passé inaperçu à l'audit.
- **⚠ ET LE PREMIER DIAGNOSTIC DE LA CONSCIENCE ÉTAIT PARTIELLEMENT FAUX** : elle avait annoncé que le diaporama aussi avait perdu sa zone. **Non** — elle s'appelle `dp-coller`, et son test cherchait `diapo-coller`. **Seule `atIARendre` était amputée.** *Un test qui cherche le mauvais identifiant produit un faux positif indiscernable d'un vrai défaut.*
- **RÉPARATION** : l'étape 2 restaurée **à l'identique de la version 8.24.0**, reprise du blob du commit `015a602f29`. **Une seule fonction modifiée, 0 supprimée, 0 ajoutée.** Parse VERT.
- **PREUVE À L'EXÉCUTION** : les trois écrans portent leur zone et leur bouton — `at-ia-coller`/`atIAVerifier`, `ch-coller`/`chVerifier`, `dp-coller`/`diapoVerifier`. Captures livrées.
- **LEÇON, À TRANSMETTRE** : ***un remplacement de motif emporte plus que prévu quand on ne relit pas la fonction entière après.*** Troisième occurrence de ce type le 04/08 pour la conscience n°4. **Le contrôle qui l'aurait attrapé** : comparer la TAILLE des fonctions modifiées avant/après, pas seulement leur md5 — une fonction qui perd les deux tiers de son corps est un signal.
- **Restauration en cas de `BUG`** : le commit précédent ramène à la 8.27.0, qui porte le défaut : **ne pas y revenir**. Revenir plutôt à `015a602f29` (8.24.0) si nécessaire.

## Point de retour — PROMOTION SITE-COURS-2b · L'ADRESSE DES FEUILLES ET LA 3e SOURCE DU BOUTON LIER, 04/08/2026
| fichier | blob sha AVANT | AVANT | APRÈS |
|---|---|---|---|
| `index.html` | `23678568649e36ec7c4768d5ed0b0d04b73462c2` (commit `3c3408bd44`) | 729 520 o · 8.27.1 · md5 `1d7732e09561ba828dc15897ae6e6601` | 749 771 o · **8.28.0** · md5 `9f13a070e024aa41530ec140dd09971d` |

- **LIVRÉ** : ① la **cascade d'adresse** niveau → chapitre → séance dans le bandeau « Cette feuille est pour », alimentée par les données réelles du hub (même normalisation `sanitizeChapitres` que le site) — le rattachement gagne `chapitre`/`chapitreTitre`/`seance`/`seanceTitre`, libellés du hub jamais retapés ② **flux Windows** : les champs d'affichage `chapitre`/`seance` en lecture seule, suivent l'adresse ; les titres se renomment dans l'arborescence, jamais depuis une feuille ③ **l'adresse venue d'une IA se valide** contre le hub (refus nommés, comparaison en codepoints — « XIXe » ≠ « XIXème » joué sur la feuille réelle ; l'adresse acceptée s'écrit avec les libellés du hub) ④ **3e source du bouton LIER** : « Document de l'atelier », liaison par `applyLinkChanges('atelier', ref, null)` inchangée ⑤ **viewer** d'item lié (patron diaporama, rendu `atelierPageHTML` — ce que le prof compose = ce que l'élève ouvre ; exemplaire nominatif sans code) ⑥ **garde « prévenu, pas bloqué »** sur la liaison d'une feuille nominative ⑦ correctif superposition : les boutons flottants du site s'effacent pendant l'atelier (4 lignes CSS sur l'état existant `at-corps-fige`).
- **AUDIT INDÉPENDANT DE LA CONSCIENCE** : inventaire AST refait — 671 → 685 fonctions, **0 supprimée, 661 intactes, 14 ajoutées, 10 modifiées TOUTES EN CROISSANCE** · compte des méthodes d'écriture réseau **identique** base↔livré (le morceau n'ajoute aucune écriture ; `published` jamais écrit) · parseurs verts · captures examinées une à une.
- **BANC** : 36/36 verts au chemin réel, hub intercepté, plus les compléments : page élève = zéro requête vers `site/atelier` hors ouverture d'un item publié ; mode test = écritures dans `M8_TEST_STORE`, prouvé au journal.
- **SYMPTÔME SIGNALÉ PENDANT L'AUDIT** (« la zone d'injection de la feuille a re-disparu ») : **prouvé absent du code** — parcours au clic sur la production 8.27.1 fraîche ET le livré, après F5 : zone présente partout, console vide (captures `sympt_feuille_*`). L'écran amputé était une page restée en mémoire depuis la fenêtre du bug du matin.
- **DETTE CONSIGNÉE (décision de Paul)** : à 390 px hors atelier, les boutons flottants chevauchent le bord haut de la modale LIER — famille superpositions, à régler dans la passe mobile rétroactive.
- **Restauration en cas de `BUG`** : revenir au blob AVANT (`2367856…`, commit `3c3408bd44`, 8.27.1).

## Point de retour — PROMOTION SITE-COURS-2c · DÉPÔT, STATUT, ENVOI AUX ÉLÈVES, 05/08/2026
| fichier | blob sha AVANT | AVANT | APRÈS |
|---|---|---|---|
| `index.html` | `6a9300e5e54888586389b88c2c6df677241aa24c` (commit `fd0b1a2f3001`) | 749 771 o · 8.28.0 · md5 `9f13a070e024aa41530ec140dd09971d` | 767 559 o · **8.29.0** · md5 `3cf2d409bf62d0b4d318a1605b95ed84` |

- **LIVRÉ** : ① proposition de dépôt à l'enregistrement d'une feuille adressée (item créé par l'écrivain unique `itemCreer`, extrait du cœur d'`addItem` — geste ordinaire rejoué à l'identique) + premier envoi dans le même geste ② rappel côté séance « N feuille(s) adressée(s) — [Les déposer] » ③ statuts sur les cartes (6 états) ④ « Supprimer sans garder de copie » à côté du chemin corbeille (qui archive désormais vivant + envoi ensemble) ⑤ ENVOI AUX ÉLÈVES : le viewer lit `/site/atelier/envois/<ref>` (la version envoyée), le vivant reste au prof ; proposition d'envoi à ≥ 3 changements (`atEnvoiEcart`, commentaires COCKPIT + ÉVOLUTION posés) ; message élève daté éditable, défaut conservé (`/site/atelier/config/messageEnvoiDefaut`).
- **AUDIT INDÉPENDANT** : 685 → 698 fonctions, 0 supprimée, 677 intactes, seule décroissance = extraction déclarée d'`addItem` · destinations d'écriture inventoriées : items, envois, métas, message par défaut, corbeille — rien d'autre · `published` seulement posé à `false` · parseurs verts · banc 25/25 au chemin réel (l'exécutant y a attrapé et corrigé un bug de chemins sans slash initial, banc durci).
- **VALIDATIONS DE PAUL en circulation** : seuil (3) et libellé du message par défaut — modifiables d'un mot après usage réel.
- **Restauration en cas de `BUG`** : revenir au blob AVANT (`6a9300e5…`, commit `fd0b1a2f3001`, 8.28.0).

## ⚠ NOTE DE DÉSAMBIGUÏSATION — DEUX SÉRIES « SITE-COURS-2x » DISTINCTES (consignée le 05/08)
Les codes SITE-COURS-2a/2b/2c/2e ont servi une PREMIÈRE fois sous la conscience n°4 (le « SITE-COURS-2c » du 01/08 = LE PROMPT MAÎTRE DE CHAPITRE, site 8.12.0 ; un « SITE-COURS-2e » vit dans le code : la déclaration du chapitre). La conscience n°5 a RÉUTILISÉ par erreur 2b/2c/2d pour ses trois morceaux des 04-05/08 (cascade d'adresse 8.28.0 · dépôt/statut/envoi 8.29.0 · confort d'éditeur 8.30.0). Dans CE registre, les entrées du 04-05/08 désignent les morceaux de la n°5. **Les morceaux suivants passent en série SITE-COURS-3x.**

## Point de retour — PROMOTION SITE-COURS-2d · LE CONFORT D'ÉDITEUR, 05/08/2026
| fichier | blob sha AVANT | AVANT | APRÈS |
|---|---|---|---|
| `index.html` | `a66492f6b1a2eb137b3fdc295f0f3d1b1bad94e6` (commit `618c1427d543`) | 767 559 o · 8.29.0 · md5 `3cf2d409bf62d0b4d318a1605b95ed84` | 775 489 o · **8.30.0** · md5 `cde79195ffc264b15bbc6621a780c5ce` |

- **LIVRÉ** : ① conseil argumenté du filet local — les CONTENUS tranchent (cœur `atEcartDetail` extrait de la mesure 2c, une seule mesure), contenus identiques → silence + filet effacé + trace console, différents → « N modification(s) (…zones…) — je conseille de la reprendre » ; **dette « comparaison par horloge d'appareil » RÉSORBÉE** ② navigation aperçu↔éditeur : sections repliées à l'ouverture (état de session), pulse d'aperçu au patron worktrack (granularité composante), clic-aperçu → section ouverte + halo, mobile = remontée de page ③ les trois ⓘ d'injection disent la substance AVANT le clic.
- **AUDIT INDÉPENDANT** : 698 → 706 fonctions, 0 supprimée, 688 intactes, seule décroissance = extraction déclarée · AUCUNE écriture réseau ajoutée (morceau écran/local) · écouteur postMessage strict (type + source iframe, navigation d'accordéon seulement) · aller-retour IA rejoué intact · banc 25/25 · captures livrées en pièces jointes en conversation (règle de livraison des captures réintégrée à cette occasion : d'office, en pièces jointes, avec chaque verdict).
- **Écart favorable** : les enveloppes `data-c` existaient déjà partout (0 édition d'`atelierDocumentHTML`).
- **Restauration en cas de `BUG`** : revenir au blob AVANT (`a66492f6…`, commit `618c1427d543`, 8.29.0).

## Point de retour — PROMOTION SITE-COURS-3a (série n°5) · L'ATELIER EN TROIS ÉDITEURS ÉTANCHES, 05/08/2026
| fichier | blob sha AVANT | AVANT | APRÈS |
|---|---|---|---|
| `index.html` | `37100f840ea2fcf795eecdfe14c7ed347c644eb1` (commit `2d4b781cfdbc`) | 775 489 o · 8.30.0 · md5 `cde79195ffc264b15bbc6621a780c5ce` | 802 232 o · **8.31.0** · md5 `8533d8f913f79d0ad70775d6a2f530e4` |

- **LIVRÉ** : ① l'atelier s'ouvre sur TROIS PORTES franches (Nouvelle feuille / Nouveau chapitre / Nouveau diaporama à convertir) et trois onglets Mes feuilles · Mes chapitres · Mes diaporamas — les boutons chapitre/diaporama SORTENT de l'écran IA de la feuille (le mélange d'affichages est réglé) ② Mes chapitres : cartes du niveau, compteur « N liaisons restantes »/« Tout est lié. », éditeur EN PLACE par écritures fines (un chemin par champ, `published` jamais), passerelles atelier↔panneau dans les deux sens ③ Mes diaporamas : statut par liaison réelle, Ouvrir (rendu élève), Lier par `itemCreer` (item né non publié) ④ suppressions à deux boutons sur chapitres ET diaporamas (corbeille d'abord, l'échec d'archivage abandonne tout ; `deleteChapter` délègue au geste partagé) ⑤ liaison guidée : pulse des LIER non liés, modale pré-orientée par `kind`, **GARDE D'ATTERRISSAGE** (l'appariement par titre du « Compléter » montré AVANT le clic — extraction `chCalculerEcritures`, une seule mesure), sommaire proposé jamais automatique.
- **AUDIT INDÉPENDANT (renforcé — livraison en 4 « continuer »)** : 706 → 732 fonctions, 0 supprimée, 696 intactes ; les trois décroissances relues sur pièces (extraction / délégation / retrait Q1 — `atIARendre` garde son étape 2) ; aucune écriture réseau ajoutée ; `published:true` nulle part ; 0 sur-échappement ; banc 32/32 en deux manches ; helper `atSeances` réparant la lecture des `seances`-objets (la réalité du chapitre 1) jusque dans l'écrivain préexistant du sommaire.
- **Restauration en cas de `BUG`** : revenir au blob AVANT (`37100f840ea2fcf7…`, commit `2d4b781cfdbc`, 8.30.0).

## Point de retour — PROMOTION SITE-COURS-3a-COMPLÉMENT · CINQ FINITIONS, 05/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 802 232 o · 8.31.0 · md5 `8533d8f913f79d0ad70775d6a2f530e4` (commit `f20c0a1b9de8`) | 808 951 o · **8.32.0** · md5 `ad1f72c4d64f3cca3de31606289726f2` |

- **LIVRÉ** : ① le niveau du diaporama (menu pré-rempli à la conversion, badge « niveau non renseigné » + « Poser le niveau » sur les cartes, filtre par niveau — écriture fine `/site/diaporamas/<id>/niveau`) ② la modale LIER à 390 sans chevauchement des flottants (CSS pur `body:has(#link-modal.visible)`, dette du 04/08 résorbée) ③ les 44 noms courts du conseil du filet (repli libellé long) ④ Dupliquer sur cartes chapitres (copie fin de liste, entièrement dépubliée PAR RETRAIT via `chNettoyerPublished` réparé pour la forme objet des seances) et diaporamas (id neuf, sans liaison) ⑤ le compteur à TROIS états (« Aucun item pour l'instant. » sur chapitre vide — le mensonge d'affichage constaté par Paul disparaît).
- **AUDIT** : 732 → 735 fonctions, 0 supprimée, 724 intactes, aucune décroissance · `published` jamais écrit (ni true ni false : le retrait) · delta réseau nul · banc 17/17 · provenance double des scripts d'environnement signalée par l'exécutant, contrôlée par inventaire indépendant conforme à l'octet.
- **Restauration en cas de `BUG`** : revenir au blob du commit `f20c0a1b9de8` (8.31.0, md5 `8533d8f9…`).

## Point de retour — PROMOTION SITE-COURS-3a-COMPLÉMENT-2 · L'IMAGE, LES SURFACES, LE TACTILE, 05-06/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 808 951 o · 8.32.0 · md5 `ad1f72c4d64f3cca3de31606289726f2` (commit `f4da94d9cd82`) | 815 207 o · **8.33.0** · md5 `deef60b9099c1de4e131226c8c089b6c` |

- **LIVRÉ (le dépôt d'image + six volets de correctif)** : le bloc image du diaporama gagne son geste de dépôt (emplacement cliquable → modale « Coller le lien Google Drive » → extraction d'id par le cœur PARTAGÉ `driveExtraireId`, seule extraction de l'application → écriture fine de la ref) ⑴ « Changer l'image » retiré entièrement (décision de Paul) ⑵ une surface ouverte efface ses boutons d'entrée (`body:has(#tprof-overlay.visible)` — le ✕ Fermer du panneau n'est plus recouvert) ⑶ pastilles rondes 44×44 icône-seule sous 480 px, `aria-label` complets ⑷ pastille 👁 de bascule de vue, visible sur l'IDENTITÉ prof (jamais pour un élève), tenue par les trois poseurs de vue, les 5 tapes restent en secours ⑸ « ⚠ Non lié » et le pulse du LIER RÉSERVÉS À LA VUE PROF — côté élève l'item sans ref est neutre (constat de Paul en usage réel) ⑥ **les survols géométriques passent sous `@media (hover:hover) and (pointer:fine)`** : au tactile le premier tap ne déplace plus la cible (bug vécu « je dois appuyer plusieurs fois », « je clique plus haut dans le vide »).
- **AUDIT** : 735 → 738 fonctions, 0 supprimée, seule décroissance = extraction Drive déclarée · bloc média contrôlé indépendamment : 8 règles filles, AUCUNE règle géométrique restée dehors · 4 sélecteurs `:has` · aucune écriture réseau ajoutée · `published` jamais · banc 15/15 + 8/8, **vue élève rejouée et capturée (règle nouvelle du dispositif)**.
- **Déclarés, préexistants, hors périmètre** : l'animation d'entrée des cartes écrase déjà le survol (le ⑥ vaut pour les autres cibles, dont Publier et les documents) · `cursor:default` inline jamais appliqué (second attribut `style` ignoré).
- **Restauration en cas de `BUG`** : revenir au blob du commit `f4da94d9cd82` (8.32.0, md5 `ad1f72c4…`).

## Point de retour — PROMOTION SITE-MOBILE · LA PASSE TACTILE DU SITE (dette D-M8M-2), 06/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 815 207 o · 8.33.0 · md5 `deef60b9099c1de4e131226c8c089b6c` (commit `bf203b7629e2`) | 818 372 o · **8.34.0** · md5 `ac02bd59ab0a7d4fecadab8fd5e0cc3d` |

- **LIVRÉ** : un bloc CSS de 3 063 o sous `@media (max-width:480px)`, 18 sélecteurs tous préfixés `#page-level` — ① bandeau haut en deux rangs (le compte à rebours n'écrase plus le titre), « ← Accueil » à 44 px ② onglets à 44 px dans une bande scrollable DÉDIÉE (le défilement horizontal vit dans la bande, jamais dans la page) ③ la grille `gr-row` s'empile : icône + titre pleine largeur, puis état, pastilles de classe et actions dessous en `flex-wrap` ④ `.pub-dot`, `.admin-action-btn`, `.ch-publish-btn`, `.item-pub-btn`, `.admin-action-add` à ≥ 44 px (la zone tactile grandit par rembourrage, l'icône garde sa taille).
- **RÉSULTATS MESURÉS** : cibles sous-norme **8 → 0** (vue élève) et **166 → 0** (vue prof) · débordement de page **458/390 → 390/390** · cas de Paul : titre **64 px de large sur 6 lignes → 238 px sur 2 lignes**, aucune pastille coupée, carte `324/324`.
- **AUDIT — PREUVE D'AJOUT UNIQUE** : le livré PRIVÉ de ce seul bloc redevient exactement la base (818 Ko comparés, écart résiduel = 2 sauts de ligne, mesuré) — donc rien d'autre n'a bougé · 0 fonction touchée (livraison purement CSS) · desktop : mesure croisée 39 points, 0 écart (le bloc est structurellement invisible au-dessus de 480 px) · banc 8/8, vue élève rejouée et capturée.
- **SUITE POSSIBLE, non retenue par Paul pour l'instant** : les 7 actions d'item à 44 px s'étalent sur deux rangs ; regroupement derrière un bouton « ⋯ » consigné à D-M8M-2 (voir CHANTIER).
- **Restauration en cas de `BUG`** : revenir au blob du commit `bf203b7629e2` (8.33.0, md5 `deef60b9…`).

## Point de retour — PROMOTION ATELIER-RAYONS · LES TRANSVERSALES ET LES ONGLETS, 06/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 818 372 o · 8.34.0 · md5 `ac02bd59ab0a7d4fecadab8fd5e0cc3d` (commit `f65462b5c671`) | 830 142 o · **8.35.0** · md5 `33dfe78a9a401d1ba251d7a9217c37b9` |

- **LIVRÉ** : ① **Analyse logique branchée** sur le moteur existant (`collectChapterItems`), les trois onglets sans app (Analyse d'image, Étude de texte, Rédaction) gardent leur coquille MAIS portent chacun un **repère cherchable `[C5-AR] À BRANCHER — <APP>`** à l'endroit exact du futur appel, nommant fonction, `kind`, ouvreur et patron (exigence expresse de Paul) ② **les rayons transversaux sont alimentés** : `collectRayons` range les items d'atelier publiés selon le PRODUIT déclaré par la feuille, `renderRayons` remplit les zones existantes par chapitre et **alimente les compteurs figés du HTML** (aucun compteur nouveau) ; **`ATELIER_PRODUITS` passe de 1 à 7 produits** (fiche de séance, support de cours, bilan, fiche grammaire, fiche notion, prépa brevet, fiche analyse logique), chacun avec son lot de cases pré-cochées — **pistons, jamais verrous** ; le 8e (point d'étape) est réservé par un repère ; **menu de requalification du produit** sur les cartes de « Mes feuilles » (une écriture fine) ③ **libellés d'onglets éditables** (dette du point 26) dans la section Architecture, un champ par onglet, écriture fine, repli sur l'origine.
- **AUDIT** : 738 → 752 fonctions, 0 supprimée, 734 intactes, aucune décroissance · `published` jamais écrit · aucune écriture réseau ajoutée · `collectRayons` APPELLE le moteur (pas de second moteur) · 4 repères « À BRANCHER » vérifiés · banc 15/15 sur **les quatre niveaux**, vue élève rejouée et capturée.
- **ÉCART CONNU, ASSUMÉ À LA PROMOTION** : le rayon « Aller plus loin » est alimenté dans **Zone autonomie** (structure existante), alors que Paul a tranché le 06/08 : *« la zone autonomie n'est destinée qu'à accueillir l'app d'entraînement ; analyse logique dans analyse logique »*. **Écart INERTE aujourd'hui** (aucune fiche d'analyse logique n'existe) ; correction inscrite en tête du prochain morceau de rayons, avec les rubriques calées sur les 7 domaines de la taxonomie et l'onglet Méthode.
- **Restauration en cas de `BUG`** : revenir au blob du commit `f65462b5c671` (8.34.0, md5 `ac02bd59…`).

## Point de retour — PROMOTION M16-0a · LE BOUTON QUI DÉTRUISAIT LES CONTRATS, 07/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 830 142 o · 8.35.0 · md5 `33dfe78a9a401d1ba251d7a9217c37b9` (commit `1371239e8cdb`) | 834 674 o · **8.36.0** · md5 `86006b1db34e95ac695ed66545340150` |

- **LIVRÉ** : ① `fichesNormaliserJS` — un normaliseur **conscient des chaînes** : dans une chaîne il recopie (apostrophes typographiques, tirets, guillemets français), hors chaîne il jette les commentaires, met les clés nues entre guillemets et retire les virgules traînantes. Les deux regex globales aveugles disparaissent ② **garde de non-dégradation universelle** dans `fichesMajUne` : on lit la fiche publiée, on fusionne champ par champ, **une valeur nulle ou vide n'écrase JAMAIS une valeur existante** — durcie au banc (un contrat aux deux listes vides EST vide, sinon un bloc illisible l'écrasait) ③ restauration des contrats des 11 fiches par le bouton corrigé ④ `mjpcManifesteAJour` reçoit `purge` (4e argument optionnel, appelants intacts) et `fichesEtat` cesse d'annoncer « à jour » une fiche amputée — c'est ce message qui avait fait cliquer Paul.
- **PÉRIMÈTRE ÉTENDU en cours de route** : les 9 fiches n'avaient NI `manifeste` NI `purge` (le mandat ne relevait que `purge`) — les deux sont réparés d'un même geste.
- **AUDIT** : 752 → 755 fonctions, 0 supprimée, seule décroissance = l'extraction déclarée · aucune écriture réseau ajoutée · `published` jamais écrit · repli du `catch` conservé comme filet ultime · banc 16/16 · **ÉPREUVE INDÉPENDANTE DE LA CONSCIENCE** : le normaliseur livré, extrait du fichier et exécuté sur le `reecriture.html` RÉEL de production, rend les trois blocs complets (contrat : 1 à préserver, 5 à purger) et l'apostrophe française traverse intacte — là où la production rend `null` sur les trois.
- **HUITIÈME OCCURRENCE de la famille « caractères français »** (les sept précédentes sont au DISPOSITIF) : à compter dans la série.
- **Restauration en cas de `BUG`** : revenir au blob du commit `1371239e8cdb` (8.35.0, md5 `33dfe78a…`).

## Point de retour — PROMOTION ORDRE · LA NUMÉROTATION UNIQUE, 07/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 834 674 o · 8.36.0 · md5 `86006b1db34e95ac695ed66545340150` (commit `e5b828dbfd38`) | 841 907 o · **8.37.0** · md5 `1469b7c6b52a44b0168738c87c05c200` |

- **LIVRÉ** : un socle de cinq fonctions (`ordDe`, `ordPaires`, `ordSuivant`, `ordResserrer`, `ordNormaliserNiveau`) qui remplace les calculs dispersés. ① créations par `max(ordre)+1` (plus jamais `max(clé)+1`) ② **`atSeances` trie sur `ordre`** en rendant la clé RÉELLE — l'atelier et l'arborescence ne peuvent plus afficher deux ordres pour les mêmes séances (16 appelants relus) ③ suppressions qui resserrent ④ **normalisation silencieuse au chargement d'un niveau, CÔTÉ PROF SEULEMENT, sans bouton** (décision de Paul : « c'est un bouton de patch et ça commence à en faire beaucoup »), idempotente, écritures fines ⑤ caches : `AT.liste` rafraîchi (le menu de produit ne revient plus à « Fiche de séance ») et `chapitresData` rechargé après injection (**le chapitre créé apparaît immédiatement**) — inventaire des 56 écrivains au rapport ⑥ confirmation « Chapitre créé : N séances, N items — non publié » + « Voir le chapitre » ⑦ **un seul bouton « Créer ce chapitre »** quand rien n'existe sous ce titre, les trois voies revenant dès qu'un chapitre existe ⑧ produit **« Fiche méthode »** (9 cases, rayon Langue).
- **BUG HORS MANDAT RÉPARÉ** : `chAfficherInventaire` parcourait `/site/<niveau>/chapitres` comme un TABLEAU alors que Firebase le livre en OBJET dès qu'il a des trous — l'écran d'inventaire de l'injection restait vide et muet chez Paul. Même famille que le trou d'index 0 du 05/08.
- **AUDIT** : 755 → 760 fonctions, 0 supprimée · `published` jamais touché par la renumérotation · garde `is_prof` vérifiée (l'écran élève n'écrit rien) · aucune écriture réseau ajoutée · banc 17/17. **Écart de rigueur relevé par la conscience** : le rapport annonce 10 fonctions modifiées, l'inventaire en compte 11 — `chCalculerEcritures` décroît de 8 octets, non déclarée ; diff ligne à ligne : une seule ligne, `out.position` passant au socle `ordSuivant`. Correction juste, déclaration incomplète.
- **Restauration en cas de `BUG`** : revenir au blob du commit `e5b828dbfd38` (8.36.0, md5 `86006b1d…`).

## Point de retour — PROMOTION IDENTITÉS · TOUT OBJET PORTE UNE IDENTITÉ STABLE, 08/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 841 907 o · 8.37.0 · md5 `1469b7c6b52a44b0168738c87c05c200` (commit `d45ba82134cb`) | 849 451 o · **8.38.0** · md5 `b5bb13e1259442c0e679ddc12ff9ac06` |

- **LIVRÉ** : ① `uidNeuf` (préfixe + horodatage base 36 + aléa) pose une identité opaque sur chaque **chapitre, séance, item** à la création ; une DUPLICATION reçoit des identités **neuves à tous les étages** (`uidRenouveler`) ② migration silencieuse de l'existant appelée **depuis `ordNormaliserNiveau`** (un seul mécanisme, promu la veille), écritures fines, idempotente, `published` intact, **côté prof seulement** ③ les références gagnent l'`uid` **À CÔTÉ** du rang — jamais à la place : `rattachement`, `depot`, adresse affichée, statut de feuille, listes d'adressage ; trois références inventoriées n'avaient rien à réparer (envois indexés par `ref`, garde d'atterrissage sur clés du moment, passerelles en paramètre immédiat) ④ garde de suppression : les feuilles qui pointent vers une séance ou un chapitre sont **annoncées** (prévenu, pas bloqué) ⑤ l'adresse affichée se calcule depuis l'identité et dit « la séance a été supprimée » au lieu d'afficher un rang qui désigne autre chose.
- **LE DURCISSEMENT QUI FAIT LA JUSTESSE DU MORCEAU** (ajouté par l'exécutant, imposé par son banc) : **une identité ENREGISTRÉE mais introuvable ne retombe PAS sur le rang** — ce serait désigner la nouvelle occupante de la place, c'est-à-dire le mensonge même que le morceau répare. Le repli par rang ne vaut que pour les objets anciens, sans `uid`.
- **AUDIT** : 760 → 769 fonctions, 0 supprimée, 9 ajoutées, **13 modifiées — inventaire de la conscience CONFORME AU RAPPORT À L'OCTET** (la leçon de la veille a porté) · aucune décroissance · `published` jamais touché · aucune écriture réseau ajoutée · garde `is_prof` vérifiée par la chaîne d'appel · banc 15/15, **preuve du morceau : une feuille adressée par identité SUIT sa séance quand une réinjection change les rangs**, tandis qu'une feuille ancienne continue par repli.
- **Restauration en cas de `BUG`** : revenir au blob du commit `d45ba82134cb` (8.37.0, md5 `1469b7c6…`).

## Point de retour — PROMOTION ÉDITEUR DE CHAPITRE ① , 08/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 849 451 o · 8.38.0 · md5 `b5bb13e1259442c0e679ddc12ff9ac06` (commit `4b5f48572f65`) | 869 694 o · **8.39.0** · md5 `6ccec065bad3661a8103954ae68c6829` |

- **LIVRÉ** : ① **l'éditeur de feuille appliqué au chapitre entier** — barre des feuilles du chapitre rangées par séance, **panneau de cases à gauche et aperçu à droite**, et **les cases suivent le PRODUIT de chaque feuille** (prouvé sur deux feuilles : fiche de séance → « Objectif / Pour la prochaine fois » ; fiche notion → « Niveau / Notion visée ») ② le **fil complet** du chapitre : feuilles et diaporamas éditables, documents Drive et activités d'apps visibles en « lecture seule », statut d'ouverture sur chaque item ③ **tous les gestes** : supprimer (par `deleteSeance`/`deleteItem`, donc corbeille et garde d'IDENTITÉS comprises), ajouter, ordonner (`_swapOrdre` réutilisé), lier, publier (renvoi au contrôle du panneau — `published` jamais écrit ici), créer une feuille en place, dupliquer vers un autre chapitre ④ **liaison automatique par les titres** : normalisation en codepoints (apostrophes droite ET courbe, tirets, guillemets, accents, ponctuation), préfixe de produit ignoré, **l'app propose et Paul confirme avant toute écriture**, cas douteux montrés mais jamais liés ⑤ trois bugs : **le titre ne voyage plus dans les `onclick`** (seul l'identifiant passe, le titre se lit dans les données — le bouton Ouvrir fonctionne enfin sur « Français — Attendus de fin d'année de 3e »), confirmations de création pour la feuille et le diaporama, `option` des `select` plus jamais blanc sur blanc.
- **CORRECTIF EXIGÉ ET OBTENU** : la première livraison n'apportait PAS le panneau de cases par produit (le cœur de la demande) et **trois captures sur six étaient masquées par l'alerte des fiches d'apps** alors que le rapport affirmait les avoir reprises. Paul : *« il faut ce qui était prévu, donc je ne promeus pas en l'état. »* Correctif livré, captures probantes.
- **BUG TROUVÉ PAR PAUL, corrigé au correctif** : `edCreerFeuilleIci` faisait `AT.liste.push(...)` sur un OBJET indexé par id → `TypeError` après l'écriture, donc ni confirmation ni item. L'audit avait vérifié l'EXPLICATION de l'exécutant au lieu de lire la fonction neuve (règle gravée au DISPOSITIF le jour même).
- **AUDIT** : 769 → 790 fonctions, 0 supprimée, 21 ajoutées, 5 modifiées · seule décroissance = `atRendreDiapos` (le titre retiré de l'`onclick`, c'est le correctif) · `published` jamais écrit · aucune écriture réseau ajoutée · plus aucun titre dans un `onclick`.
- **À TESTER EN PREMIER** : la création de feuille en place (le rappel n'est pas prouvable au banc).
- **Restauration en cas de `BUG`** : revenir au blob du commit `4b5f48572f65` (8.38.0, md5 `b5bb13e1…`).

## Point de retour — PROMOTION ÉDITEUR DE CHAPITRE ② · LA VISIONNEUSE EST L'IMPRESSION, 09/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 869 694 o · 8.39.0 · md5 `6ccec065bad3661a8103954ae68c6829` (commit `19d1c2003a5a`) | 893 248 o · **8.40.0** · md5 `fe991006366426e914e1a7bd92c73225` |

- **LIVRÉ, sur DEUX MAQUETTES faisant foi** (`maquette-editeur-chapitre-5.html`, `maquette-papier-decoupe.html`) : ① **un écran, une identité** — la barre de cartes et le bouton « Éditer » caché disparaissent ; l'éditeur de chapitre est son propre écran ② **trois colonnes** : sommaire (teinte par séance, **attendu non lié en grisé italique**, « N documents sur M attendus »), panneau (champs de séance et d'item, tous les gestes conservés), **atelier papier** ③ **trois synchronisations** : feuille courante par le centre de la zone de lecture avec **halo doré permanent**, **clic → le point d'édition exact** (curseur dans le champ), clic sur un champ → la zone s'allume ; **sélection PERSISTANTE des deux côtés** ; `scrollIntoView` banni (il fait défiler tous les ancêtres : c'était le « saut bizarre ») ④ **le papier** : pages A4 réelles avec folio, **compteur de feuilles vivant**, **trois positions d'impression avec leur coût affiché** (retenues en `localStorage`, le papier gardant le dernier mot), **outil de découpe** (ligne grise de partage, dorée si ajoutée, retirable — « ces deux-là restent ensemble »), **pointillés et ciseau seuls à l'impression**, **RÉFÉRENCE « Ch. N · S. N » sur chaque morceau** ⑤ trois correctifs : `AT.liste` (objet indexé, `.length`/`.forEach` supprimés partout), **« Publier… » publie sur place** par le chemin existant, gestes du matin conservés.
- **AUDIT** : 790 → 816 fonctions, **0 supprimée, 26 ajoutées, 3 modifiées — inventaire CONFORME au rapport** · `published` jamais écrit · aucune écriture réseau ajoutée · banc 24/24 avec **capteur d'exceptions JavaScript en verdict** (règle du 08/08). **Contradiction instruite par la conscience** : un `scrollIntoView` de plus qu'en production — vérification faite, c'est une occurrence **dans un commentaire** expliquant pourquoi il est banni.
- **DÉCLARÉS** : la hauteur des documents est ESTIMÉE (le compteur est un ordre de grandeur, pas une mesure au pixel) · fenêtre étrécie à 260 px pour prouver le défilement · trois régressions rattrapées par le banc en cours de travail (séance vide invisible, trous nommés perdus, suivi resté sur l'ancienne colonne).
- **SUITE IMMÉDIATE — les cinq compléments validés par Paul** : insérer une séance ENTRE deux (le « + Feuille ici » livré ne comble qu'une séance vide EXISTANTE) · déplacer un document d'une séance à l'autre (menu, `uid` conservé) · **écran IA ouvert depuis un trou avec contexte pré-rempli** · héritage des notions séance → feuille · **annuler la dernière modification**.
- **Restauration en cas de `BUG`** : revenir au blob du commit `19d1c2003a5a` (8.39.0, md5 `6ccec065…`).

## Point de retour — PROMOTION correction_dictee · LES COUCHES ET L'APERÇU, 09/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `correction_dictee.html` | 586 505 o · md5 `acf79d92f48c69e7babdf8a8f3b3cefe` | 589 922 o · md5 `f62be8d5f89c5a5a9d3729ada5b7aaa9` (commit `9444e1f79df2`) |

- **LE BUG, trouvé par Paul en usage réel** (copie de l'élève ALOYEAU Elyse, vue depuis un compte élève en navigation privée) : les corrections s'affichaient DANS le flux du texte — « il se tortilla en tremblant **Hors** hors », « du caddie **Caddie** caddie ».
- **L'HYPOTHÈSE DE LA CONSCIENCE ÉTAIT FAUSSE, et l'exécutant l'a INFIRMÉE preuve à l'appui** : le CSS des couches est **strictement identique** du 12 juin à aujourd'hui, unification du 18 juillet comprise — la copie n'a jamais changé de contenant, elle a toujours emporté son CSS. *(À retenir : une hypothèse plausible et datée n'est pas une cause ; c'est le diff de l'historique qui tranche.)*
- **LA VRAIE CAUSE, mesurée** : en mode par défaut (« Souligné »), une règle activait `vert-after` — **la correction dans la ligne** — tandis que `layer-top` (le « au-dessus ») n'était activé que dans les autres modes. Et **les mots en trop** (`.mot.extra-w`, sans la classe `faux`) n'étaient gouvernés par AUCUN sélecteur : leur badge et leurs points s'affichaient toujours en clair, quels que soient les réglages.
- **RÉPARÉ** : mot correct AU-DESSUS (`layer-top` absolu, dans tous les modes non-verts) · mot de l'élève BARRÉ dessous (le mode devient « Barré ») · type et points EN DESSOUS (`layer-after` absolu) · règles généralisées à `.mot` (les extras sont couverts) · `vert-after` n'est plus ni générée ni activée · filet sur un mode inconnu (qui rendait la copie invisible). **Les trois contextes d'un coup** — le générateur `buildCopieHtml` produit un document autonome que consomment l'onglet Copies, la modale élève et l'export.
- **L'APERÇU À DROITE** (demande de Paul) : deux colonnes, la copie collante à l'écran pendant que la gauche défile, **un seul point de rendu** (`renderApercu`), diff minimal sur un même élève (cocher = un changement de classe, zéro reconstruction), **position de lecture jamais perdue** (mesuré : 8 points → 0 → 8, `scrollTop` intact). **HONNÊTETÉ DE L'EXÉCUTANT : l'ancienne version n'a jamais existé** — l'historique montre un onglet toujours vertical ; il le dit et construit sur le patron des éditeurs du site, comme Paul le décrivait.
- **AUDIT** : couches en position absolue vérifiées, couche fautive retirée, point de rendu unique, **aucune écriture réseau ajoutée** · banc : une faute de chaque type + un mot en trop, cinq modes, trois contextes, copie sans faute, copie longue.
- **Restauration en cas de `BUG`** : revenir au blob md5 `acf79d92f48c69e7babdf8a8f3b3cefe` (586 505 o).

## Point de retour — PROMOTION LOT ⑦ (a+b) · LE DÉPÔT ET L'ENVOI, 10/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 954 985 o · 8.46.0 · md5 `042ebfa1416b25d1936f25ab7f115810` (commit `11f6df6f5c8e`) | 961 711 o · **8.48.0** · md5 `8c84942a43bd6fb6f8f95f16ea2e8317` |

- **⑦a — LE DÉPÔT PASSE AU NOUVEAU SCRIPT.** L'ancien Apps Script portait **deux systèmes superposés dont un mort** : `upload` et `associate` **injectaient du HTML dans le dépôt GitHub** — l'architecture d'AVANT Firebase — avec un jeton resté `COLLE_TON_TOKEN_GITHUB_ICI` : **elles échouaient depuis toujours**. Script refait par la conscience, réduit à deux actions (`deposer`, `supprimer`), sans feuille de calcul : le suivi de présence du site l'a remplacée (nœud `presence`, vivant). **Le chemin Drive devient LISIBLE** — `["4e","Poésie et peinture","Séance 2 — Lire un tableau"]` au lieu de `3e/ch10/s1` — composé par `_cheminDriveLisible`, **et le site ne retient QUE l'`id`** : renommer un chapitre ou déplacer un dossier à la main ne casse rien. **10 fonctions mortes retirées**, inatteignabilité prouvée, **aucun appel orphelin** (vérifié). Le fichier MAIGRIT de 5 Ko en gagnant des fonctions. Zone de dépôt enfin visible, le fil montre le document sans rechargement, **une image se dépose directement dans la feuille**.
- **⑦b — LE CAS FANTÔME, mesuré et nommé** : `edPrendreFeuille` et `edLierConfirme` créent l'item **SEUL** — ni `depot`, ni `rattachement`, ni envoi. La feuille est dans le chapitre mais **n'existe nulle part pour l'élève**. C'était l'état des **8 feuilles de Paul** (envois/ vide), et la cause de tout ce qu'il constatait : « Ce document n'est plus disponible » à l'ouverture · « Envoyer aux élèves » qui refusait (`atDeposerFeuille` testait le LIEN, pas l'envoi) · « Sans adresse » sur des feuilles bien en place · et **la mise en abyme du site** dans le cadre d'une fiche transversale.
- **LES QUATRE ÉTATS, dits aux DEUX endroits, une seule source** (`LINK_ATELIER_DOCS[ref].envoi`) : « ouverte et envoyée » · **« ⚠ ouverte mais JAMAIS ENVOYÉE »** · « envoyée, pas encore ouverte » · « ni envoyée ni ouverte » — **chacun avec son ⓘ** disant ce que l'état change pour l'élève et où il se règle (demande de Paul : *« sinon dans deux mois je risque de ne plus savoir ce que recouvre chaque fonction »*). **Garde de publication** : publier une feuille jamais envoyée déclenche « …c'est leur montrer un document qui ne s'ouvre sur rien. Envoyer d'abord ? » [Envoyer puis publier / Publier quand même / Annuler]. **Envoi en masse** : « ✉ Envoyer les N feuilles jamais envoyées » — **geste GÉNÉRAL, pas un patch** (vérifié sur demande de Paul : la liste est recalculée à chaque rendu depuis le chapitre courant, rien en dur, et le bouton disparaît de lui-même quand N=0). **Le viewer dit le vrai à chacun** : au professeur « Jamais envoyée aux élèves » + [Envoyer maintenant] ; à l'élève « Ce document n'est pas encore distribué » — le professeur n'est jamais mis en cause.
- **AUDIT** : 860 → 857 fonctions au cumul (10 retirées, 7 ajoutées), **aucun appel orphelin**, **plus une seule action morte envoyée** · `published` **jamais écrit par ce lot** · **6 écritures réseau de MOINS** (le code mort) · vue élève **identique à l'octet** (22 264 o) · dual parser vert.
- **DÉCLARÉ, et à corriger à la source** : une carte dont le niveau n'est pas encore chargé dit « Sans adresse » le temps du chargement. L'exécutant propose au registre — **et la conscience retient** — que `edPrendreFeuille` et `edLierConfirme` **écrivent le dépôt et l'adresse AU MOMENT DU LIEN** : le cas fantôme cesserait d'exister à la source, et cette limite avec lui. **Mandat à venir.**
- **Restauration en cas de `BUG`** : revenir au blob du commit `11f6df6f5c8e` (8.46.0, md5 `042ebfa1…`).

## Point de retour — PROMOTION LOT ⑥ · LE CLIC DROIT, LE TROISIÈME TRAJET, LE DÉPÔT DRIVE, 09/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 941 574 o · 8.45.0 · md5 `35e0c5b4894dfc0aeb8ce9f8cc7bbe44` (commit `309cf21c52ac`) | 954 985 o · **8.46.0** · md5 `042ebfa1416b25d1936f25ab7f115810` |

- **① LE TROISIÈME TRAJET COMPLÉTÉ** : `ed2Aller` posait le halo et défilait le papier, **sans aucune sélection** — le panneau restait sur l'ancienne ligne. Réparé par le même chemin que les deux autres trajets (`ed2Selectionner` + `ed2Cle`), avec la clé du bloc d'item : elle existe pour TOUT objet du sommaire et son premier champ est le titre. **Les trois trajets sont désormais complets** : papier→panneau (LOT ④), panneau→papier (correctif ⑦), sommaire→les deux (ici).
- **② LE MENU CONTEXTUEL — le premier du site**, construit pour être réutilisé (Paul a étendu le principe à tout le site et aux apps : chantier, commits `70fda4558b4b` et `7270561e2c28`). **Trois étages séparés** : le moteur (`ctxOuvrir`/`ctxFermer`, position clampée, fermeture par Échap / clic ailleurs / défilement), la table (`ctxEntreesItem`/`ctxEntreesSeance`, chaque entrée portant son `dispo()`), le branchement (délégation `contextmenu` + **appui long tactile** 550 ms).
  **LA RÈGLE DU MIROIR, TENUE ET VÉRIFIÉE** — les neuf fonctions d'origine sont appelées telles quelles : `edEditerFeuille` · `openDiaporamaById` · `ed2Aller` · `editTitle` · `edDupliquerVers` · `sceDupliquer` · `edFeuilleDepots` · `edSupprimerItem` · `edSupprimerSeance`. **« Renommer » existait déjà** (le crayon de l'arborescence) : reflété, pas réécrit — complété d'une ligne pour que l'éditeur suive.
  **LA LIMITE TENUE** : table limitée aux objets de composition · branchement au seul sommaire de l'éditeur (écran professeur) · **les attendus (trous) ne portent aucun objet → aucun menu** · rien côté élève.
  **`sceDupliquer` CRÉÉ** (le fondamental « Dupliquer » généralisé aux séances) : patron d'`edInsererSeanceAvant`, **uids neufs**, items recréés par `itemCreer` l'écrivain unique, **`published:false` sur tous les items — rien ne change côté élève** ; la séance copie porte `published:true` comme toute séance née d'`addSeance`.
- **UNE TROUVAILLE MAJEURE, hors mandat** : `deleteSeance` et `deleteItem` **promettaient la corbeille dans leur commentaire et ne la faisaient pas** — DELETE direct après confirmation. Mis au patron d'`atSupprimerChapitre` : archive `{_meta,data}` vers la corbeille d'abord, **échec d'archivage = abandon nommé, rien n'est supprimé**. **Le menu ET les × des écrans d'origine en héritent ensemble** (même fonction).
- **③ LE DÉPÔT DRIVE DANS LA MODALE « LIER »** — un branchement, pas une invention : la row du champ reçoit `dragover`/`drop` et emprunte **`uploadFileForChapterItem`**, le trajet même de l'arborescence, avec le contexte que la modale porte déjà. Survol signalé, envoi annoncé, résultat nommé (« ✅ Document lié : <nom> »), **le fil montre le document sans rechargement**. Le champ garde son usage (coller un lien).
- **AUDIT** : 853 → 860 fonctions, **0 supprimée**, 7 ajoutées, 8 modifiées · **aucune écriture réseau ajoutée** · vue élève **identique à l'octet** (22 264 o) · dual parser vert.
- **DEUX POINTS DÉCLARÉS, À ARBITRER PAR PAUL** : `sceDupliquer` pose `published:true` sur la séance copiée (héritage `addSeance`, items à `false`) · **le dépôt Drive écrit `published:true` sur l'item lié** — comportement hérité du trajet de l'arborescence, conservé à l'identique ; le code portait déjà la mention « opportunité à arbitrer » (M8-IDENTITÉ).
- **Restauration en cas de `BUG`** : revenir au blob du commit `309cf21c52ac` (8.45.0, md5 `35e0c5b4…`).

## Point de retour — PROMOTION LOT ⑤, 09/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 940 936 o · 8.44.2 · md5 `427b8905eb02c4776523f604dc6b4e82` (commit `1738a494f6a3`) | 941 574 o · **8.45.0** · md5 `35e0c5b4894dfc0aeb8ce9f8cc7bbe44` |

- **① LA PRÉMISSE DU MANDAT ÉTAIT PÉRIMÉE, et l'exécutant l'a démontré** : la conscience avait écrit que `edDupliquerVers` ne pouvait pas aboutir (`getElementById` lu après le retrait de la modale). **Or `atModaleChoix` fait `if(fn)fn();` PUIS le retrait** depuis le LOT ④ — la conscience avait oublié la réparation qu'elle venait elle-même de promouvoir. **Le geste aboutissait déjà.** *(Vérifié indépendamment.)* Le geste est néanmoins aligné sur le patron commun `ED_SEL` — un seul canal pour lire un menu de modale — et **les 25 appels d'`atModaleChoix` sont balayés** : 3 déjà au bon patron, celui-ci les rejoint, 21 ne lisent rien de la modale.
- **② LES TROIS POSITIONS D'IMPRESSION — TRANCHÉ PAR LA MESURE, huit maillons vérifiés** : clic reçu · mode mémorisé (`ED2_PAG` + `localStorage`) · **exactement un rendu par clic** · coûts recalculés · **pages A4 qui passent de 5 à 7 à 11** · réglage retenu après rechargement complet · le papier garde le dernier mot · clic sur le bouton déjà actif inoffensif. **Aucun maillon ne manque.** → **C'est un cache de navigateur chez Paul.** Test qui tranche en une seconde : **les boutons doivent porter un nombre de feuilles** (« Au plus serré 5 f. ») ; sans nombre, c'est une copie antérieure au LOT ③ → Ctrl+F5.
- **AUDIT** : 853 → 853 fonctions, **0 supprimée, une seule modifiée** (`edDupliquerVers`) · `published` jamais écrit · aucune écriture réseau ajoutée · vue élève **identique à l'octet** (22 264 o) · décor de banc à taille réelle · dual parser vert.
- **Dette cosmétique réglée au titre de la règle du jour** : `APP_VERSION_DATE` datait la pastille de quatre jours en arrière.
- **Restauration en cas de `BUG`** : revenir au blob du commit `1738a494f6a3` (8.44.2, md5 `427b8905…`).

## Point de retour — PROMOTION LOT ④ · L'ÉDITEUR RÉPARÉ, 09/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 929 628 o · 8.43.0 · md5 `48371deab3b875c45c3ac71c0a59adc0` (commit `97d84d775bc8`) | 940 936 o · **8.44.2** · md5 `427b8905eb02c4776523f604dc6b4e82` |

- **LE CONTEXTE** : Paul utilisait l'éditeur sur son chapitre réel (29 attendus, 8 faits) et l'écran était inutilisable. **Tous les défauts ci-dessous avaient passé des audits** parce que les bancs travaillaient sur des décors à deux feuilles — d'où l'exigence désormais gravée : **décor à taille réelle, sinon rien ne se voit.**
- **① LE POINTAGE OUVRAIT LA MAUVAISE LIGNE** — deux symptômes, **une seule cause mesurée** : `atEditerChapitreRendre` appelle `ed2PanneauFeuille` **dans la boucle** (le panneau contient les lignes de TOUTES les feuilles), `ed2PanneauFeuille` posait `data-champ="c-<id>"` (même clé pour chaque feuille et chaque occurrence), et `ed2Selectionner` faisait un `querySelector` **global** : elle prenait le premier de la page. Paul cliquait « Objectif » en séance 5 → l'objectif vide de la séance 1 ; « Allitération » (3ᵉ définition) → « Sonnet ». **Réparé par une clé unique `c-<item>-<composante>-<rang>`, calculée par UNE seule fonction** appelée des deux côtés.
- **② LA BARRE DE CARTES SUPPRIMÉE POUR DE BON** : `edBarreFil` avait été **déplacée, pas retirée** — absente de l'éditeur de chapitre, elle réapparaissait sur l'écran de feuille. Plus aucun appel.
- **③ LE FIL RÉTABLI** : `ed2Papier` empilait **tous les trous en tête** (21 chez Paul) et reléguait ses 8 feuilles en bas. Un seul fil désormais, séance après séance, **chaque trou à sa place**, avec ses quatre gestes.
- **④ « ÉCRIRE AVEC UNE IA » NE SORT PLUS DE L'ÉDITEUR.**
- **⑤ LE TRAJET MILIEU → DROITE** : `ed2ClicChamp` amenait **le document entier**, jamais la zone, et rien ne s'allumait. **Découverte imprévue de l'exécutant** : au clic souris, la propagation écrasait aussitôt la clé fine par celle de l'item — **la sélection fine ne survivait à aucun clic réel**, elle ne marchait qu'en appel direct (l'audit de la conscience ne l'avait pas vu). `ed2ZoneDe` + `stopPropagation` sur les lignes fines.
- **⑥ LA DÉSYNCHRONISATION AU RETOUR AU CHAPITRE — question de Paul, réponse OUI, deux fois** : une feuille modifiée depuis l'éditeur de feuille → le retour montrait **l'ancien contenu** ; une feuille créée puis déposée → l'item entrait dans le fil **sans son contenu**. Cause : `atEnregistrerMaintenant` et `atDeposerFeuille` mettaient `AT.liste` à jour mais **pas `LINK_ATELIER_DOCS` ni `AT_DOCS`**, or le fil dessine depuis le premier. **Réparé à l'ÉCRITURE** (le point le plus proche de la vérité), contre-preuve fournie sur la base.
- **⑦ LA DETTE DU HALO, SOLDÉE — nouvelle règle de Paul appliquée** : *« dorénavant plus de promotion sans régler les dettes, même jugées cosmétiques ou mineures. »* `ed2ClicChamp` passait `ED2.courant` au lieu de l'item de la clé : cliquer la ligne d'une autre feuille sélectionnait la ligne mais laissait le halo sur l'ancienne. Une **lectrice unique `ed2CleLire`** lit les deux motifs, `ed2ZoneDe` est refactorée dessus. **Écart assumé et déclaré** : la consigne disait « clé d'item → garder l'ancien », mais la dette portait justement sur ce cas — l'exécutant a suivi l'objet, pas la lettre. **Il a eu raison.**
- **DEUX DETTES DE PLUS, réglées sans qu'on les demande** : `_siteGet` **distingue enfin panne et nœud vide** (les deux messages qui avouaient l'ambiguïté — « impossible de lire OU l'atelier est vide » — deviennent deux messages nets) · **les jumeaux de titre** sont annoncés par un bandeau qui dit lequel est visé.
- **ET UNE TROISIÈME, TROUVÉE AU BANC** : `chInventaire` parcourait `existant.seances` **comme un tableau** alors que le hub le livre en OBJET dès qu'il y a un trou — **l'écran d'inventaire tombait entièrement en exception** sur un chapitre à séance supprimée, ce qui est le cas de Paul. Même famille que `[C5-ORD]`, qui n'avait corrigé que les chapitres.
- **AUDIT** : 847 → 853 fonctions, **0 supprimée** · `published` jamais écrit · aucune écriture réseau ajoutée · **vue élève identique à l'octet** (22 264 o) · rendu d'impression intact · balayage de **33 gestes sur les trois écrans** (22 chapitre, 8 feuille, 3 diaporama), **aucun bouton muet, aucune exception**.
- **RESTE À FAIRE, motivé et non caché** : cocher/décocher depuis le panneau et « ↩ Annuler » sur les champs de feuille (décisions de conception, chantiers à part) · hauteur mesurée à l'écran et non à l'imprimante (limite assumée) · glisser-déposer (différé au chantier UI).
- **Restauration en cas de `BUG`** : revenir au blob du commit `97d84d775bc8` (8.43.0, md5 `48371dea…`).

## Point de retour — PROMOTION correction_dictee ② · LE TROU NUMÉROTÉ, 09/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `correction_dictee.html` | 589 922 o · md5 `f62be8d5f89c5a5a9d3729ada5b7aaa9` (commit `9444e1f79df2`) | 592 783 o · md5 `a52eb5fc481302688391312f0a3ec98e` |

- **LE DÉFAUT, trouvé par Paul** : la copie affichait « il se tortilla en tremblant ~~Hors~~ *hors* du sac » — le mot CORRECT barré et réaffiché, la phrase incompréhensible, et au détail « Essai retenu : *Hors* ».
- **LA CAUSE, mesurée** : `fautif` (ce que l'élève a écrit) est **facultatif** — Paul a codé un **mode de correction rapide**, légitime et voulu, où il note seulement quel mot est faux. Quand il manque, l'app piochait **le dernier essai de l'autocorrection**, qui est presque toujours le mot juste (l'autocorrection s'arrête quand l'élève trouve). *(Deux hypothèses de la conscience avaient été fausses avant : le CSS des couches, puis le découpage des mots — c'est Paul qui a désigné la vraie piste, connaissant son propre mode de correction.)*
- **LIVRÉ** : ① **un TROU NUMÉROTÉ** là où `fautif` est absent — le mot correct **n'apparaît jamais dans le corps du texte**, dans aucun mode ; badge de type et points conservés ② `data-trou="N"`, numérotation stable dans l'ordre du texte — **point d'accroche laissé VIDE pour M16** ③ « Essai retenu » **supprimé** (on ne prétend plus savoir ce qui a été écrit) ; les erreurs à trou portent leur numéro ; collision de numérotation traitée (puce neutre pour les items sans trou dans une copie qui en a) ④ espace avant parenthèse rétabli (« fourrure (…) »).
- **`alignerErreurs` RETIRÉE avant promotion** (−1 612 o, 0 occurrence) : l'exécutant l'avait ajoutée pour compenser des `idx` décalés, mais **Paul a décidé de corriger les DONNÉES** (« ce sont des données martyres »). Elle retrouvait le mot **par contenu en avançant** — or le texte du brevet 4e contient quatre « caddie » : rien ne garantissait la bonne occurrence. **Une compensation permanente pour un problème supprimé à la source n'a pas lieu d'être.**
- **LES DONNÉES CORRIGÉES ET INJECTÉES LE MÊME JOUR** : un exécutant a établi que le décalage n'était **pas constant** mais par paliers — trois découpages successifs de l'apostrophe d'élision (`s'approchèrent` d'un bloc → `s` · `'` · `approchèrent` → `s'` · `approchèrent`). Traduction **par plages de caractères**, jamais par recherche de mot (les quatre « caddie » ne pouvaient pas être confondus). **1 073 positions écrites au hub par la conscience, position par position, vérifiées par relecture** : 5e Utopie 547/547 (intacte, non touchée) · brevet 3e 262/262 · 4e Pythagore 353/353 · 4e Banksy 357/358 · Grandes découvertes 163/169. **Les 7 restantes sont signalées, pas devinées** : la correction visait un mot depuis coupé ou fusionné. Les JSON d'export restent le filet de sécurité.
- **AUDIT** : parseur vert · trous présents · « Essai retenu » n'apparaît plus que dans un commentaire expliquant son retrait · aucune écriture réseau modifiée.
- **SUITE** : le morceau **apostrophe et guillemets cliquables** (Paul veut marquer une élision manquée comme une faute singulière — sa taxonomie a déjà la famille « Apostrophes et élisions », distincte de la ponctuation). **Il changera le découpage, donc les positions : la migration doit être DANS LE MÊME LOT.** Sur les 7 positions restantes, il en réglera **une** (le `qu` de Mathis) ; les six autres seront à trancher.
- **Restauration en cas de `BUG`** : revenir au blob md5 `f62be8d5f89c5a5a9d3729ada5b7aaa9` (589 922 o).

## Point de retour — PROMOTION LOT ③ · LE CONTENU DES FEUILLES DANS L'ATELIER PAPIER, 09/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 917 693 o · 8.42.0 · md5 `8fa33ef53c953179df48a668212e8255` (commit `782074f345fa`) | 929 628 o · **8.43.0** · md5 `48371deab3b875c45c3ac71c0a59adc0` |

- **LA PIÈCE QUI MANQUAIT DEPUIS L'ÉDITEUR ②, trouvée par Paul** : l'atelier papier n'affichait que des CARTES (référence, titre, produit). **Sans contenu, rien à cliquer** — et son geste de travail, dans ses mots : *« je clique un élément, ça me met le champ d'édition en doré, et j'avance ainsi très vite »*, ne pouvait pas exister.
- **LIVRÉ** : chaque feuille affiche **le document que l'élève lira** — en-tête adressé, objectif, notions, consignes, zones lignées, mention à conserver, pied daté. Le rendu **réutilise `atelierDocumentHTML`**, le corps commun de l'aperçu et de l'impression, servi inline (le rendu d'impression `atelierPageHTML` reste INTACT, vérifié au caractère près). Charte scopée à l'écran (`ed2CharteScopee`, `body`→`.ed2-fcadre`), posée une fois dans `<head>`.
- **LE POINTAGE FIN** : **98 composantes distinctes portent leur repère** (sur 114 cases cochées ; l'écart de 16 = les réglages de rendu, sans zone propre) — objectif, notions, compétences, définition, méthode, exemple traité, attention/piège, contre-exemple, consigne, zone lignée, domaine du socle, citation, mention à conserver… Le chemin est **structurel** : `ed2ClicPapier` compose `c-<id>` → `ed2Selectionner` cherche `[data-champ="c-<id>"]` → le panneau la pose **depuis la MÊME table `ATELIER_COMPOSANTES` que le rendu**. Cliquer « Notions visées » ouvre nécessairement sa ligne.
- **LA FRAPPE** : `ed2MajZone` re-rend **le seul cadre** concerné, sauvegarde débouncée (1 200 ms) par l'écrivain du nœud, caches synchronisés, repagination mesurée. Prouvé au banc : **0 appel à `atEditerChapitreRendre` pendant la frappe et après la sauvegarde**, focus conservé, UNE écriture.
- **LE COMPTEUR DEVIENT VRAI** : hauteurs relevées par `offsetHeight` après chaque rendu (705, 395, 1 981 px mesurés), les trois positions affichent des coûts réels (4 / 4 / 6 feuilles). **Contrat conservé : le papier ne coupe jamais à l'intérieur d'un document.**
- **AUDIT** : 834 → 847 fonctions, **0 supprimée**, 13 ajoutées, 3 modifiées — conforme au rapport · `published` jamais écrit · aucune écriture réseau ajoutée · règle du LOT ① tenue (`ed2Poser` ne redessine pas) · **`atelierPageHTML` et `atelierDocumentHTML` inchangés** : réutilisés, jamais modifiés.
- **ERREUR D'AUDIT DE LA CONSCIENCE, consignée au DISPOSITIF (commit `680dc230e48a`)** : elle a cherché `data-c="<nom>"` en clair, en a trouvé quatre, et a rendu un verdict « non promu, le travail n'est pas fait » — **faux** : le repère est posé sur une VARIABLE (`data-c="'+id+'"`), invisible à une recherche littérale. **Un tour perdu pour Paul.** Règle tirée : *mesurer le mécanisme, jamais sa trace littérale — suivre le chemin, pas chercher le texte.* Deuxième erreur du même ordre dans la journée.
- **DÉCLARÉS** : la hauteur mesurée est celle de la maquette écran, pas d'un rendu d'imprimante · **les cases se cochent toujours dans l'éditeur de feuille** : ici on édite les valeurs, on ne compose pas la feuille · captures non jointes au verdict final par la conscience (manquement à la règle du dispositif, relevé par Paul).
- **Restauration en cas de `BUG`** : revenir au blob du commit `782074f345fa` (8.42.0, md5 `8fa33ef5…`).

## Point de retour — PROMOTION LOT ② · LES GESTES DE L'ÉDITEUR, 09/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 897 421 o · 8.41.0 · md5 `5918eb6eafc6f6ee19b4fe5eed8ad9b7` (commit `ab42a33010b4`) | 917 693 o · **8.42.0** · md5 `8fa33ef53c953179df48a668212e8255` |

- **LES SEPT GESTES QUE PAUL ATTENDAIT** : ⑥ **« + insérer une séance ici »** entre deux séances (sommaire et papier) — la neuve prend un rang intercalaire en mémoire et c'est `ordResserrer` qui écrit TOUS les ordres vrais ⑦ **« Déplacer vers… »** — l'item part tel quel, **même `uid`, même `ref`**, PUT cible + DELETE source en lot (patron de `_swapOrdre`), source resserrée ensuite ; `edDeplacerVersSeanceFaire` séparée pour le futur glisser-déposer ⑧ **« ✨ Écrire avec une IA » depuis un trou** — la feuille est créée ADRESSÉE, héritée, LIÉE à l'item attendu par l'écrivain de « Lier par les titres », puis l'écran IA existant s'ouvre avec l'adresse dans le prompt ; **la pièce d'adresse est assemblée et JAMAIS persistée** (retirée à la porte d'enregistrement) ⑨ **héritage** des notions et compétences de la séance, pré-remplies, **seulement si rien n'y est déjà** ⑩ **« ↩ Annuler »** — un cran, posé après verdict accepté, qui NOMME ce qu'il rétablit, lui-même annulable, vidé par tout autre geste ⑪ **destination demandée** à la création d'une feuille sans feuille ouverte, avec l'option « sans adresse » toujours offerte ⑫ **« Prendre une feuille existante… »** avec le repère « déjà : Ch. N · S. R », attache sans copier.
- **AUDIT** : 817 → 834 fonctions, **0 supprimée**, aucune décroissance · **la règle du LOT ① tient** (`ed2Poser` ne redessine toujours rien) · `uid` conservé au déplacement, vérifié. **Deux points instruits par la conscience** : le `published:true` de l'insertion est **identique à celui d'`addSeance` en production** (paramètre d'une séance, aucune publication déclenchée) ; les deux écritures réseau ajoutées sont le PUT et le DELETE du déplacement, inhérents au geste. Écart mineur : 13 fonctions modifiées mesurées contre 14 annoncées (recopie du tableau, les tailles correspondent).
- **DÉFAUT DE PRODUCTION SIGNALÉ, hors périmètre** : `atModaleChoix` retire la modale du DOM avant d'appeler le rappel du bouton — **`edDupliquerVers` lit son menu de la même façon morte : « Dupliquer vers… » ne peut pas aboutir.** Mesuré au banc, non corrigé (hors cadrage).
- **LA PIÈCE MANQUANTE, découverte par PAUL sur les captures** : **l'atelier papier n'affiche pas le CONTENU des feuilles** — `ed2Papier` n'appelle aucune fonction de rendu (`atelierPageHTML`, aperçu de l'éditeur) : il produit des cartes (référence, titre, produit) et rien d'autre. **Sans contenu, il n'y a rien à cliquer : le geste central de Paul — cliquer une zone, voir le champ s'allumer à gauche, écrire, passer à la suivante — ne peut pas exister.** Le clic vers le point d'édition est pourtant codé et réparé (LOT ①). *La conscience l'avait laissé passer depuis l'ÉDITEUR ② : ses captures d'audit montraient les mêmes cartes, attribuées à un décor pauvre.* → **objet du LOT ③, immédiatement.**
- **Restauration en cas de `BUG`** : revenir au blob du commit `ab42a33010b4` (8.41.0, md5 `5918eb6e…`).

## Point de retour — PROMOTION LOT ① · LES BUGS DE L'ÉDITEUR, 09/08/2026
| fichier | AVANT | APRÈS |
|---|---|---|
| `index.html` | 893 248 o · 8.40.0 · md5 `fe991006366426e914e1a7bd92c73225` (commit `c7b9df2ab3ff`) | 897 421 o · **8.41.0** · md5 `5918eb6eafc6f6ee19b4fe5eed8ad9b7` |

- **RÉPARATION SEULE, aucune fonctionnalité nouvelle.** ① **LA BOUCLE DE RENDU, prouvée par trace horodatée** : clic au sommaire → `ed2Poser` → `atEditerChapitreRendre` (pile reconstruite, `scrollTop=0`) → 175 ms plus tard `ed2Suivre` mesure une AUTRE feuille au centre et la pose — la feuille de Paul était écrasée. **Règle posée — SÉLECTION ≠ DONNÉES** : `ed2Poser` ne redessine plus rien (classes en place, panneau seul) ; seul un changement de données redessine ; un seul rendu par geste, la position de défilement reprise, garde de gel de 400 ms pour qu'un défilement POSÉ par le code ne réveille pas le suivi ② **le cache `LINK_ATELIER_DOCS` est chargé à l'entrée de l'écran** (`atSiteGetDocs`, le chemin existant) — il valait `null` depuis l'éditeur, ce qui rendait « Lier par les titres » muet ET faussait tout le papier (**toutes les feuilles comptées 76 px**) ; « impossible de lire » ≠ « aucune correspondance » ③ « Lier par les titres » annonce sa lecture et répond toujours quelque chose ④ **boutons d'injection de feuille conditionnés**, « Remplacer « <titre> » » nomme sa cible (l'ancien bouton anonyme était **mort au clic** — contre-preuve mesurée sur la base) ⑤ la détection d'un chapitre existant passe en **codepoints normalisés** (elle ne comparait que la casse : ni accents ni apostrophes courbes) ⑥ **balayage de 64 boutons dans deux états** : 62 verts, 0 exception ; les flèches de bordure, muettes, sont désormais désactivées visiblement ⑦a **les trois positions d'impression n'étaient pas mortes** : le circuit marchait, mais les hauteurs fausses (②) et le retour en haut de page à chaque clic les rendaient invisibles — coûts désormais distincts et justes.
- **AUDIT** : 816 → 817 fonctions, **0 supprimée**, 1 ajoutée, 10 modifiées — conforme au rapport · `published` jamais écrit · aucune écriture réseau ajoutée · `ed2Poser` et `ed2ClicDocument` ne redessinent plus · vérification indépendante d'un `scrollIntoView` en plus : **c'était une occurrence dans un commentaire** expliquant pourquoi il est banni.
- **DEUX PREUVES CREUSES DÉBUSQUÉES** — leçon majeure du morceau : ⓐ les captures d'injection de la première livraison étaient **fausses dans leur méthode** (zone d'aperçu fabriquée par le banc, posée sur le portail élève — le « LIEN INVALIDE » que **Paul a repéré**) ; reprises par gestes réels ⓑ l'exécutant a trouvé de lui-même que sa preuve « l'écran élève ne change pas » **comparait deux chaînes VIDES** (chapitre non publié : rien ne se rendait des deux côtés) — refaite avec chapitre publié : 3 591 octets identiques. **Une comparaison « identique » sur deux vides ne prouve rien.**
- **DÉCLARÉS** : hauteur des documents estimée · décor de banc inventé, jamais les données réelles de Paul · pied « Niveau : 3ème » sur les captures élève (artefact de banc, des deux côtés) · **note pour un lot futur : avec deux chapitres de même titre, « Remplacer » vise le DERNIER jumeau.**
- **Restauration en cas de `BUG`** : revenir au blob du commit `c7b9df2ab3ff` (8.40.0, md5 `fe991006…`).

## 2026-08-12 — point de retour avant promotion LOT ⑧ (8.53.1)
- Production quittée : **8.48.0** — 961 711 o, md5 `8c84942a43bd6fb6f8f95f16ea2e8317`, blob `77403cd6598dc72013b2703754b4586bf95734c5` (promotion ⑦ `ec6f950d70f3`).
- Restauration si « BUG » : PUT de ce blob sur index.html.
- Promu : **8.53.1** — 985 386 o, md5 `efde88a2414cea12a1cd2e09f2451984` (LOT ⑧ : abyme, rayons parlants, ressources externes, textes de Paul ; sas LOT8/).

## 2026-08-14 — point de retour avant promotion LOT ⑨ (8.55.1)
- Production quittée : **8.53.1** — 985 386 o, md5 `efde88a2414cea12a1cd2e09f2451984`, blob `6f43b83012178758844ce16140333ce85dacda67`.
- Restauration si « BUG » : PUT de ce blob sur index.html.
- Promu : **8.55.1** — 1 003 600 o, md5 `3a34823d3c8b087186b6c747541d7bb7` (LOT ⑨ : loi des trois colonnes, titre de séance vivant et paginé, page de garde éditable, menu du chapitre, code mort retiré, panneau de contrôle « À classer », intercalaire d'impression, textes de Paul ; sas LOT9/).

## 2026-08-18 — point de retour avant promotion DICTEE5 (correction_dictee.html)
- Production quittée : **DICTEE4** — 596 956 o, md5 `05f33fde6379fd15052e2b99f17005d1`, blob `dec9cca1648f45006ec77d3fdfcc92cae3ad281b`.
- Restauration si « BUG » : PUT de ce blob sur correction_dictee.html.
- Promu : **DICTEE5** — 596 070 o, md5 `be0dbf9e742a605707a13e5e934ea15a` (unification TYPE_STYLE : P magenta au lieu du rouge de G, M/I désinversés, badge A, E au popup, colonne E au bilan ; TYPE_COST et computeNote intouchés, 145 copies recalculées sans divergence ; sas DICTEE5/).

## 2026-08-18 — point de retour avant promotion LOT ⑪ (8.56.2)
- Production quittée : **8.55.1** — 1 003 600 o, md5 `3a34823d3c8b087186b6c747541d7bb7`, blob `2a5551ba2b630a25b5629ee8b33504e6c65b9284`.
- Restauration si « BUG » : PUT de ce blob sur index.html.
- Promu : **8.56.2** — 1001473 o, md5 `660956e0dc121c9d8e0a84c9ad98e690` (LOT ⑪ : cul-de-sac de l'envoi corrigé, écrivain unique atEnvoyerVersion, zone « À classer » retirée, menu de type ré-émetteur, vocabulaire ligne→document ; micro-retouche 8.56.2 des textes d'échec faite par la conscience sur ordre de Paul — 14 lignes, chaînes seules, dual parser vert).

### POINT DE RETOUR — `index.html` AVANT promotion micro 8.67.1 (25/08/2026, conscience n°10)
- commit `3a4dfbf` (blob `4cc5073ceae4`) · 1 490 154 o · md5 `9968969807aae52052ca0e6254d3daf9` · v8.67.0
- **Motif** : micro 8.67.1 — le T-5 nomme les notions (taxonomie chargée au lancement, `atTaxoLibelle` par `chIdsTaxo`). Promu : commit `0a954dfbc7`, 1 490 438 o, md5 `d93207f7d49fbd673955a9567a010bfe`.

### POINT DE RETOUR — `index.html` AVANT promotion LOT D 8.68.0 (25/08/2026)
- commit `0a954dfbc7` · 1 490 438 o · md5 `d93207f7d49fbd673955a9567a010bfe` · v8.67.1
- **Motif** : LOT D — la copie jouée naît identifiée (`_drIdentifierEcrans` dans `atDrJouer`), le tableau distant suit la position du pilote scindé. Promu : commit `5c21283e24`, 1 491 450 o, md5 `868477343d4375d7be4d820ab8eb2630`.

### POINT DE RETOUR — `index.html` AVANT promotion LOT E 8.69.0 (25/08/2026)
- commit `5c21283e24` (blob `2471de62ae`) · 1 491 450 o · md5 `868477343d4375d7be4d820ab8eb2630` · v8.68.0
- **Motif** : LOT E — le zoom traverse jusqu'au mur (voie iii, boîte au ratio du pilote, télécommande téléphone, dernier geste gagne, filet Win+K, aucun bloc ne déborde : `suiteEt`, `_drRecollerEtapes`). Promu : commit `a019db378f`, 1 513 609 o, md5 `3b945b55daee272a1809a638ed170531`.
- **Restauration en cas de `BUG`** : `contents/index.html?ref=5c21283e24e90edb4fbe50613b32fa42df14ce5d` → PUT du contenu récupéré, puis vérification bit à bit contre le md5 ci-dessus.

### POINT DE RETOUR — `index.html` AVANT promotion LOT F 8.70.0 (25/08/2026, conscience n°10)
- commit `a019db378f` (blob `63f62e5d52`) · 1 513 609 o · md5 `3b945b55daee272a1809a638ed170531` · v8.69.0
- **Motif** : LOT F — dévoilement du groupe entier dans la scène, position déclarée, mur qui suit la position, − / + au téléphone. Promu : commit `7bca058af0`, 1 522 285 o, md5 `2cbd75cd4d0a6262a71adf1d9106c975`. Dette résiduelle connue (découpe au cran 5 en montant cran par cran), promue sur décision de Paul ; LOT G (moteur) après la première semaine de classe.
- **Restauration en cas de `BUG`** : `contents/index.html?ref=a019db378f930cb4f7a3595fc9b6116393194d1c` → PUT, puis bit à bit contre le md5 ci-dessus.

### POINT DE RETOUR — `index.html` AVANT promotion micro 8.70.1 (26/08/2026, conscience n°10)
- commit `7bca058af0` · 1 522 285 o · md5 `2cbd75cd4d0a6262a71adf1d9106c975` · v8.70.0
- **Motif** : micro 8.70.1 — le chapitre créé en double apparaît sans recharger. Promu : commit `75c8b77f439e5cc5989f19bd7205261fdfde5449`, 1 522 853 o, md5 `6c7560afa9e431f23f89aa6fe167bb6b`.
- **Restauration en cas de `BUG`** : `contents/index.html?ref=7bca058af00279a6088181a080647c2a06edc45a` → PUT, puis bit à bit contre le md5 ci-dessus.

### POINT DE RETOUR — `index.html` AVANT promotion 8.74.0-⓪ (01/10/2026, conscience n°12)
- commit `13ac6c351fa2fe4849a1cf3ece3e106e24fd8803` (blob) · 1 774 212 o · md5 `a841534fce9661bad089af862900b9a9` · v8.73.0-⑭
- **Motif** : ELEVE-1 livraison ⓪ — le mode test étanche (`mjpcFetchOk` routé), `/eleves` à la purge, l'année scolaire calculée dans `ensureEleveUuid`. Promu : commit `0444c8197acf`, blob `401c53d5f357`, 1 775 768 o, md5 `c54b1c332b71…` (vérifié bit à bit).
- **Restauration en cas de `BUG`** : `git/blobs/13ac6c351fa2fe4849a1cf3ece3e106e24fd8803` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. Attention : le contrat de purge publié au hub (`/manifestes/index/purge/purger`) garderait `"eleves"` jusqu'à la prochaine connexion prof sur la version restaurée, qui le republie.

### POINT DE RETOUR — `index.html` AVANT promotion 8.74.0-① (01/10/2026, conscience n°12)
- blob `401c53d5f357` (commit `0444c8197acf`) · 1 775 768 o · md5 `c54b1c332b7191ffe0e1383b4195cedf` · v8.74.0-⓪
- **Motif** : ELEVE-1 livraison ① — l'import du fichier de classe (l'aperçu, rien n'est écrit) ; `_m8Superposer` dans `loadClasses` / `loadCodes` (mode test). Promu : 1 796 109 o, md5 `c9af8e31c6d93d3651095b9600d665e3` (bit à bit vérifié).
- **Restauration en cas de `BUG`** : `git/blobs/401c53d5f357…` (le blob complet est dans le commit `0444c8197acf`) → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus.

### POINT DE RETOUR — `index.html` AVANT promotion 8.74.0-② (01/10/2026, conscience n°12)
- blob `75f3b7de9473` (commit `6024b2c4c966`) · 1 796 109 o · md5 `c9af8e31c6d93d3651095b9600d665e3` · v8.74.0-①
- **Motif** : ELEVE-1 livraison ② — l'import écrit (liste, profil chiffré, aménagement, nbDispositifs, reprise, restes). Promu : commit `7c58bef49aba`, 1 813 946 o, md5 `80d454863a1b1ae4a741222b7cfdf1eb` (bit à bit).
- **Restauration en cas de `BUG`** : le blob du commit `6024b2c4c966` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. Attention : les profils, aménagements et `nbDispositifs` déjà écrits restent au hub (inoffensifs pour la version restaurée, qui les ignore).

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 7.7.0 (01/10/2026, conscience n°12)
- blob `40e6d4313f9d` · 549 568 o · md5 `e6820219815db7aba89a4ff97411cce7` · v7.6.0
- **Motif** : le QCM lit le sexe dans `amenagements` et n'écrit plus `qcm/eleveSexes`. Promu : commit `f6def710ae96`, 550 410 o, md5 `9d6df9f4f349172f210e23d9c8da6f55` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `40e6d4313f9d…` → PUT sur `contents/evaluation-qcm.html`, puis bit à bit contre le md5 ci-dessus (la 7.6.0 relirait `qcm/eleveSexes`, dont les restes des classes supprimées sont partis en corbeille au premier import).

### POINT DE RETOUR — `index.html` AVANT promotion 8.74.0-③ (01/10/2026, conscience n°12)
- blob `308f8d356bb8` (commit `7c58bef49aba`) · 1 813 946 o · md5 `80d454863a1b1ae4a741222b7cfdf1eb` · v8.74.0-②
- **Motif** : ELEVE-1 livraison ③ — la fiche élève (quinze cases PAP chiffrées) et le rappel des équipes éducatives. Promu : 1 838 175 o, md5 `ac792b28f40d3a0510e725fc4a6b6985` (bit à bit).
- **Restauration en cas de `BUG`** : le blob du commit `7c58bef49aba` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus (les fiches déjà écrites restent au hub, chiffrées ; la ② les ignore).

### POINT DE RETOUR — `index.html` AVANT promotion 8.81.1-⑭-micro (03/11/2026, conscience n°16) — **UN MICRO, SANS BANC COMPLET**
- blob `25383d503ecb` (commit `88957c5`) · 3 008 841 o · md5 `fb2ba5bb6771a6a22d8a9c8c0433f544` · v8.81.0-⑭
- **Motif** : le zoom de la télécommande (Paul, 07:19), le QR qui ne tient pas (07:37), ㉟ la frappe ; Paul, 08:49 : « il faut que ça soit bon pour 9h45 dernier délai » ; « promeus » à 09:45. Le détail : `docs/MJPC6-MICROS.md` n°3.
- **Restauration en cas de `BUG`** : le blob `25383d503ecb` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : A+ / A− qui bougent le curseur du pilote, le QR qui tient, la frappe sans retard. Les codes de télécommande au hub restent, lus par la 8.81.0 comme avant (sa règle des 15 minutes).

### POINT DE RETOUR — `index.html` AVANT promotion 8.81.0-⑭ (03/11/2026, conscience n°16)
- blob `9a96d9508a05` (commit `72e1934`) · 2 959 837 o · md5 `8b2310e708683a979e1fde390844eb29` · v8.80.0-⑬
- **Motif** : ㊱ l'appel n'importe quand, sur n'importe quel appareil (la case de l'heure s'ouvre sur l'appel ; une seule liste d'absents par heure, écrite par élève et par appareil, le dernier geste à l'heure du hub ; la télécommande « Appel », sa diapo avec les grisés, A− / A+ ; l'appel après coup dans la Relecture ; l'heure annulée rend son appel ; `absentA` : un absent vaut depuis le début de l'heure) ; ㊲ ㊳ la fin d'heure en diapos non faites (« Reporter les n diapos non faites au début de la prochaine heure de cette classe ») et la séance reportée qui continue dans l'emploi du temps (« heure n · suite »). Paul, 14:14, 16:59, 23:05, 23:11 (« il faut tout prouver »), 23:27 (« 5H30 dernier délai ») ; « Promeus » à 06:44 (le banc pas vert d'une traite, C16 298-304).
- **Restauration en cas de `BUG`** : le blob `9a96d9508a05` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : l'appel avant l'heure et partout, la fin d'heure en diapos, la suite de la séance dans l'emploi du temps. Les absents écrits par élève et par appareil (`H/absentsPar`) et l'appel d'avant l'heure (`/site/edt/appel/…`) restent au hub ; la 8.80.0 ne les lit pas (elle lit `H/absents`, plus écrit) : revenir ferait disparaître de la Relecture les absents notés par la 8.81.0 — lu dans le code, pas joué. Les décisions « reporter » par diapo se relisent en 8.80.0 comme avant (sans le glissé).

### POINT DE RETOUR — `index.html` AVANT promotion 8.80.0-⑬ (02/11/2026, conscience n°16)
- blob `16a89127fc7a` (commit `4f9984a`) · 2 872 521 o · md5 `126b2a6a0183b025c108d80ef5722d99` · v8.79.0-⑫
- **Motif** : ㉞, première partie — une heure lancée (la vraie heure, l'essai en mode test) est déclarée sur tout appareil et repilotable de partout (le bandeau « Heure en cours avec les … — Reprendre », « Essai en cours (mode test) — … — Reprendre » ; l'état vivant de la session au hub, suivi par les autres pilotes et le tableau distant ; clore n'importe où clôt partout, le tableau distant revient à l'horloge) ; « qui a la main » (Paul, 16:19) ; la télécommande par le QR (14:59) ; la répétition déclarée et repilotable ; la reprise après une ancienne version ; ㊴ (le parcours de Paul de 14:59) ; 256 (le journal « appel » sans élève). Paul, 12:21 et 12:40 (« jamais une session lancée […] ne joue sans être déclarée partout ailleurs et repilotable partout ailleurs ») ; 15:09 : « tout, tout fini à 16h15. 16h15 c'est mon promeus. » ; « Promeus » à 21:43. Sas `deroule/session-partout` `49826c1f0` (exécutant de ㉞, sur `cf7bb57`). Commit prod `72e1934`, blob `9a96d9508a05`, md5 `8b2310e708683a979e1fde390844eb29` (2 959 837 o), servi bit à bit à 21:45:32. **Données** : nouvelles écritures au hub — l'heure : `…/deroule_joue/<classe>/vif` (l'état vivant, réécrit à chaque geste) et, à la clôture, une scène « close » ; l'état de l'heure porte `vifTs` ; l'essai : `/site/tableau_test/vif`, `/site/tableau_test/telecommande/<nonce>` ; la répétition : `/site/repetition/vif` ; la télécommande : `/site/telecommande/<nonce>`.
- **Restauration en cas de `BUG`** : le blob `16a89127fc7a` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : le bandeau sur tout appareil, la reprise de l'essai et de l'heure d'un appareil à l'autre en direct, la clôture partout, le tableau distant à l'horloge après la clôture. Les `vif` écrits entre-temps restent au hub, la 8.79.0 ne les lit pas (lu dans le code : aucun lecteur de `vif` en 8.79.0) ; une scène « close » relue par la 8.79.0 : **je ne sais pas** (pas jouée). L'aller-retour 8.80.0 → ancienne version → 8.80.0 est prouvé par la sonde du retour sûr (61 / 0).

### POINT DE RETOUR — `index.html` AVANT promotion 8.79.0-⑫ (02/11/2026, conscience n°16)
- blob `e497ef8d5a45` (commit `b0bdd73`) · 2 838 983 o · md5 `50bb9e7534d820cac9387a8eab99790b` · v8.78.2-⑪-micro
- **Motif** : les six correctifs vus en classe le 02/11 (㉘ la correction en direct refusée par le hub, HTTP 400 ; ㉙ les mots de la barre du bloc dans une question ; ㉛ la problématique dite deux fois ; ㉜ → montre chaque page d'un tableau en pages ; ㉝ « À régler » ; ⑭ une rangée plus haute qu'une page) et les dernières dettes du cinquième exécutant (⑫ à ⑲) ; remplace les micros n°1 et n°2. Paul, 10:59 : « Fais les correctifs » ; 13:33 : le choix B (les correctifs d'abord ; le retard du tableau et la frappe « pas de vraies dettes bloquantes, mais il faudra quand même les traiter ») ; « promeus. » à 14:29. Commit prod `4f9984a`, blob `16a89127fc7a`, md5 `126b2a6a0183b025c108d80ef5722d99` (2 872 521 o), servi bit à bit à 14:30:41.
- **Restauration en cas de `BUG`** : le blob `e497ef8d5a45` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : les six correctifs (la correction en direct de nouveau refusée par le vrai hub, le tableau distant figé) et les dettes ⑫ à ⑲ ; les heures écrites entre-temps restent lisibles (les clés échappées se relisent telles quelles par la 8.78.2 ? **je ne sais pas** : pas mesuré — une scène écrite par la 8.79.0 avec des clés échappées, relue par la 8.78.2, n'a pas été jouée).

### POINT DE RETOUR — `index.html` AVANT promotion 8.78.2-⑪-micro (02/11/2026, conscience n°16) — **UN MICRO, SANS BANC**
- blob `f6ad6e3c7c30` (commit `a9f6208`) · 2 837 158 o · md5 `37479546381c1a97ff7e05f72a1d2a6c` · v8.78.1-⑪-micro
- **Motif** : Paul, 08:25 : « La problématique doit toujours suivre la diapo de présentation de chapitre. De plus, notre question est en dur dans la diapo (ou en tout cas non modifiable). Il doit s'appeler notre problématique. fais ça en micro maintenant. » — micro de la conscience, sans banc, sur « Promeus » (08:32). Candidate : sas `micro/molette` `da11a4c`, l'assemblé md5 `4f08e6a16442b19ac60110ac25f4840b` + `APP_VERSION="8.78.2-⑪-micro"`. Journal des micros n°2. **Données** : aucune nouvelle ; à la première séance, une diapo d'ouverture écrite au hub dans l'ancien ordre est relue dans le nouvel ordre (et réécrite ainsi au prochain enregistrement de la séance).
- **Restauration en cas de `BUG`** : le blob `f6ad6e3c7c30` → PUT sur `contents/index.html`, puis bit à bit. **Ce que revenir ferait perdre** : la problématique juste après la présentation du chapitre, « Notre problématique » (une séance réécrite entre-temps dans le nouvel ordre garde cet ordre : la version d'avant le relit tel quel).

### POINT DE RETOUR — `index.html` AVANT promotion 8.78.1-⑪-micro (02/11/2026, conscience n°16) — **UN MICRO, SANS BANC**
- blob `01797d0074f0` (commit `e493d05`) · 2 836 115 o · md5 `2e8ec58d59000c2d08b01bb1bbb8e78a` · v8.78.0-⑪
- **Motif** : la dette ⑱ (Paul, 02/11 07:48 : en jeu, la molette et les flèches de la colonne ne changent plus de diapo), en **micro de la conscience, sans banc**, sur la décision de Paul (08:13 : « on se passe du banc pour cette fois, tant pis ») avant sa classe de 9:00 ; sur « promeus » (08:21). Candidate : sas branche `micro/molette` `044331a`, l'assemblé md5 `ecc075a85d01995a84b5424a28f082c6` + `APP_VERSION="8.78.1-⑪-micro"`. **Journal des micros** : `docs/MJPC6-MICROS.md`. **Données** : aucune nouvelle.
- **Restauration en cas de `BUG`** : le blob `01797d0074f0` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : la molette et les flèches de la colonne de nouveau actives en jeu (la garde en classe, rien en répétition).

### POINT DE RETOUR — `index.html` AVANT promotion 8.78.0-⑪ (02/11/2026, conscience n°16)
- blob `422011fbb3fd` (commit `c569a6d`) · 2 710 427 o · md5 `db481a8725124c7782c031e9e6485e82` · v8.77.1-⑩
- **Motif** : les diapos d'ouverture au canon (§12.67, §12.76), le fil de la séance sur toutes les diapos, les flèches de la colonne et la molette comme dans un diaporama (Paul, 01/11 23:24, acquis 23:35), le retour sûr à la 8.77.1-⑩ et les quatre dettes (la nuit du 01 au 02/11) ; sur « promeus » de Paul (02/11 07:36), après « il me faut ça, si ça va » (06:50). Candidate : sas, branche `deroule/diapos-ouverture` `1cc67a1`, l'assemblé md5 `14f17cc2014e21e0bf85e211f3297469` + la ligne `APP_VERSION` = md5 `2e8ec58d59000c2d08b01bb1bbb8e78a`. **Données** : la copie de la classe des diapos d'ouverture s'écrit lisible par la 8.77.1-⑩ (un bloc texte, une ligne par ligne dévoilée), le canon à côté (`ouvCanon`) ; `ouvRetraits {r, p}` à côté de `retraits` ; `deroule/ouvAttente/<eid>` (les gestes de Paul sur une diapo d'ouverture tant que la taxonomie manque) — la 8.77.1-⑩ les ignore.
- **Restauration en cas de `BUG`** : le blob `422011fbb3fd` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Mieux, pour une vraie classe** : la 8.77.1-⑩ corrigée de la reprise (dette ⑪ du registre, sas branche `reprise/8771`, `LIVRAISONS/REPRISE-8771/index.html`, md5 `f70b6661243038482c9b0280c379ca71`, `APP_VERSION` à poser) — la 8.77.1-⑩ seule ne reprend pas une heure après un rechargement sur le vrai hub (mesuré sur un faux hub rangé comme le vrai). **Ce que revenir ferait perdre** : le canon des diapos d'ouverture, le fil sur toutes les diapos, les flèches et la molette, la marge du fil, l'image pleine entière, le tableau en pages, la reprise après F5 sur le vrai hub (sauf la corrigée).

### POINT DE RETOUR — `index.html` AVANT promotion 8.77.1-⑩ (01/11/2026, conscience n°16)
- blob `5cf9d24ab593` (commit `e0e56fc`) · 2 709 746 o · md5 `55694fe15bc27b5fb318eeb1e05910a1` · v8.77.0-⑩
- **Motif** : la dette ② du 01/11 (Paul, 18:53) — le bloc question se lit question → réponses des élèves → réponse préparée tout en bas ; sur « ok promeus » de Paul (20:07), sur les captures avant / après. Candidate : sas, branche `deroule/question-ordre` (`e076704` + sonde), assemblée : 2 710 427 o, md5 `db481a8725124c7782c031e9e6485e82`. **Données** : aucune nouvelle (seul l'ordre du dessin change ; le fil, la copie de la classe, le journal et le récit sont identiques).
- **Restauration en cas de `BUG`** : le blob `5cf9d24ab593` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : l'ordre nouveau du bloc question (la réponse préparée revient au-dessus des réponses des élèves) et les libellés « réponse préparée » de l'Atelier.

### POINT DE RETOUR — `index.html` AVANT promotion 8.77.0-⑩ (29/10/2026, conscience n°13)
- blob `5a46178a0fa5` (commit `36d9367`) · 2 672 694 o · md5 `6586dada1424c999e38d11c826e4a22e` · v8.76.1-⑨
- **Motif** : §12.74, §12.70, §12.71, §12.68. Promu : 2 709 746 o, md5 `55694fe15bc27b5fb318eeb1e05910a1` (commit `e0e56fc`, blob `5cf9d24ab593`). **Données** : la participation part sous une forme qui garde zéro ; l'annulation efface ce que l'heure avait écrit.
- **Restauration en cas de `BUG`** : le blob `5a46178a0fa5` → PUT sur `contents/index.html`, puis bit à bit. **Ce que revenir ferait perdre** : les feuilles projetables, l'étiquette lisible, le minuteur unique, le flux du tableau distant, la participation à 0, l'annulation d'une heure.

### POINT DE RETOUR — `index.html` AVANT promotion 8.76.1-⑨ (29/10/2026, conscience n°13)
- blob `41ecb48a02b2` (commit `0877347`) · 2 671 556 o · md5 `2ef1eba96d82078089e92cff22659c3f` · v8.76.0-⑨
- **Motif** : micro §12.72 (le plein écran du tableau distant). Promu : 2 672 694 o, md5 `6586dada1424c999e38d11c826e4a22e` (commit `36d9367`, blob `5a46178a0fa5`). **Données** : aucune nouvelle.
- **Restauration en cas de `BUG`** : le blob `41ecb48a02b2` → PUT sur `contents/index.html`, puis bit à bit. **Ce que revenir ferait perdre** : le plein écran au premier geste.

### POINT DE RETOUR — `index.html` AVANT promotion 8.76.0-⑨ (29/10/2026, conscience n°13)
- blob `9c7935a03892` (commit `20c3f3d`) · 2 593 520 o · md5 `6cd16508381fdf36d3cf866b3f5cc672` · v8.75.0-⑧
- **Motif** : §12.62, §12.65, §12.66 — sas `integration` `29f0533b5`. Promu : 2 671 556 o, md5 `2ef1eba96d82078089e92cff22659c3f` (commit `0877347`, blob `41ecb48a02b2`). **Données** : en mode test, l'image du tableau s'écrit à `/site/tableau_test/{pointeur, scene, ecrans}` (rien d'autre) ; une diapo d'ouverture retirée s'écrit dans `deroule/retraits` ; une diapo d'ouverture modifiée devient une diapo du déroulé.
- **Restauration en cas de `BUG`** : le blob `9c7935a03892` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : l'Atelier de la ⑨ (carte ouverte, diapo vierge, diapos d'ouverture, la colonne), la Structure réparée, le tableau distant en mode test, la clôture vers l'emploi du temps, la clé USB discrète. Les `retraits` écrits restent au hub, ignorés par la ⑧.

### POINT DE RETOUR — `index.html` AVANT promotion 8.75.0-⑧ (28/10/2026, conscience n°13)
- blob `c18274d14127` (commit `4ed2380745b5`) · 2 498 908 o · md5 `e3a92022920c0cca559cfa1edb356961` · v8.75.0-⑦
- **Motif** : §12.41 à §12.61 (sauf §12.62, §12.63, §12.65) et 13 · 89 — sas `integration` `d02bc7673`. Promu : 2 593 520 o, md5 `6cd16508381fdf36d3cf866b3f5cc672` (commit `20c3f3d`, blob `9c7935a03892`). **Données** : la répétition écrit `/site/repetition/{pointeur, ecrans, scene}` ; l'ordi de classe écrit `/site/cle_vue` ; l'Atelier écrit diapo par diapo ; la copie de classe porte les retraits du tableau et le journal le texte d'avant / après.
- **Restauration en cas de `BUG`** : le blob `c18274d14127` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : la répétition au tableau distant ; la vidéo, les images et les PDF de la clé ; ⏱ et 👥 sous la diapo ; le clic sûr sur une diapo ; l'horloge de la case ; la règle du redessin et ses coupes ; la correction en direct de tout le tableau et « retirer du tableau » ; l'Atelier sur deux appareils ; le bon numéro de chapitre ; la taxonomie enrichissable ; l'import qui crée ses feuilles. Les données écrites par la ⑧ restent lisibles par la ⑦ (elle les ignore).

### POINT DE RETOUR — `index.html` AVANT promotion 8.75.0-⑦ (28/10/2026, conscience n°13)
- blob `40eedf2fd815` (commit `928350e98194`) · 2 447 131 o · md5 `231ffca589c8033ad62b7ecc213a460f` · v8.75.0-⑥
- **Motif** : §12.34 à §12.39 — sas `integration` `ab1c39b5d`. Promu : 2 498 908 o, md5 `e3a92022920c0cca559cfa1edb356961` (commit `4ed2380745b5`, blob `c18274d14127` ; = l'assemblé du sas md5 `b01f1a39e2b6d923295c31baf7f9de9b` + la ligne `APP_VERSION`). **Données** : une séance peut porter `classes` (la liste des classes qui la jouent) ; une feuille peut porter sa mise en forme ; la ⑥ ignore ces champs (une séance réservée y redevient pour toutes les classes ; une feuille y perd sa forme à l'affichage, la donnée reste).
- **Restauration en cas de `BUG`** : le blob `40eedf2fd815` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : la colonne de gauche à trois niveaux et la poignée ; la mise en forme des feuilles ; la répétition avec la bonne classe, la classe test et le cahier rempli ; les séances réservées ; le lancement qui ouvre la séance de la case ; la numérotation sans trou ; les sept corrections de l'instance du chapitre 3e.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L18 (27/10/2026, conscience n°13)
- blob `c46a514e5a16` (commit `898746e`) · 1 011 698 o · md5 `9d5dcfb612a70a8182689566b1fe23c5` · 6.7.0-L17-1q3
- **Motif** : 13 · 61, toute la largeur ; la ponctuation jamais en début de ligne — sas `l18-largeur` `7c6087d69`. Promu : 1 014 115 o, md5 `a4f2c28329f2020f1afc5d4f09bdd014` (commit `789c8fb7bbb2`, blob `3b9c4e98719d`). **Données** : aucune donnée nouvelle (le rendu seulement).
- **Restauration en cas de `BUG`** : le blob `c46a514e5a16` → PUT sur `contents/correction_dictee.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : les écrans du professeur reviennent dans une colonne de 1 100 / 1 300 px ; une ponctuation peut de nouveau commencer une ligne ; ↑ en mode texte peut redescendre.

### POINT DE RETOUR — `index.html` AVANT promotion 8.75.0-⑥ (27/10/2026, conscience n°13)
- blob `15fbcd436709` (commit `499ae3a25e05`) · 2 425 558 o · md5 `99500dc9d6a0557c6faafdd71cc15f01` · v8.75.0-⑤
- **Motif** : §12.33 et 33 bis (l'Atelier), §12.32 (les rédactions depuis le site) — sas `integration` `d69cb89d`. Promu : 2 447 131 o, md5 `231ffca589c8033ad62b7ecc213a460f` (commit `928350e98194`, blob `40eedf2fd815` ; = l'assemblé du sas md5 `a2b1bdb97d4c26d46d8f8a178918c4fa` + la ligne `APP_VERSION`).
- **Restauration en cas de `BUG`** : le blob `15fbcd436709` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : Pilotage et Relecture reviennent dans l'Atelier ; les marques ne se préparent plus dans l'Atelier ; la poignée peut sortir de l'écran ; les notes de présentateur importées sont refusées hors du bilan ; « ✏️ Rédactions » et l'onglet « Rédaction » disparaissent (les items `redaction` déjà liés restent au hub).

### POINT DE RETOUR — `redaction.html` AVANT 1.2.3-RU, les réponses refusées par le site (30/10/2026, conscience n°14, tour 7)
- **État d'avant (à restaurer)** : `redaction.html` 1.2.2-RU, 532010 o, md5 `d46ecf46557d0f7da853ac5ee96e0dc4`, commit `413d235`, blob `4cd72738537701cbf2fe2cca214b54ccbcd9ecf4`. Copie intacte au sas : `SAUVEGARDES/redaction-1.2.2-RU-avant-1.2.3-2026-10-30.html` (même md5).
- **Motif** : sur « promeus » de Paul (15:33) — « Le site a refusé l'enregistrement » (15:19) : une réponse à une question se rangeait sous un nom avec un point, refusé par le site (registre, dette ⑩ du premier flux). Candidate : sas `LIVRAISONS/REDACTION/redaction-1.2.3-RU-candidat.html`, md5 `bde58bd636a12ea3e6af66474b476e38`, banc 49 / 0, fumée : 1 écriture, aucune erreur. Promu : commit `d733af6`, blob `753ebaaec117ffd1ae406a15edab2e0dc955884a`, 533 112 o, en ligne bit à bit à 15:36.
- **Restauration en cas de `BUG`** : `git checkout 413d235 -- redaction.html`, commit, push (ou la copie du sas), puis md5 bit à bit.
- **Ce que revenir ferait perdre** : l'enregistrement des réponses aux questions (le site les refuserait de nouveau). **Ce que revenir ne toucherait pas** : les fautes, les lignes, les pages. Une réponse écrite par 1.2.3 (nom en `%2E`) serait lue par 1.2.2 sous ce nom-là : sa case ne la trouverait pas, rien ne serait effacé au site.

### POINT DE RETOUR — `redaction.html` AVANT 1.2.2-RU, le trait visible pendant le tracé (30/10/2026, conscience n°13, tour 425)
- **État d'avant (à restaurer)** : `redaction.html` 1.2.1-RU, 531 283 o, md5 `b0d4584e512aab05f741b5e833dc7f0c`, commit `fd6fbc4`, blob `2f58817bc58b69556c3681a303f4b4eef6ec8e2f`. Copie intacte au sas : `SAUVEGARDES/redaction-1.2.1-RU-avant-1.2.2-2026-10-30.html` (même md5).
- **Motif** : sur l'ordre de Paul (14:51 : « fais au moins la correction du trait rouge demandée en urgence précédemment ») — sa dette de 12:59 : le trait rouge n'apparaissait qu'au relâcher. Candidate : sas `LIVRAISONS/REDACTION/redaction-1.2.2-RU-candidat.html`, md5 `d46ecf46557d0f7da853ac5ee96e0dc4` (refaite à l'identique de la base à 14:51), banc 48 / 0. Promu : commit `413d235`, blob `4cd72738537701cbf2fe2cca214b54ccbcd9ecf4`, même md5, vérifié en ligne bit à bit (14:53).
- **Restauration en cas de `BUG`** : `git checkout fd6fbc4 -- redaction.html`, commit, push (ou PUT de la copie du sas sur `contents/redaction.html`), puis md5 bit à bit.
- **Ce que revenir ferait perdre** : le trait visible pendant le tracé. **Ce que revenir ne toucherait pas** : aucune donnée nouvelle ni changée de forme.

### POINT DE RETOUR — `redaction.html` AVANT 1.2.1-RU, les correctifs de la correction sur les scans (30/10/2026, conscience n°13, tour 414)
- **État d'avant (à restaurer)** : `redaction.html` 1.2.0-RU, 524 986 o, md5 `8d9457088ef356431598dd7aaed8d778`, commit `46a2045`, blob `4ca9e3dcfa6b880ab5bc5210efd81be7f0238611`. Copie intacte au sas : `SAUVEGARDES/redaction-1.2.0-RU-avant-1.2.1-2026-10-30.html` (même md5).
- **Motif** : sur le « promeus » de Paul (12:33), ses retours en pleine correction (11:57, 12:08, 12:09, 12:16) — clic sur un mot marqué qui rouvre la marque, poignées qui tiennent, détection au pas des lignes, trait sous le corps du mot, trait du fichier de l'élève à la bonne hauteur, plus de réécriture des copies à l'ouverture, bandeau des lignes qui disparaît, copie sans infobulle, clic dans le blanc qui lâche l'outil. Candidate : sas `LIVRAISONS/REDACTION/redaction-1.2.1-RU-candidat.html`, md5 `b0d4584e512aab05f741b5e833dc7f0c`, 531 283 o. Promu : commit `fd6fbc4`, blob `2f58817bc58b69556c3681a303f4b4eef6ec8e2f`, même md5, vérifié en ligne bit à bit (12:34).
- **Restauration en cas de `BUG`** : remettre ce blob sur `redaction.html` (`git checkout 46a2045 -- redaction.html`, commit, push ; ou PUT du contenu de la copie du sas sur `contents/redaction.html`), puis vérifier le md5 bit à bit.
- **Ce que revenir ferait perdre** : les correctifs ci-dessus ; les fichiers élèves refaits en 1.2.0 barreraient de nouveau les mots ; chaque ouverture de la classe réécrirait de nouveau les 28 copies. **Ce que revenir ne toucherait pas** : aucune donnée nouvelle ni changée de forme — les marques, réponses, pages et la grille restent au site telles quelles.

### POINT DE RETOUR — `redaction.html` AVANT 1.2.0-RU, « corriger sur les scans » (30/10/2026, conscience n°13, tour 411)
- **État d'avant (à restaurer)** : `redaction.html` 1.1.0-RU, 349 202 o, md5 `f7c2c85e05468c7dd74d785eb9aa707c`, commit `dc045e5`, blob `3c1ed7de294c338d940c4d699a7e707934cf05d0`. Copie intacte au sas : `SAUVEGARDES/redaction-1.1.0-RU-avant-scans-2026-10-30.html` (même md5).
- **Restauration en cas de `BUG`** : remettre ce blob sur `redaction.html` (`git checkout dc045e5 -- redaction.html`, commit, push ; ou PUT du contenu de la copie du sas sur `contents/redaction.html`), puis vérifier le md5 bit à bit.
- **Ce que revenir ferait perdre** : l'écran « Corriger sur les scans » (le bouton disparaît du tableau des élèves). **Ce que revenir ne toucherait pas** : rien n'est effacé au site — les marques et réponses (`copies/<classe>/<élève>.scan`), les pages (`scan/<classe>/pages`) et la grille (`config/grille2`) y restent ; l'ancienne version réécrit une copie en entier en gardant ses champs (`Object.assign`), donc avec sa partie `scan`. Les photos du paquet ne sont jamais au site (navigateur de Paul).
- **Écrit au site pour cette mise en ligne** (30/10, 11:2x) : `redactions/sujet_mvqx0bld_6pj89w/config/grille2` et `redactions/sujet_mvtd85g7_ycxjq3/config/grille2` (la grille à cases de la lettre, `grille2.json` md5 `98c1821b0f33…`) ; un essai d'écriture sous `scan/` posé puis retiré (relu `null`).

### POINT DE RETOUR — `redaction.html` AVANT 1.1.0-RU (27/10/2026, conscience n°13)
- blob `9387e271e13b` (commit `026b8fb181bf`) · 316 478 o · md5 `47e8dc65b74ab68d0e2b223109ec3a8f` · 1.0.0-RU
- **Motif** : 13 · 60, le panneau commun ; une rédaction par classe. Promu : 349 202 o, md5 `f7c2c85e05468c7dd74d785eb9aa707c` (commit `dc045e5a54ef`, blob `3c1ed7de294c`).
- **Restauration en cas de `BUG`** : le blob `9387e271e13b` → PUT sur `contents/redaction.html`, bit à bit. **Ce que revenir ferait perdre** : l'accueil « Mes rédactions » et les onglets ; une rédaction créée en 1.1 (avec sa classe rangée) s'ouvre encore en 1.0, sa classe à rechoisir.

### POINT DE RETOUR — `redaction.html` AVANT sa mise en ligne (27/10/2026, conscience n°13)
- Fichier neuf : avant, il n'existait pas. Promu : 316 478 o, md5 `47e8dc65b74ab68d0e2b223109ec3a8f` (commit `026b8fb181bf`, blob `9387e271e13b`), la Rédaction universelle 1.0.0-RU (sas `redaction-universelle` `5bac4fe75`).
- **Restauration en cas de `BUG`** : supprimer `redaction.html` (DELETE sur `contents/redaction.html`), puis vérifier que l'adresse rend 404. `redaction_dugain_v3.html` n'a pas bougé : il reste l'app de Dugain. **Ce que revenir ferait perdre** : l'accès aux sujets et aux copies enregistrés au site sous `/redactions` (ils restent au hub, rien ne les efface).

### POINT DE RETOUR — `index.html` AVANT promotion 8.75.0-⑤ (27/10/2026, conscience n°13)
- blob `a8251813942b` (commit `a017558786d3`) · 2 420 064 o · md5 `0fb126a79e7e580ac9fb9bd7382b61f3` · v8.75.0-④
- **Motif** : §12.30 (la phrase « L'activité en cours ») et §12.31 (13 · 49, 13 · 50, 13 · 51) — E1, E2, E3, sas `integration` tête `23b4884f`. Promu : 2 425 558 o, md5 `99500dc9d6a0557c6faafdd71cc15f01` (commit `499ae3a25e05`, blob `15fbcd436709` ; = l'assemblé du sas md5 `12accf681c6d69f85266146628c1a422` + la ligne `APP_VERSION`).
- **Restauration en cas de `BUG`** : le blob `a8251813942b` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : les classes créées dans le panneau (Franklin, Dylan, Hugo, Turing) ne voient plus leur chapitre dans l'emploi du temps ; « (proposition) » revient sur un chapitre neuf ; « Nouveau chapitre » redemande la clé ; la phrase « L'activité en cours » tombe.

### POINT DE RETOUR — `index.html` AVANT promotion 8.75.0-④ (27/10/2026, conscience n°13)
- blob `f0cbc31fe81f` (commit `e7c70d279362`) · 2 348 450 o · md5 `83adc8decc16ee4c51b8a68e3ceaa285` · v8.75.0-③
- **Motif** : §12.27 (tout l'écran, tout le temps : 12 · 87, 12 · 88, 12 · 212, 13 · 37, 13 · 38, 13 · 44, 13 · 45), §12.28 (13 · 39 à 13 · 43, 13 · 46), §12.29 (la simplification S1-S5) — E1-E4, sas `integration` tête `4e3fc230`. Promu : 2 420 064 o, md5 `0fb126a79e7e580ac9fb9bd7382b61f3` (commit `a017558786d3`, blob `a8251813942b` ; = l'assemblé du sas md5 `2db8b6c5ee9fea1a79e0dae2786038c3` + la ligne `APP_VERSION`), bit à bit contre le site en ligne.
- **Restauration en cas de `BUG`** : le blob `f0cbc31fe81f` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : tout l'écran (le panneau prof redevient une modale), l'écran « la classe en cours », la garde et le bandeau « Reprendre l'heure », le « ? », la simplification (la barre du bas revient à T-5) ; qu'une heure lancée en ④ se reprenne en ③ n'est pas mesuré.

### POINT DE RETOUR — `index.html` AVANT promotion 8.75.0-③ (26/10/2026, conscience n°13)
- blob `ffbdab35fa43` (commit `828978c8ea03`) · 2 347 244 o · md5 `7d121b514decf667d162c65594afd07e` · v8.75.0-②
- **Motif** : dette 13 · 36 (E2, sas `integration` tête `2da707c9`) : l'aperçu de la réactivation avant le lancement pagine comme le pilote (page i / n, ‹ ›), sans la zone « clique ici et écris ». Promu : 2 348 450 o, md5 `83adc8decc16ee4c51b8a68e3ceaa285` (commit `e7c70d279362`, blob `f0cbc31fe81f` ; = l'assemblé du sas md5 `a8d3c59015ccee73b7d354dbfa9f0e3c` + la ligne `APP_VERSION`), bit à bit contre le site en ligne.
- **Restauration en cas de `BUG`** : le blob `ffbdab35fa43` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : la pagination de l'aperçu (la ② montre la diapo entière, débordante, sous la zone « ✎ ») ; aucune donnée du hub n'est touchée par cette promotion (une fonction d'affichage, `dr-classe.js`).

### POINT DE RETOUR — `index.html` AVANT promotion 8.75.0-② (25/10/2026, conscience n°13)
- blob `705c07c06508` (commit `d597b5fcd146`) · 2 299 802 o · md5 `6cf9c1f2a173e333c45ffb4b7d9a9863` · v8.75.0-①
- **Motif** : la réactivation construite (§12.22, §12.25, §12.26 ; E1-E4, sas `integration` tête `548da82d`) : la diapo « Où en sommes-nous ? » construite à la clôture de l'heure d'avant, dans la copie de classe seulement, vue et modifiée par Paul avant le lancement, « ta version » + ↩ ; 13 · 32-35. Promu : 2 347 244 o, md5 `7d121b514decf667d162c65594afd07e` (commit `828978c8ea03`, blob `ffbdab35fa43` ; = l'assemblé du sas md5 `13b780c6c7ab3ab114c8d99979cb8118` + la ligne `APP_VERSION`), bit à bit contre le site en ligne.
- **Restauration en cas de `BUG`** : le blob `705c07c06508` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : la réactivation construite (la ① ne construit rien à l'heure 2 : l'heure s'ouvre sur le programme, le bouton « Ouvrir par la réactivation » n'existe pas) ; les écrans `role: 'reactivation'` déjà écrits dans les copies de classe (`C/ecrans`) par la ② resteraient dans le hub : la ① les relit comme des écrans de la copie (fusion), sans les construire ni les modifier — à vérifier sur une classe avant de revenir.

### POINT DE RETOUR — `index.html` AVANT promotion 8.75.0-① (23/10/2026, conscience n°13)
- blob `551ee1cc2aec` (commit `6867874f`) · 1 838 791 o · md5 `c384d8504c097784e98ffc04d7327887` · v8.74.0-④
- **Motif** : le déroulé intégré (E1-E4, sas `integration` tête `2229fee9`) : le pont et l'ancien moteur tombent, le déroulé vit dans `index.html`. Promu : 2 299 802 o, md5 `6cf9c1f2a173e333c45ffb4b7d9a9863` (commit `d597b5fcd146`, blob `705c07c06508` ; = l'assemblé du sas md5 `746227673f68401bd399af6edd3bbc2f` + la ligne `APP_VERSION`).
- **Restauration en cas de `BUG`** : le blob `551ee1cc2aec` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : tout le déroulé intégré (Atelier, Pilotage, Relecture, tableau, récit, import au contrat) ; les copies jouées écrites par 8.75.0 (`deroule_joue`, `C/ecrans`) ne seraient plus lues par l'ancien moteur. **Ce que revenir ne toucherait pas** : l'EDT, les élèves, les apps à part.

### POINT DE RETOUR — `index.html` AVANT promotion 8.74.0-④ (21/10/2026, conscience n°13)
- blob `9ba3e3105610` (commit `0fee36c1d568`) · 1 838 175 o · md5 `ac792b28f40d3a0510e725fc4a6b6985` · v8.74.0-③
- **Motif** : micro 13 · 25 — `sesPut` passe par `mjpcEcrireRest` : en mode test, `cours_actif` et `scene` restent dans le magasin au lieu de partir au vrai hub. Promu : 1 838 791 o, md5 `c384d8504c097784e98ffc04d7327887` (bit à bit contre la branche `micro/13-25`, commit `6867874f`).
- **Restauration en cas de `BUG`** : le blob `9ba3e3105610` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus (une seule fonction diffère, aucune donnée du hub n'est touchée par ce micro).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.6.0 (01/10/2026, conscience n°12)
- blob `197aff17d735` (commit b815d1dc, poussé par Paul le 30/09) · 724 656 o · md5 `75f48e2dbf0b86698c27ca27aacf8e35` · v6.5.0
- **Motif** : ELEVE-1 livraison ④ — la dictée lit l'aménagement de la fiche, chaque copie garde sa base. Promu : 735 974 o, md5 `f4cdfbef85cf557a4a91e5900ef6c5b4` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `197aff17d735…` → PUT sur `contents/correction_dictee.html`, puis bit à bit contre le md5 ci-dessus. Attention : la 6.5.0 relirait `classes_amenages` (vide après le premier import réel) et recalculerait les copies aménagées sur la base de la dictée.

### POINTS DE RETOUR — AVANT promotion du complément ② bis (01/10/2026, conscience n°12)
- `correction_dictee.html` : blob `d2bf940113f0` (commit `089486a23102`) · 735 974 o · md5 `f4cdfbef85cf557a4a91e5900ef6c5b4` · v6.6.0 → promu 6.6.1 : commit `ca5b5b23ba3c`, 736 690 o, md5 `ebf6fdc82bf032eb5f98fe54f9ea3fde`.
- `reecriture.html` : blob `e5a6083f0c4f` · 274 114 o · md5 `ad25cee93216ee9d4e5a60fe10389b96` · v2.4.0 → promu 2.4.1 : commit `c6193c8ffcd8`, 274 783 o, md5 `3f50419de528a664afbfec403f3dfa9d`.
- `evaluation-qcm.html` : blob `84c9c421f9bf` (commit `f6def710ae96`) · 550 410 o · md5 `9d6df9f4f349172f210e23d9c8da6f55` · v7.7.0 → promu 7.7.1 : commit `2287da6be81f`, 550 571 o, md5 `ecae65624855a1a877708986a8e984e5`.
- **Motif** : la liste « Classe » par le niveau (dette 90) ; le QCM ne crée plus de classe, « Ranger l'ancien carnet », les noms (83, 91).
- **Restauration en cas de `BUG`** : le blob d'avant → PUT sur `contents/<fichier>`, puis bit à bit contre le md5. Attention : une 7.7.0 restaurée recréerait les classes de `qcm/classes` tant que le carnet n'a pas été rangé.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion micro 6.6.2 (01/10/2026, conscience n°12)
- blob `f3abec79b8c3` (commit `ca5b5b23ba3c`) · 736 690 o · md5 `ebf6fdc82bf032eb5f98fe54f9ea3fde` · v6.6.1
- **Motif** : micro — la duplication est totale (dette 92). Promu : 738 095 o, md5 `0aeb77123b356a2529dbe3751a3911c6` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `f3abec79b8c3…` → PUT sur `contents/correction_dictee.html`, puis bit à bit contre le md5 ci-dessus.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion micro 6.6.3 (01/10/2026, conscience n°12)
- blob `5f0b9b6b5343` (commit `31090d39746f`) · 738 095 o · md5 `0aeb77123b356a2529dbe3751a3911c6` · v6.6.2
- **Motif** : micro — « sauter à la fin » en correction rapide (dette 93). Promu : 737 047 o, md5 `be6e2481d8b6f850c7eb88b5f72c4ac5` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `5f0b9b6b5343…` → PUT sur `contents/correction_dictee.html`, puis bit à bit contre le md5 ci-dessus (la 6.6.2 retombe à « Sauter à la fin »).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L1 (01/10/2026, conscience n°12)
- blob `bf774b4f297d` (commit `69d9b105a406`) · 737 047 o · md5 `be6e2481d8b6f850c7eb88b5f72c4ac5` · v6.6.3
- **Motif** : mandat « L'écran de correction », L1 — l'enregistrement à chaque geste du mode texte, la position reprise. Promu : 738 687 o, md5 `913f8b5caefef4c712dfae55fa263af4` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `bf774b4f297d…` → PUT sur `contents/correction_dictee.html`, puis bit à bit contre le md5 ci-dessus (la 6.6.3 reperd les erreurs non enregistrées à la sortie d'une copie ; `texteIdx` déjà écrit au hub est ignoré par elle).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L2 (01/10/2026, conscience n°12)
- blob `f7b517271ee1` (commit `3a438e0da854`) · 738 687 o · md5 `913f8b5caefef4c712dfae55fa263af4` · v6.7.0-L1
- **Motif** : L2 — ⇧R bascule. Promu : 739 572 o, md5 `9053962b97f967e1894ed2751aff422b` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `f7b517271ee1…` → PUT sur `contents/correction_dictee.html`, puis bit à bit contre le md5 ci-dessus.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L3 (01/10/2026, conscience n°12)
- blob `2e7a338d583a` (commit `c79c6b57a1f6`) · 739 572 o · md5 `9053962b97f967e1894ed2751aff422b` · v6.7.0-L2
- **Motif** : L3 — M adaptée, clavier réduit, garde du mot juste. Promu : 741 928 o, md5 `f5d7685b07b847d707952bbb536fb510` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `2e7a338d583a…` → PUT sur `contents/correction_dictee.html`, puis bit à bit contre le md5 ci-dessus.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L5 (02/10/2026, conscience n°12)
- blob `a1515f770c36` (commit `e2bb6bc346f2`) · 741 928 o · md5 `f5d7685b07b847d707952bbb536fb510` · v6.7.0-L3
- **Motif** : L5 — reclassement ponctuation, signe en plus au forfait, M→P retiré. Promu : 743 864 o, md5 `5c743058ab0a5d8d6287e7a31f2931fa` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `a1515f770c36…` → PUT sur `contents/correction_dictee.html`, puis bit à bit. Attention : les copies déjà reclassées au hub le restent (leur état d'avant est dans la corbeille, entrée par entrée : « Restaurer » les remet) ; la L3 restaurée relit un extra `type:"P"` comme un mot en trop (−0,5).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L6 (02/10/2026, conscience n°12)
- blob `6b16696d7ec7` (commit `a9c379ce2688`) · 743 864 o · md5 `5c743058ab0a5d8d6287e7a31f2931fa` · v6.7.0-L5
- **Motif** : L6 — recherche par initiales en fin de copie rapide. Promu : 746 811 o, md5 `c28534fac49660fde55a51c2623a4324` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `6b16696d7ec7…` → PUT sur `contents/correction_dictee.html`, puis bit à bit contre le md5 ci-dessus.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion micro 6.7.0-L6b (02/10/2026, conscience n°12)
- blob `026e07bc7772` (commit `3503e364a654`) · 746 811 o · md5 `c28534fac49660fde55a51c2623a4324` · v6.7.0-L6
- **Motif** : Entrée avance même sur un signe (dette 98). Promu : 746 933 o, md5 `dd66cd92f7d1208178dc9987eec83b28` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `026e07bc7772…` → PUT, puis bit à bit (la L6 remarque P à chaque Entrée sur un signe).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L7b (02/10/2026, conscience n°12)
- blob `3624cf93d388` (commit `bfef40d1a605`) · 746 933 o · md5 `dd66cd92f7d1208178dc9987eec83b28` · v6.7.0-L6b
- **Motif** : L7b — largeur 1100 px, phrase entière. Promu : 748 284 o, md5 `65d6bd9fdb1f72e73a254c450007bcb5` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `3624cf93d388…` → PUT, puis bit à bit contre le md5 ci-dessus.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L8 (02/10/2026, conscience n°12)
- blob `8ea98773762a` (commit `b90749223543`) · 748 284 o · md5 `65d6bd9fdb1f72e73a254c450007bcb5` · v6.7.0-L7b
- **Motif** : L8 — recherche permanente et curseur au clavier (mode texte). Promu : 755 719 o, md5 `a6c0ce567fc92617be2ce0f6d613fff7` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `8ea98773762a…` → PUT, puis bit à bit contre le md5 ci-dessus.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L10b (02/10/2026, conscience n°12)
- blob `8f6ca8ffe640` (commit `16368f9d77cf`) · 755 719 o · md5 `a6c0ce567fc92617be2ce0f6d613fff7` · v6.7.0-L8
- **Motif** : L10b — la capitalisation des formes fautives. Promu : 768 116 o, md5 `bf3f2c03737957bcbff2d36aca32052c` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `8f6ca8ffe640…` → PUT, puis bit à bit. Les objets `correction_dictee_erreurs` et les `formeId` posés dans les erreurs relues restent au hub (ignorés par la L8).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L9 (02/10/2026, conscience n°12)
- blob `d92641e54d43` (commit `c80f54e4e58c`) · 768 116 o · md5 `bf3f2c03737957bcbff2d36aca32052c` · v6.7.0-L10b
- **Motif** : L9 — identité des copies, date de correction, « Non » du bandeau. Promu : 773 563 o, md5 `4f0ecbca3b9041f76c89b92d8d9a07e9` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `d92641e54d43…` → PUT, puis bit à bit (les champs `id`/`creeLe`/`modifieLe`, `config.dateCorrection` et `effacees/*/ignoree` restent au hub, ignorés par la L10b).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L11 (02/10/2026, conscience n°12)
- blob `1f0032423f5b` (commit `b8ae096e3fd7`) · 773 563 o · md5 `4f0ecbca3b9041f76c89b92d8d9a07e9` · v6.7.0-L9
- **Motif** : L11 — les formes acceptées. Promu : 795 799 o, md5 `fe8f030b0f402f0cb8bcf031d91799bb` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `1f0032423f5b…` → PUT, puis bit à bit. Attention : les règles `correction_dictee_textes/*/formesAcceptees` et les `sansCout` posés sur les copies restent au hub ; la L9 relit `sansCout` comme une erreur ordinaire (le coût revient) — rien de perdu, les règles réapparaissent à la re-promotion.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L12 (02/10/2026, conscience n°12)
- blob `70d21b5f6bb4` (commit `458756cd94e9`) · 795 799 o · md5 `fe8f030b0f402f0cb8bcf031d91799bb` · v6.7.0-L11
- **Motif** : L12 — l'aide « ? » contextuelle. Promu : 809 581 o, md5 `89a82a824077066e82823dda85353cfe` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `70d21b5f6bb4…` → PUT, puis bit à bit.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L13 (03/10/2026, conscience n°12)
- blob `87f5abd78619` (commit `9280243a0d0f`) · 809 581 o · md5 `89a82a824077066e82823dda85353cfe` · v6.7.0-L12
- **Motif** : L13 — attente de la première séance, 45 min hors classe. Promu : 813 092 o, md5 `4ce6fa98b97c959856fc00d8227e300f` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `87f5abd78619…` → PUT, puis bit à bit (la L12 rouvre l'autocorrection dès la publication, fenêtre 55 min).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L14 (03/10/2026, conscience n°12)
- blob `0aa0eda53949` (commit `0da433f5ae8f`) · 813 092 o · md5 `4ce6fa98b97c959856fc00d8227e300f` · v6.7.0-L13
- **Motif** : L14 — la note des élèves aménagés. Promu : 819 640 o, md5 `6516ce917a5bfe0a94663b252582086c` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `0aa0eda53949…` → PUT, puis bit à bit (les copies aménagées recalculées ont leur état d'avant en corbeille, motif `recalcul-amenage`).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L14b (03/10/2026, conscience n°12)
- blob `36c1d3220d95` (commit `5cd02805a301`) · 819 640 o · md5 `6516ce917a5bfe0a94663b252582086c` · v6.7.0-L14
- **Motif** : micro L14b — la modale du mode texte. Promu : 819 835 o, md5 `66e0ab5a4bacc5eff9a9c6ce244fa2c9` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15-0b (03/10/2026, conscience n°12)
- blob `bed2dda88562` (commit `07e13a893c5b`) · 819 835 o · md5 `66e0ab5a4bacc5eff9a9c6ce244fa2c9` · v6.7.0-L14b
- **Motif** : L15-0b — forme acceptée par place, majuscule, aménagé après correction, ⇧R. Promu : 828 806 o, md5 `f58664d49a00228e3ac7d4c181e42817` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `bed2dda88562…` → PUT, puis bit à bit. Attention : les règles converties par place (`formesAcceptees/<place>/…`) ne sont pas lues par la L14b (qui lit par mot) ; l'état d'avant est en corbeille (`conversion-regles-par-place…`).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15a (03/10/2026, conscience n°12)
- blob `c754e13cf0a5` (commit `c6e1a57fe6ec`) · 828 806 o · md5 `f58664d49a00228e3ac7d4c181e42817` · v6.7.0-L15-0b
- **Motif** : L15a — le paramétrage de la version aménagée. Promu : 834 940 o, md5 `022bd99d02197698bbb9a2a001ba0d74` (bit à bit).
- **Restauration en cas de `BUG`** : le blob `c754e13cf0a5…` → PUT, puis bit à bit.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L13b (04/10/2026, conscience n°12)
- blob `85b84d4dfde7` (commit `6b8ac5818dcd`) · 834 940 o · md5 `022bd99d02197698bbb9a2a001ba0d74` · v6.7.0-L15a
- **Motif** : L13b — l'heure close à fin + 10, la session à son heure. Promu : 837 270 o, md5 `1f1593e42222d7ded743b1c0a984bf2f` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15b (04/10/2026, conscience n°12)
- blob `345aeafac67a` (commit `8c730c8fa43d`) · 837 270 o · md5 `1f1593e42222d7ded743b1c0a984bf2f` · v6.7.0-L13b
- **Motif** : L15b — l'adresse porte la dictée, l'onglet, la copie. Promu : 840 104 o, md5 `b4df61131ce844895f31588407a4f9eb` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15c (04/10/2026, conscience n°12)
- blob `68108bddbafd` (commit `166f935bf819`) · 840 104 o · md5 `b4df61131ce844895f31588407a4f9eb` · v6.7.0-L15b
- **Motif** : L15c — l'accueil rangé. Promu : 846 361 o, md5 `681911171bc92fa07862f61c2713585a` (bit à bit). Les `config.creeLe` posés aux dictées restent au hub (ignorés par la L15b).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15c-b (04/10/2026, conscience n°12)
- blob `9e60d4ca3c7b` (commit `f582908fe8d6`) · 846 361 o · md5 `681911171bc92fa07862f61c2713585a` · v6.7.0-L15c
- **Motif** : micro L15c-b — l'accueil élargi, deux lignes par dictée. Promu : 846 601 o, md5 `bc6c67d515c3e767441e88b78485a85c` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15c-c (04/10/2026, conscience n°12)
- blob `8ae807a3db3a` (commit `9f92a9d4c446`) · 846 601 o · md5 `bc6c67d515c3e767441e88b78485a85c` · v6.7.0-L15c-b
- **Motif** : micro L15c-c — les niveaux en dépliants. Promu : 847 544 o, md5 `de07a02a47d4e173673f3043127e757f` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15c-d (04/10/2026, conscience n°12)
- blob `c9010ed5c65f` (commit `7a74e8c1bea3`) · 847 544 o · md5 `de07a02a47d4e173673f3043127e757f` · v6.7.0-L15c-c
- **Motif** : micro L15c-d — l'onglet Rapide pose l'élève une fois. Promu : 847 984 o, md5 `0ddd51e04147b78339cd7987f34c7ea5` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15d-b (04/10/2026, conscience n°12)
- blob `b25015b40acd` (commit `b251092f8ed3`) · 847 984 o · md5 `0ddd51e04147b78339cd7987f34c7ea5` · v6.7.0-L15c-d
- **Motif** : L15d-b — codes de test en empreinte, modes des copies. Promu : 848 699 o, md5 `dfde1522b3e7f7cec144aea892bc10c6` (bit à bit). Les codes du bac à sable recréés en empreinte ne sont pas lus par une version antérieure du bac à sable (qui les écrivait en clair) : « Tout effacer » puis « Créer » les refait.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15e (04/10/2026, conscience n°12)
- blob `b151a1b0b893` (commit `8c2cd6463d24`) · 848 699 o · md5 `dfde1522b3e7f7cec144aea892bc10c6` · v6.7.0-L15d-b
- **Motif** : L15e — l'import PDF. Promu : 872364 o, md5 `1c8de1e3be1b395939c2c192eb757be0` (bit à bit). Une dictée importée est une dictée ordinaire au hub : une version antérieure la lit.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L16a (05/10/2026, conscience n°12)
- blob `f9a6ec16f9a0` (commit `6b1d539e80b4`) · 872 364 o · md5 `1c8de1e3be1b395939c2c192eb757be0` · v6.7.0-L15e
- **Motif** : L16a — les formes par type, la bascule, Changer →, Suppr, la ligne centrée. Promu : 876 574 o, md5 `73f4968ea2bacd374effac5e6c372515` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15f-b (05/10/2026, conscience n°12)
- blob `709e4cf88d00` (commit `948b18e69e99`) · 876 574 o · md5 `73f4968ea2bacd374effac5e6c372515` · v6.7.0-L16a
- **Motif** : L15f-b — côté élève et déconnexion. Promu : 888 151 o, md5 `5e6ca2c533dae39615d088c94eba965f` (bit à bit). Les élèves déconnectés par la L15f-b retapent leur code ; une version antérieure ne lit pas `deconnexion/` ni `garderNote` (sans effet).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15g (05/10/2026, conscience n°12)
- blob `5ae8ccce232c` (commit `9d9938ff21d9`) · 888 151 o · md5 `5e6ca2c533dae39615d088c94eba965f` · v6.7.0-L15f-b
- **Motif** : L15g — profils de barème. Promu : 899 599 o, md5 `b8b82df7e319a351fb8de8f04eb89aad` (bit à bit). Les profils vivent sous `site/baremes/` ; une dictée passée sur un profil de Paul (`config.bareme = <id>`) serait lue par une version antérieure comme « préparée » : si retour, remettre `config.bareme` à `brevet` / `preparee` (les notes recalculées par L15g sont en corbeille `recalcul-preparation_…` / `recalcul-profil_…`).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15g-b (05/10/2026, conscience n°12)
- blob `03a910e02848` (commit `be4586dae7d4`) · 899 599 o · md5 `b8b82df7e319a351fb8de8f04eb89aad` · v6.7.0-L15g
- **Motif** : micro L15g-b — libellés des modes à l'import. Promu : 899 808 o, md5 `e7e7ac6a2b5f9e9dc8d339ce65d5b053` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15g-c (05/10/2026, conscience n°12)
- blob `449b4cbdc396` (commit `265d95c6c2f1`) · 899 808 o · md5 `e7e7ac6a2b5f9e9dc8d339ce65d5b053` · v6.7.0-L15g-b
- **Motif** : micro L15g-c — prévisualisation. Promu : 899 929 o, md5 `4b5ad28ffb0013594730dd7222947cd0` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15h (05/10/2026, conscience n°12)
- blob `c6778975a118` (commit `7083a09c439f`) · 899 929 o · md5 `4b5ad28ffb0013594730dd7222947cd0` · v6.7.0-L15g-c
- **Motif** : L15h-1 — le type C. Promu : 903 274 o, md5 `a5d6a057018c61a741a518568998a1c7` (bit à bit). Aucune copie reclassée : un retour est sans effet sur les données ; une erreur posée en C par la L15h serait lue par une version antérieure comme un type inconnu (elle n'en crée pas tant que L15h-2 n'a pas tourné, hors celles que Paul pose à la main).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15h-b (05/10/2026, conscience n°12)
- blob `8cc3ae640960` (commit `aa159eefba33`) · 903 274 o · md5 `a5d6a057018c61a741a518568998a1c7` · v6.7.0-L15h
- **Motif** : micro L15h-b — libellés des modes, message. Promu : 903 883 o, md5 `1a154f3810fa5c9a1ba7ca411f3c9a78` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1 (05/10/2026, conscience n°12)
- blob `b9da3eb1b68a` (commit `2e3998e06baf`) · 903 883 o · md5 `1a154f3810fa5c9a1ba7ca411f3c9a78` · v6.7.0-L15h-b
- **Motif** : L15.1b-1 — l'analyse par l'écart. Promu : 941 445 o, md5 `178cbb58dea607d72a363638bffd5f12` (bit à bit). La L15.1b-1 écrit `site/analyses/categories/` et `site/analyses/homophones/` à la première ouverture (objets), et `categorie` dans chaque erreur recopiée : une version antérieure les ignore sans dommage ; `site/analyses/` est à préserver à la purge (manifeste à compléter : dit dans le journal).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1d (06/10/2026, conscience n°12)
- blob `b62b3b90fdfd` (commit `861f62510d3d`) · 941 445 o · md5 `178cbb58dea607d72a363638bffd5f12` · v6.7.0-L15.1b-1
- **Motif** : la chaîne L15h-2 → L15.1b-1c → L15.1b-1d. Promu : 971 626 o, md5 `61a96af80cc1c0b36ed1821e70c034c9` (bit à bit). **Données** : à l'ouverture de chaque dictée, L15h-2 reclasse 25 erreurs L → C (l'état d'avant en corbeille `reclassement-accents_<hhmmss>_<clé>` ; marque `migrations/reclassementC_v1`) ; un retour en arrière laisse ces C (une version antérieure les lit comme un type inconnu : restaurer les copies depuis la corbeille si retour). Les événements `/profil/<clé>/events/` et `site/analyses/` sont des nœuds nouveaux, préservés à la purge, ignorés par une version antérieure.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1e (06/10/2026, conscience n°12)
- blob `dd8312e63157` (commit `ef6604393fa5`) · 971 626 o · md5 `61a96af80cc1c0b36ed1821e70c034c9` · v6.7.0-L15.1b-1d
- **Motif** : micro L15.1b-1e — type C lisible, carte de message. Promu : 973 106 o, md5 `e88a8548182568004563181e9a3a7440` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1f (06/10/2026, conscience n°12)
- blob `ee2d9580e540` (commit `fae9148d430a`) · 973 106 o · md5 `e88a8548182568004563181e9a3a7440` · v6.7.0-L15.1b-1e
- **Motif** : micro L15.1b-1f — temps de recopie réglable. Promu : 974 561 o, md5 `8cec85bf473e77bfc67df73853ee0809` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1g (06/10/2026, conscience n°12)
- blob `4c11b406cbef` (commit `83b9a688e53d`) · 974 561 o · md5 `8cec85bf473e77bfc67df73853ee0809` · v6.7.0-L15.1b-1f
- **Motif** : micro L15.1b-1g — défaut 180 s. Promu : 974 570 o, md5 `f8d2582166554a0e0117ecb25cc36ace` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1h (06/10/2026, conscience n°12)
- blob `cc60417b6af7` (commit `ae61b4fe61e9`) · 974 570 o · md5 `f8d2582166554a0e0117ecb25cc36ace` · v6.7.0-L15.1b-1g
- **Motif** : micro L15k-a — binômes constitués, moitié refusée. Promu : 975 881 o, md5 `df9100990582d1b1d8452bbb7a294408` (bit à bit). Si retour : la tablette se remet à écrire les binômes d'après les connectés.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1i (06/10/2026, conscience n°12)
- blob `cc60417b6af7` (commit `5914255248cb`) · 974 570 o · md5 `f8d2582166554a0e0117ecb25cc36ace` · v6.7.0-L15.1b-1g
- **Motif** : micro L15k-b. Promu : 982 600 o, md5 `666ab5987bb67dd6f95c491630c5a299` (bit à bit). Données : `absentsJour` (nouveau nœud, ignoré par une version antérieure).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1j (06/10/2026, conscience n°12)
- blob `569e1d9e09ff` (commit `4a519611f71e`) · 982 600 o · md5 `666ab5987bb67dd6f95c491630c5a299` · v6.7.0-L15.1b-1i
- **Motif** : micro L15k-c — l'écran B et C. Promu : 986 499 o, md5 `210c7f5cb008d4def856153712e4c48d` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1k (06/10/2026, conscience n°12)
- blob `1b59ac075122` (commit `5da85bef8b9d`) · 986 499 o · md5 `210c7f5cb008d4def856153712e4c48d` · v6.7.0-L15.1b-1j
- **Motif** : micro — toutes les copies en un fichier. Promu : 988 611 o, md5 `a0653a997fadeea0a206c105816bc58d` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1l (06/10/2026, conscience n°12)
- blob `fd3b601d0fbd` (commit `32f7fc0dea85`) · 988 611 o · md5 `a0653a997fadeea0a206c105816bc58d` · v6.7.0-L15.1b-1k
- **Motif** : micro L15k-d — le trait d'union. Promu : 989 974 o, md5 `328fa0a108d97c59954f1120edcc82cf` (bit à bit). **Données** : à l'ouverture de chaque dictée concernée, le reclassement L5 passe les « - » en C (corbeille `reclassement-ponctuation_…` par copie) ; une version antérieure relirait ces C comme des « Acc. » (connus depuis L15h) — sans dommage.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1m (07/10/2026, conscience n°12)
- blob `e66b2caafdae` (commit `76de939832ed`) · 989 974 o · md5 `328fa0a108d97c59954f1120edcc82cf` · v6.7.0-L15.1b-1l
- **Motif** : micro L17-1 bis. Promu : 993 662 o, md5 `ba87c6cc1f8f866039c647044f3e3031` (bit à bit). Données : `correction_dictee/<id>/places/` (nouveau, éphémère).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1n (07/10/2026, conscience n°12)
- blob `e63fdc7dd066` (commit `13ab607d885d`) · 993 662 o · md5 `ba87c6cc1f8f866039c647044f3e3031` · v6.7.0-L15.1b-1m
- **Motif** : micro L17-1 bis-b. Promu : 994 051 o, md5 `379c4ed6475bf53647099c426f0f695b` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1o (07/10/2026, conscience n°12)
- blob `0549133b9ecd` (commit `bb637650d277`) · 994 051 o · md5 `379c4ed6475bf53647099c426f0f695b` · v6.7.0-L15.1b-1n
- **Motif** : micro L17-1 bis-c. Promu : 994 576 o, md5 `f62a397004a9a30bc77e64a1f1b9e442` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1p (07/10/2026, conscience n°12)
- blob `7225421136e3` (commit `206302f5bac4`) · 994 576 o · md5 `f62a397004a9a30bc77e64a1f1b9e442` · v6.7.0-L15.1b-1o
- **Motif** : micro 175. Promu : 996 223 o, md5 `6d07a8d412e656baf33ea16aa6939a29` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L15.1b-1q (07/10/2026, conscience n°12)
- blob `3f0e4cd2c459` (commit `22b866013d8b`) · 996 223 o · md5 `6d07a8d412e656baf33ea16aa6939a29` · v6.7.0-L15.1b-1p
- **Motif** : micro 177. Promu : 997 190 o, md5 `8ae0e16977dc1257fb983855476dc067` (bit à bit).

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L17-1q3 (07/10/2026, conscience n°12)
- blob `1d155e368ec7` (commit `0263d2c6a6e3`) · 997 190 o · md5 `8ae0e16977dc1257fb983855476dc067` · v6.7.0-L15.1b-1q
- **Motif** : la version d'ensemble (L17-1 + micros). Promu : 1 009 469 o, md5 `084deaf433405197a2041b22dc4e7f26` (bit à bit). **Données** : `correction_dictee/<id>/binomes/{paires, origine, seance, partis}` et `places/` (nouveaux) ; une version antérieure les ignorerait (elle relirait `binomes` comme une simple table de paires) — revenir en arrière pendant une séance lancée est à éviter.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 7.7.2 (12/10/2026, conscience n°12)
- blob `8a7e498db4ca` (commit `2287da6be81f`) · 550 571 o · md5 `ecae65624855a1a877708986a8e984e5` · v7.7.1
- **Motif** : la version de secours du 13/10, réparée de ses deux pannes : la correction sur les tablettes (dette n°12 · 198) et le téléphone qui pilote (n°12 · 210) ; deux lignes et la pastille, rien d'autre. Promu : 550 800 o, md5 `3aaf749929863d69e30a36f7bc4ad355`. Banc par le geste : https://github.com/siteflow-io/mjpc-chantier/blob/main/AUDITS/QCM-REPARATION-7.7.2-12-10/README.md
- **Restauration en cas de `BUG`** : le blob `8a7e498db4ca…` → PUT sur `contents/evaluation-qcm.html`, puis bit à bit contre le md5 ci-dessus (la 7.7.1 retrouve ses deux pannes ; aucune donnée ne change de forme).

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.0 (13/10/2026, conscience n°12)
- blob `07f11ffcc65e` (commit `40f1810`) · 550 800 o · md5 `3aaf749929863d69e30a36f7bc4ad355` · v7.7.2
- **Motif** : la 8.0.0, le code de la maquette v9 (branche `code-qcm` du sas à `42e2d974`), sur l'ordre de Paul (13/10, 12:38 : « Je veux que ce soit fait, point. 13h30 dernier délai. »). Promu : 2 021 094 o, md5 `9a5f581453edbf5f7778d4fffb2f8fdd`. Pas de pastille `APP_VERSION` : elle se reconnaît à son md5. Contrôle : https://github.com/siteflow-io/mjpc-chantier/tree/main/AUDITS/CODE-QCM-AUDIT-1321-13-10
- **Restauration en cas de `BUG`** : le blob `07f11ffcc65e…` → PUT sur `contents/evaluation-qcm.html`, puis bit à bit contre `3aaf749929863d69e30a36f7bc4ad355`. **Données** : la 8.0.0 écrit sous `qcm/sessions/<id>` des champs que la 7.7.2 ne lit pas (le déroulé, les lectures, `trouvee`, `bilanAffiche`, la co-évaluation) ; la 7.7.2 les ignore. Revenir en arrière pendant une séance lancée par la 8.0.0 est à éviter : la terminer d'abord.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.1 (15/10/2026, conscience n°12)
- blob `1d88a05aa268` (commit `2c93c3c`) · 2 021 094 o · md5 `9a5f581453edbf5f7778d4fffb2f8fdd` · v8.0.0
- **Motif** : la 8.0.1, la reprise 7 du 13/10 complétée le 15/10 (branche `code-qcm` du sas à `a89453c0`), sur l'ordre de Paul (15/10, 08:17 : « messages pour les exécutants? »). Promu : 2 066 545 o, md5 `054fcca31c7d1028eb0f7487ec4e9c4e`. Pas de pastille `APP_VERSION` : elle se reconnaît à son md5. Contrôle : https://github.com/siteflow-io/mjpc-chantier/tree/main/AUDITS/CODE-QCM-AUDIT-1221-15-10
- **Restauration en cas de `BUG`** : le blob `1d88a05aa268…` → PUT sur `contents/evaluation-qcm.html`, puis bit à bit contre `9a5f581453edbf5f7778d4fffb2f8fdd`. **Données** : la 8.0.1 écrit des champs que la 8.0.0 ne lit pas (`aLire/<id>/autonomie`, `soir/depart`, `lancee.fin` au lancement, `sansChapitre` sur une évaluation) ; la 8.0.0 les ignore, mais elle verra une évaluation « sans chapitre pour l'instant » comme « à compléter ». Revenir en arrière pendant une séance lancée par la 8.0.1 est à éviter : la terminer d'abord.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.2 (16/10/2026, conscience n°12)
- blob `552b5a07ba1f` (commit `d5b0a46`) · 2 066 545 o · md5 `054fcca31c7d1028eb0f7487ec4e9c4e` · v8.0.1
- **Motif** : la 8.0.2, micro de la conscience, le nom des classes à l'écran (branche `code-qcm` du sas à `99a7de1d`), sur l'ordre de Paul (Paul, 16/10, 07:15 : « tu me fais en micro l'affichage du nom des classes (il y avait eu le même problème sur correction dictée, le nom des classes s'affichait en brut) »). Promu : 2 068 524 o, md5 `a1b62f182c9ef189fe73d937490a0478`. Pas de pastille `APP_VERSION` : elle se reconnaît à son md5. Contrôle : https://github.com/siteflow-io/mjpc-chantier/tree/main/AUDITS/CODE-QCM-MICRO-NOM-CLASSES-16-10
- **Restauration en cas de `BUG`** : le blob `552b5a07ba1f…` → PUT sur `contents/evaluation-qcm.html`, puis bit à bit contre `054fcca31c7d1028eb0f7487ec4e9c4e`. **Données** : aucune ; la 8.0.2 n'écrit rien de plus que la 8.0.1 (seul l'affichage du nom des classes change).

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.3 (16/10/2026, conscience n°12)
- blob `94e7818b6572` (commit `23f480d`) · 2 068 524 o · md5 `a1b62f182c9ef189fe73d937490a0478` · v8.0.2
- **Motif** : la 8.0.3, micro de la conscience (branche `code-qcm` du sas à `9faf1e63`), sur l'ordre de Paul (Paul, 16/10, 10:54 : « Le plus logique c'est qu'ils gardent la feuille du voisin pendant toute la correction. […] autant moi dans mon pilotage je dois les voir ! » ; 11:02 : « Voilà. Par ailleurs il me semble que je n'ai pas la main sur le chrono de correction. Il le faut, je dois avoir les options rapides +5 +10 etc. »). Promu : 2 073 600 o, md5 `156a13f0723cab51146e4a1f3339ea6e`. Pas de pastille `APP_VERSION` : elle se reconnaît à son md5. Contrôle : https://github.com/siteflow-io/mjpc-chantier/tree/main/AUDITS/CODE-QCM-MICRO-0803-16-10
- **Restauration en cas de `BUG`** : le blob `94e7818b6572…` → PUT sur `contents/evaluation-qcm.html`, puis bit à bit contre `a1b62f182c9ef189fe73d937490a0478`. **Données** : aucune nouvelle ; la 8.0.3 écrit les mêmes champs (le temps tapé à la lecture s'écrit, comme avant, dans `temps/<question>/reponse` et `deroule/duree`).

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.4 (16/10/2026, conscience n°12)
- blob `5f216f5aaf61` (commit `f3781f2`) · 2 073 600 o · md5 `156a13f0723cab51146e4a1f3339ea6e` · v8.0.3
- **Motif** : la 8.0.4, les corrections du contrôle à froid des micros de la conscience, faites par les exécutants (branche `code-qcm` du sas à `381184d`), sur l'ordre de Paul (Paul, 16/10, 12:09 : « Attends tu me dis que ce ne sont pas les exécutants qui ont codé là ? » ; 12:10 : « Fais moi un message pour que les exécutants contrôlent tes micros » ; 14:56 : « Les deux: rouvrir ET ajouter. »). Promu : 2 075 390 o, md5 `54c0af98864fb7cb31fdfb3dddc3a745`. Verdict de QCM-4 : `eae372cc` (https://github.com/siteflow-io/mjpc-chantier/blob/code-qcm/LIVRAISONS/CODE-QCM/VERDICT.md).
- **Restauration en cas de `BUG`** : le blob `5f216f5aaf61…` → PUT sur `contents/evaluation-qcm.html`, puis bit à bit contre `156a13f0723cab51146e4a1f3339ea6e`. **Données** : aucune nouvelle ; « +n » après le 0 réécrit `deroule/depuis` et `deroule/duree` (QCM-1).



### POINT DE RETOUR — `redaction.html` AVANT 1.3.0-RU (31/10/2026, conscience n°14)
- Avant : 1.2.3-RU, 533 112 o, md5 `bde58bd636a12ea3e6af66474b476e38`, blob `753ebaaec117`, copie au sas `SAUVEGARDES/redaction-1.2.3-RU-avant-1.3.0-2026-10-31.html`. Promu : 1.3.0-RU, 562 942 o, md5 `57d26691c787e78cd016919a037cba76`, commit `380d5c9`, blob `4d43bcd4f6d6`.
- **Restauration en cas de `BUG`** : remettre la copie du sas à la place de `redaction.html`, vérifier l'adresse en ligne bit à bit. **Ce que revenir ferait perdre** : l'écran de recopie et l'avancement des cartes ; les textes recopiés restent au site (`scan.recopie`, `scanRecopie`) ; la 1.2.3 ne les lit pas, et si elle les garde en réécrivant une copie : je ne sais pas, à mesurer avant tout retour.


### POINT DE RETOUR — `redaction.html` AVANT 1.3.1-RU (31/10/2026, conscience n°14)
- Avant : 1.3.0-RU, 562 942 o, md5 `57d26691c787e78cd016919a037cba76`, copie au sas `SAUVEGARDES/redaction-1.3.0-RU-avant-1.3.1-2026-10-31.html`. Promu : 1.3.1-RU, 569 822 o, md5 `831962924855372ad20388b12e131bf2`, commit `110a266`.
- **Restauration en cas de `BUG`** : remettre la copie du sas à la place de `redaction.html`, vérifier l'adresse en ligne bit à bit. Les recopies gardent le même format (1.3.0 les lit) ; seul l'ordre des lignes remis selon la hauteur reste tel quel.


### POINT DE RETOUR — `redaction.html` AVANT 1.3.2-RU (31/10/2026, conscience n°14)
- Avant : 1.3.1-RU, 569 822 o, md5 `831962924855372ad20388b12e131bf2`, copie au sas `SAUVEGARDES/redaction-1.3.1-RU-avant-1.3.2-2026-10-31.html`. Promu : 1.3.2-RU, 577 436 o, md5 `799e6800ecb41a0635a1519cda32406e`, commit `8ff8ab1`.
- **Restauration en cas de `BUG`** : remettre la copie du sas à la place de `redaction.html`, vérifier l'adresse en ligne bit à bit. Les recopies gardent le même format ; le trait de marge (`marge`) et la marque `recale` ajoutés aux pages restent, la 1.3.1 les ignore.


### POINT DE RETOUR — `redaction.html` AVANT 1.3.3-RU (31/10/2026, conscience n°14)
- Avant : 1.3.2-RU, 577 436 o, md5 `799e6800ecb41a0635a1519cda32406e`, copie au sas `SAUVEGARDES/redaction-1.3.2-RU-avant-1.3.3-2026-10-31.html`. Promu : 1.3.3-RU, 580 262 o, md5 `10bde5d9b733fb8be658bcd8c1ed3232`, commit `b9d5c81`.
- **Restauration en cas de `BUG`** : remettre la copie du sas à la place de `redaction.html`, vérifier l'adresse en ligne bit à bit. Aucune donnée nouvelle : seul l'affichage change.


### POINT DE RETOUR — `redaction.html` AVANT 1.3.4-RU (31/10/2026, conscience n°14)
- Avant : 1.3.3-RU, 580 262 o, md5 `10bde5d9b733fb8be658bcd8c1ed3232`, copie au sas `SAUVEGARDES/redaction-1.3.3-RU-avant-1.3.4-2026-10-31.html`. Promu : 1.3.4-RU, 580 848 o, md5 `23f016d759e31656753a21b4efe6a6db`, commit `3b4c31d`.
- **Restauration en cas de `BUG`** : remettre la copie du sas à la place de `redaction.html`, vérifier l'adresse en ligne bit à bit. Aucune donnée nouvelle.


### POINT DE RETOUR — `redaction.html` AVANT 1.4.0-RU (31/10/2026, conscience n°14)
- Avant : 1.3.4-RU, 580 848 o, md5 `23f016d759e31656753a21b4efe6a6db`, copie au sas `SAUVEGARDES/redaction-1.3.4-RU-avant-1.4.0-2026-10-31.html`. Promu : 1.4.0-RU, 591 547 o, md5 `e7089d22921bb73fc3bbe1106e19bf41`, commit `1d90bbb`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. Les champs `corrige`, `corrigeDe`, `corrigeLe` ajoutés aux lignes restent ; la 1.3.4 les ignore.


### POINT DE RETOUR — `redaction.html` AVANT 1.4.1-RU (31/10/2026, conscience n°14)
- Avant : 1.4.0-RU, 591 547 o, md5 `e7089d22921bb73fc3bbe1106e19bf41`, copie au sas `SAUVEGARDES/redaction-1.4.0-RU-avant-1.4.1-2026-10-31.html`. Promu : 1.4.1-RU, 603 803 o, md5 `c0c7e2df186f9b587a084c00a1fc13be`, commit `9755a93`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. **Attention** : une copie passée à la bande a ses fautes d'avant dans `marquesAnciennes` ; la 1.4.0 ne les lit pas là (elles n'y comptent donc plus non plus) ; les fautes de la bande sont des marques ordinaires, lues par la 1.4.0.


### POINT DE RETOUR — `redaction.html` AVANT 1.4.2-RU (31/10/2026, conscience n°14)
- Avant : 1.4.1-RU, 603 803 o, md5 `c0c7e2df186f9b587a084c00a1fc13be`, copie au sas `SAUVEGARDES/redaction-1.4.1-RU-avant-1.4.2-2026-10-31.html`. Promu : 1.4.2-RU, 609 792 o, md5 `966a11eaef3439de03c395863fe0d222`, commit `ff78f75`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. Les marques de la bande replacées par la 1.4.2 gardent leur nouvelle place.


### POINT DE RETOUR — `redaction.html` AVANT 1.4.32-RU (03/11/2026, conscience n°14)
- Avant : 1.4.31-RU, 964 277 o, md5 `5453881b42bd58381e5adfef761d8c72`, copie au sas `SAUVEGARDES/redaction-1.4.31-RU-avant-1.4.32-2026-11-03.html` (commit sas `bdd94988`). Promu : 1.4.32-RU, 968 881 o, md5 `ca7893f8f938cee69c21ae652f646ff4`, commit `e05f72c`, blob `645c333d3e55`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.32 retire du site les pages en double qu'elle a réunies (Franklin : deux, mesuré) et donne une origine à leur feuille : la 1.4.31 relit cela tel quel (la feuille retrouve sa photo par son origine au prochain chargement du paquet).

### POINT DE RETOUR — `redaction.html` AVANT 1.4.31-RU (03/11/2026, conscience n°14)
- Avant : 1.4.30-RU, 956 958 o, md5 `8d209be7b46b7425626f9f5c062acbb5`, copie au sas `SAUVEGARDES/redaction-1.4.30-RU-avant-1.4.31-2026-11-03.html` (commit sas `8ed8af04`). Promu : 1.4.31-RU, 964 277 o, md5 `5453881b42bd58381e5adfef761d8c72`, commit `b739246`, blob `a07911154ae2`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.31 n'ajoute qu'un champ, `config/correctionDetaillee`, que la 1.4.30 ignore : ses fichiers repartent sans « 📝 Ma copie corrigée », et les stickers sur les mêmes mots s'y empilent de nouveau. Des fichiers déjà rendus avec la 1.4.31 gardent tout ce qu'ils contiennent.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.30-RU (03/11/2026, conscience n°14)
- Avant : 1.4.29-RU, 954 555 o, md5 `e089934e71a2e6c02ca940495277835e`, copie au sas `SAUVEGARDES/redaction-1.4.29-RU-avant-1.4.30-2026-11-03.html` (commit sas `098e4be5`). Promu : 1.4.30-RU, 956 958 o, md5 `8d209be7b46b7425626f9f5c062acbb5`, commit `e66149c`, blob `fbdc6a211a86`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.30 n'écrit rien de neuf dans les copies : la 1.4.29 relit tout tel quel (les fautes gardées après la 1.4.30 portent le type contrôlé ; la 1.4.29 les affiche ainsi). Des fichiers des élèves déjà rendus avec la 1.4.30 gardent leurs bons types.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.29-RU (02/11/2026, conscience n°14)
- Avant : 1.4.28-RU, 936 422 o, md5 `bcb30ce932860dd705ea754460fa7490`, copie au sas `SAUVEGARDES/redaction-1.4.28-RU-avant-1.4.29-2026-11-02.html` (commit sas `88113199`). Promu : 1.4.29-RU, 954 555 o, md5 `e089934e71a2e6c02ca940495277835e`, commit `2b7ab42`, blob `166bf0bac522`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.28 lit `config/grille2` et `config/total` tels que la 1.4.29 les a réglés (les points et les seuils restent ceux que Paul a gardés) ; elle ignore `config/noteEleve` : ses fichiers des élèves montrent de nouveau la note.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.28-RU (02/11/2026, conscience n°14)
- Avant : 1.4.27-RU, 910 528 o, md5 `adbb4bec3369579857d2eea60a4e5ec3`, copie au sas `SAUVEGARDES/redaction-1.4.27-RU-avant-1.4.28-2026-11-02.html` (commit sas `3945273b`). Promu : 1.4.28-RU, 936 422 o, md5 `bcb30ce932860dd705ea754460fa7490`, commit `6eb0021`, blob `663f089947ef`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. Les champs ajoutés par la 1.4.28 sont ignorés par la 1.4.27 : `recopie.vu` (ce que l'IA a vu), `recopie.envoi.paras`, `envoi.st`, `envoi.reprise`, `stickersIA.liste[].plusVu`, `remarquesIA.liste[].nouvelle`, `stickers[].avant` (et `v: null` sur un sticker que l'IA ne voit plus : la 1.4.27 le lit comme non décidé). Une feuille retrouvée par son image garde l'origine qu'elle a reçue.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.27-RU (02/11/2026, conscience n°14)
- Avant : 1.4.26-RU, 908 085 o, md5 `b17dbb81a64ea67c8b670ee30674aac3`, copie au sas `SAUVEGARDES/redaction-1.4.26-RU-avant-1.4.27-2026-11-02.html` (commit sas `4943f74c`). Promu : 1.4.27-RU, 910 528 o, md5 `adbb4bec3369579857d2eea60a4e5ec3`, commit `13d7879`, blob `4ce252b64d3d`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.27 écrit chaque copie sous la forme du site (champs triés, `scFb`) : le site la range de même, la 1.4.26 la relit sans changement. Revenir à la 1.4.26 ramène la perte de décisions (l'écho jamais reconnu).

### POINT DE RETOUR — `redaction.html` AVANT 1.4.26-RU (02/11/2026, conscience n°14)
- Avant : 1.4.25-RU, 907 485 o, md5 `26db1bf73adaecad2320bb7866fdd003`, copie au sas `SAUVEGARDES/redaction-1.4.25-RU-avant-1.4.26-2026-11-02.html` (commit sas `afd301d4`). Promu : 1.4.26-RU, 908 085 o, md5 `b17dbb81a64ea67c8b670ee30674aac3`, commit `fa9b122`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.26 ne change que la phrase grise « en-tête de la lettre » de la recopie : rien de nouveau au site.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.25-RU (02/11/2026, conscience n°14)
- Avant : 1.4.24-RU, 907 072 o, md5 `7e2efea4ec829f94c655274ba5ff258d`, copie au sas `SAUVEGARDES/redaction-1.4.24-RU-avant-1.4.25-2026-11-02.html` (commit sas `35f47e22`). Promu : 1.4.25-RU, 907 485 o, md5 `26db1bf73adaecad2320bb7866fdd003`, commit `25715b5`, blob `6f82dd3296d1`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.25 ne change que le pas des flèches dans la bande : rien de nouveau au site.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.24-RU (02/11/2026, conscience n°14)
- Avant : 1.4.20-RU, 870 879 o, md5 `cca2b54a64a3921bfe5403054e8af17c`, copie au sas `SAUVEGARDES/redaction-1.4.20-RU-avant-1.4.24-2026-11-02.html` (commit sas `77173c3b`). Promu : 1.4.24-RU, 907 072 o, md5 `7e2efea4ec829f94c655274ba5ff258d`, commit `0051571`, blob `37fc6a7d0a40`. Les candidates 1.4.21 à 1.4.23 n'ont jamais été en ligne.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.24 ajoute au site : `config/contexteIA` (le contexte donné à l'IA), aux copies `scan/commentaire` (le commentaire général gardé), `scan/recopie/commentaireIA` (sa proposition), `scan/carte` (le pourcentage de la carte, pour l'accueil), aux lignes `par` (le paragraphe posé à la main), aux réussites et remarques `manque` ; la 1.4.20 les ignore. Fait par moi au site avec la mise en ligne (Paul, 14:09 : « Tu l'enlèves de la grille, c'est tout ») : S30 enlevé des deux grilles (`etat: "range"`, `stk_mvy80ps3fiz25u` et `stk_mvyv2x9c9vcueu`) ; pour le remettre : `etat: "valide"`.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.20-RU (02/11/2026, conscience n°14)
- Avant : 1.4.19-RU, 897 875 o, md5 `55c27b0af397b48d2af2b8c6c491fa38`, copie au sas `SAUVEGARDES/redaction-1.4.19-RU-avant-1.4.20-2026-11-02.html` (commit sas `a57a2356`). Promu : 1.4.20-RU, 870 879 o, md5 `cca2b54a64a3921bfe5403054e8af17c`, commit `8d00785`, blob `5938bc546ec2`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.20 ajoute au site deux champs aux pages du paquet, `vueTournee` et `lignesDroites` (une copie de l'appli tournée en vue), et un chemin nouveau, `sauvegardes/redactions/<rédaction>/…` (la sauvegarde JSON quand le paquet est entièrement corrigé) ; la 1.4.19 les ignore (ce qu'elle montre d'une page de l'appli tournée en 1.4.20 n'a pas été mesuré).

### POINT DE RETOUR — `redaction.html` AVANT 1.4.19-RU (01/11/2026, conscience n°14)
- Avant : 1.4.18-RU, 892 358 o, md5 `a1ef513bc9a4a85a3e5d8e8438b9cded`, copie au sas `SAUVEGARDES/redaction-1.4.18-RU-avant-1.4.19-2026-11-01.html`. Promu : 1.4.19-RU, 897 875 o, md5 `55c27b0af397b48d2af2b8c6c491fa38`, commit `e390cbe`, blob `257fe862a182`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.19 ajoute un champ, `recopie.envoi.retour` (un retour arrivé sans la copie), que la 1.4.18 ignore.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.18-RU (01/11/2026, conscience n°14)
- Avant : 1.4.17-RU, 887 813 o, md5 `e01b612c14841e31eaf31f25ee9e2357`, copie au sas `SAUVEGARDES/redaction-1.4.17-RU-avant-1.4.18-2026-11-01.html`. Promu : 1.4.18-RU, 892 358 o, md5 `a1ef513bc9a4a85a3e5d8e8438b9cded`, commit `a5d9854`, blob `232681c5afbd`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.18 n'ajoute aucun champ au site ; le fichier de l'élève lit l'écart des lignes de la recopie, déjà au site.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.17-RU (01/11/2026, conscience n°14)
- Avant : 1.4.15-RU, 773 216 o, md5 `32eba2b6df51bef6c354f60766e3c48c`, copie au sas `SAUVEGARDES/redaction-1.4.15-RU-avant-1.4.17-2026-11-01.html`. Promu : 1.4.17-RU (avec la 1.4.16, jamais mise en ligne seule), 887 813 o, md5 `e01b612c14841e31eaf31f25ee9e2357`, commit `c54472a`, blob `f1f46cff3f3c`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.17 ajoute des champs : la grille des stickers (`config/stickers`, `config/stickersLignes`), les décisions de stickers d'une copie, les marques `forme: "sticker"` (`taille`, `segs`), `recopie.stickersIA` et `recopie.remarquesIA`. **Non mesuré** : la façon dont la 1.4.15 affiche une copie qui porte déjà des marques de stickers ; à mesurer avant tout retour en arrière si des copies ont été corrigées en 1.4.17.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.15-RU (01/11/2026, conscience n°14)
- Avant : 1.4.14-RU, 767 398 o, md5 `33ea71a3588a75e86f979b2536e77a40`, copie au sas `SAUVEGARDES/redaction-1.4.14-RU-avant-1.4.15-2026-11-01.html`. Promu : 1.4.15-RU, 773 216 o, md5 `32eba2b6df51bef6c354f60766e3c48c`, commit `3240b55`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.15 n'ajoute aucun champ ; un cadre raccourci aux poignées garde sa place (`places`, déjà lu par la 1.4.14).

### POINT DE RETOUR — `redaction.html` AVANT 1.4.14-RU (01/11/2026, conscience n°14)
- Avant : 1.4.13-RU, 766 045 o, md5 `5910786e7d3d96522a39c1330614bd35`, copie au sas `SAUVEGARDES/redaction-1.4.13-RU-avant-1.4.14-2026-11-01.html`. Promu : 1.4.14-RU, 767 398 o, md5 `33ea71a3588a75e86f979b2536e77a40`, commit `f8035e2`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.14 n'ajoute aucun champ : seul l'affichage de la bande du haut change.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.13-RU (01/11/2026, conscience n°14)
- Avant : 1.4.12.1-RU, 740 178 o, md5 `8978841959a11829e679c5d3f0dac1f0`, copie au sas `SAUVEGARDES/redaction-1.4.12.1-RU-avant-1.4.13-2026-11-01.html`. Promu : 1.4.13-RU, 766 045 o, md5 `5910786e7d3d96522a39c1330614bd35`, commit `2b04d65`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. Les champs ajoutés par la 1.4.13 sont ignorés par la 1.4.12.1 : `source`, `anciennes`, `remplaceeLe` (pages) ; `absents` (suivi). Un élève marqué absent redevient présent dans la 1.4.12.1 (sa marque reste au site). Une photo remplacée garde sa nouvelle image dans ce navigateur.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.12.1-RU (01/11/2026, conscience n°14)
- Avant : 1.4.12-RU, 738 345 o, md5 `633f7e22fb98ed74adc5ecc4239b22a6`, copie au sas `SAUVEGARDES/redaction-1.4.12-RU-avant-1.4.12.1-2026-11-01.html`. Promu : 1.4.12.1-RU, 740 178 o, md5 `8978841959a11829e679c5d3f0dac1f0`, commit `7f6a8a2`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.12.1 n'ajoute aucun champ ; mais la 1.4.12 rouvre la copie d'un autre élève au clic sur la carte d'un élève sans copie : ne pas la remettre sans le dire à Paul.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.12-RU (01/11/2026, conscience n°14)
- Avant : 1.4.10-RU, 684 342 o, md5 `2c4043460b49e560fac754f3d94ce6e9`, copie au sas `SAUVEGARDES/redaction-1.4.10-RU-avant-1.4.12-2026-11-01.html`. Promu : 1.4.12-RU, 738 345 o, md5 `633f7e22fb98ed74adc5ecc4239b22a6`, commit `ebadd79`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. Les champs ajoutés par la 1.4.12 sont ignorés par la 1.4.10 : `recopie.phrase`, `recopie.refusIA`, `recopie.temps`, `recopie.gestes` (copie) ; `retoucheeLe`, `placesApp` (lignes) ; `bande.oubliee`, `bande.notion` (marques) ; `segs`, `recopie` (marque « etoile » de la phrase) ; `sujetDe` (copie) ; `scanDernier` (suivi). Une faute oubliée par l'IA (clé « mot-n ») reste une marque des scans, comptée par la 1.4.10 ; la phrase qui m'a marqué reste une marque dorée.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.10-RU (31/10/2026, conscience n°14)
- Avant : 1.4.9-RU, 679 353 o, md5 `1490e03e0057ddb7f0b849b43c401c37`, copie au sas `SAUVEGARDES/redaction-1.4.9-RU-avant-1.4.10-2026-10-31.html`. Promu : 1.4.10-RU, 684 342 o, md5 `2c4043460b49e560fac754f3d94ce6e9`, commit `a6ab9fe`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. Les champs ajoutés par la 1.4.10 (`envoiIA`, `corrigeMarque`, `types`, `typesDe` sur les lignes) sont ignorés par la 1.4.9 ; un corrigé chargé en 1.4.10 y reste lisible (texte sans accolades).

### POINT DE RETOUR — `redaction.html` AVANT 1.4.9-RU (31/10/2026, conscience n°14)
- Avant : 1.4.8-RU, 672 914 o, md5 `56d7e40a90d7ba6db07296644a520902`, copie au sas `SAUVEGARDES/redaction-1.4.8-RU-avant-1.4.9-2026-10-31.html`. Promu : 1.4.9-RU, 679 353 o, md5 `1490e03e0057ddb7f0b849b43c401c37`, commit `60bc646`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. Un effacement fait avec la 1.4.9 se reprend depuis la corbeille MJPC (`corbeille/<jour>/nettoyage-ia-et-bande_<heure>`, tout ce qui a été effacé, copie par copie) ou depuis l'export téléchargé.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.8-RU (31/10/2026, conscience n°14)
- Avant : 1.4.7-RU, 671 657 o, md5 `388d837460a309f6b5f34a191821eaf0`, copie au sas `SAUVEGARDES/redaction-1.4.7-RU-avant-1.4.8-2026-10-31.html`. Promu : 1.4.8-RU, 672 914 o, md5 `56d7e40a90d7ba6db07296644a520902`, commit `53b834d`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. La 1.4.8 n'écrit rien de neuf dans les copies.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.7-RU (31/10/2026, conscience n°14)
- Avant : 1.4.6-RU, 669 304 o, md5 `f91e3dd04b709bf4bd9d1e08aa5416aa`, copie au sas `SAUVEGARDES/redaction-1.4.6-RU-avant-1.4.7-2026-10-31.html`. Promu : 1.4.7-RU, 671 657 o, md5 `388d837460a309f6b5f34a191821eaf0`, commit `58ba42a`.
- **Restauration en cas de `BUG`** : ne pas revenir à la 1.4.6 (sa poignée décale l'affichage des lignes) : revenir à la 1.4.5 (`SAUVEGARDES/redaction-1.4.5-RU-avant-1.4.6-2026-10-31.html`), vérifier en ligne bit à bit. Les champs ajoutés par la 1.4.7 (`bandeArret` dans la recopie d'une copie, `bande` dans le suivi) sont ignorés par les versions d'avant.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.6-RU (31/10/2026, conscience n°14)
- Avant : 1.4.5-RU, 664 077 o, md5 `3374bc96af2470137b1d024ec7ad215d`, copie au sas `SAUVEGARDES/redaction-1.4.5-RU-avant-1.4.6-2026-10-31.html`. Promu : 1.4.6-RU, 669 304 o, md5 `f91e3dd04b709bf4bd9d1e08aa5416aa`, commit `24510c9`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. Rien de neuf n'est écrit dans les copies par la 1.4.6 (la position de la poignée est gardée dans le navigateur, `mjpc_rc_partage`) ; une marge trouvée tard reste dans la page de recopie où elle a été trouvée.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.5-RU (31/10/2026, conscience n°14)
- Avant : 1.4.4-RU, 659 164 o, md5 `dc6a2ef8083b9f99b3922c6eea301b01`, copie au sas `SAUVEGARDES/redaction-1.4.4-RU-avant-1.4.5-2026-10-31.html`. Promu : 1.4.5-RU, 664 077 o, md5 `3374bc96af2470137b1d024ec7ad215d`, commit `656a3f6`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. Une copie déjà coupée par la 1.4.5 le reste : la 1.4.4 y verra un arrêt regroupé non décidé là où il y a deux décisions coupées (les deux marques restent sur la copie et comptent) ; pour revenir exactement, il faudrait recouper à la main.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.4-RU (31/10/2026, conscience n°14)
- Avant : 1.4.3-RU, 619 216 o, md5 `ef85d8900be86cdc7257d4f019e300e1`, copie au sas `SAUVEGARDES/redaction-1.4.3-RU-avant-1.4.4-2026-10-31.html`. Promu : 1.4.4-RU, 659 164 o, md5 `dc6a2ef8083b9f99b3922c6eea301b01`, commit `f315b24`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. Le type enregistré sur une faute de la bande (`bande.code`) reste et ne gêne pas la 1.4.3 ; une copie remise à zéro reste remise à zéro (son état d'avant est dans la corbeille MJPC, `corbeille/<jour>/remise-a-zero-copie_<heure>`, et dans l'export JSON téléchargé).

### POINT DE RETOUR — `redaction.html` AVANT 1.4.3-RU (31/10/2026, conscience n°14)
- Avant : 1.4.2-RU, 609 792 o, md5 `966a11eaef3439de03c395863fe0d222`, copie au sas `SAUVEGARDES/redaction-1.4.2-RU-avant-1.4.3-2026-10-31.html`. Promu : 1.4.3-RU, 619 216 o, md5 `ef85d8900be86cdc7257d4f019e300e1`, commit `9693f28`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit. Les champs ajoutés aux lignes (`places`, `recopieCorrigee`) restent ; les textes corrigés par clic droit restent corrigés.

### POINT DE RETOUR — `index.html` AVANT promotion 8.82.0-⑮ (04/11/2026, conscience n°16)
- blob `3b69aab74938` (commit `cf122ac`) · 3 016 971 o · md5 `c21ddbb656b9028cf11b0d70f7b18318` · v8.81.1-⑭-micro
- **Motif** : le lot 1 (359 les 3 DYLAN ; 360 la fenêtre « … joue déjà » ; 361 la participation), sa réparation (« Reprendre » sur un second ordinateur prend la main, rien de perdu ; le tableau ne recule plus ; les états ne se renvoient plus sans fin ; l'espace insécable) et 391 (l'autre ordinateur prévenu après « Lancer celle-ci quand même »).
- **Restauration en cas de `BUG`** : le blob `3b69aab74938` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : les 3 DYLAN reviendraient à la séance 2 ; la fenêtre aux boutons « undefined » ; la participation qui va au premier élève ressemblant ; « Reprendre » qui ne prend pas la main et peut effacer le geste fait juste avant. Rien au hub n'est écrit autrement : la 8.81.1 relit tout.

### POINT DE RETOUR — `index.html` AVANT promotion 8.83.0-⑯ (04/11/2026, conscience n°16)
- blob `69a091117e9c` (commit `4c59b64`) · 3 030 905 o · md5 `1cc2bd6fc7906d4587f48490586731dd` · v8.82.0-⑮
- **Motif** : le lot 2, premiers morceaux (rattraper une heure passée ; l'horloge et le chrono d'une heure rattrapée ou reprise un autre jour ; une seule clé pour une heure reprise le lendemain), 461, 476.
- **Restauration en cas de `BUG`** : le blob `69a091117e9c` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : « ▶ Rattraper cette heure » ; le récit sans horaire d'une heure rattrapée ; l'horloge d'une heure reprise un autre jour. Au hub : une heure rattrapée est rangée sous la clé de sa case (lisible par la 8.82.0) ; son marqueur `rattrapee` (dans `heuresCours`) n'est pas lu par la 8.82.0, qui écrirait son récit avec des horaires.

### POINT DE RETOUR — `index.html` AVANT promotion 8.84.0-⑰ (04/11/2026, conscience n°16)
- blob `423b423ac41d` (commit `bc3c277`) · 3 039 096 o · md5 `a196385663d15975df8176ed5c8c0fba` · v8.83.0-⑯
- **Motif** : le récit dit ce qui s'est passé en classe (C16 512 à 515) : début / milieu / fin d'une heure rattrapée au temps prévu du plan ; « Ce qu'on n'a pas fait cette heure-ci » dans l'ordre du plan ; « En fin d'heure, » retiré ; une heure rattrapée ou reprise un autre jour à l'heure réelle.
- **Restauration en cas de `BUG`** : le blob `423b423ac41d` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : les quatre réglages du récit ; les heures réelles d'une heure rattrapée ou reprise. Au hub : rien de nouveau n'est écrit par la 8.84.0 (les gestes d'une heure rattrapée sont seulement datés à l'heure réelle) ; la 8.83.0 les lit.

### POINT DE RETOUR — `index.html` AVANT promotion 8.85.0-⑱ (04/11/2026, conscience n°16)
- blob `7f546851fe8e` (commit `64e0855`) · 3 041 537 o · md5 `c6b75c7a8a4fd99de7b2d156f6af4944` · v8.84.0-⑰
- **Motif** : le nouveau chrono (rectangle, crans, poignées, réglage sous la diapo, frappe, clignotement) ; « Ce que voit la classe » = la page du tableau dans un cadre.
- **Restauration en cas de `BUG`** : le blob `7f546851fe8e` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : le nouveau chrono et « Ce que voit la classe » en direct. Au hub : rien de nouveau n'est écrit par la 8.85.0 (l'état du minuteur passe d'onglet à onglet et par le canal du tableau déjà là) ; la 8.84.0 relit tout.

### POINT DE RETOUR — `index.html` AVANT promotion 8.86.0-⑲ (05/11/2026, conscience n°16)
- blob `e8eedf658e6e` (commit `32965c7`) · 3 066 818 o · md5 `8c678bd180e5068315975765314b48aa` · v8.85.0-⑱
- **Motif** : la nuit du 04 au 05/11 — relire une autre classe ; la case des initiales ; pas de réponse sans élève ; corriger après l'heure ; la Relecture (diapo en grand, copie pour l'IA, règle des notions) ; le réseau lent ; les numéros d'alors ; le chrono à l'heure du hub ; le récit et le gel (571, 580).
- **Restauration en cas de `BUG`** : le blob `e8eedf658e6e` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : tout ce qui précède. Au hub, ce que la 8.86.0 écrit de nouveau : les corrections de la Relecture (`reponse-corrigee` au journal, déjà connu de la 8.85.0 pour une réponse sans élève) et le résumé de l'heure corrigé (`heures/<clé>/parts`, que rien ne lit) ; `/site/horloge` (écrit, relu, effacé : rien n'y reste). La 8.85.0 relit tout cela sans erreur ; elle ignore les corrections d'une réponse qui avait déjà un élève.

### POINT DE RETOUR — `index.html` AVANT promotion 8.87.0-⑳ (05/11/2026, conscience n°16)
- blob `fd0281793b9e` (commit `4d30679`) · 3 112 270 o · md5 `f5da6abe6ce87298fb669ad7876628fa` · v8.86.0-⑲
- **Motif** : la mise en commun du bilan (Paul, 05/11 09:30-10:39).
- **Restauration en cas de `BUG`** : le blob `fd0281793b9e` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : la diapo « Mise en commun du bilan », Alt + B, les marques, 🅱️, l'attestation automatique. Au hub, ce que la 8.87.0 écrit de nouveau : la diapo `bilan-commun` insérée dans la copie de classe (après « Le bilan », si le bilan n'avait pas encore été montré), ses marques et les coches des points, et au journal `bilan-consignes-montre` / `bilan-consignes-retour`. Comment la 8.86.0 afficherait une copie de classe où la mise en commun est déjà insérée : je ne sais pas (pas mesuré).

### POINT DE RETOUR — `index.html` AVANT promotion 8.88.0-㉑ (05/11/2026, conscience n°16)
- blob `dc244ac63073` (commit `637ef5a`) · 3 136 807 o · md5 `16569d87666acb7fb623a1b2b0e55631` · v8.87.0-⑳
- **Motif** : le tableau en attendant une heure (793, la maquette v3).
- **Restauration en cas de `BUG`** : le blob `dc244ac63073` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : le nouvel écran d'attente du tableau seulement. Au hub : rien de nouveau (l'écran d'attente n'écrit rien ; `/site/cle_vue` comme avant).

### POINT DE RETOUR — `index.html` AVANT promotion 8.89.0-㉒ (06/11/2026, conscience n°16)
- blob `1ac9e85ce718` (commit `ff450c6`) · 3 144 079 o · md5 `0491ac06d716f03f24e2b30f314eed71` · v8.88.0-㉑
- **Motif** : « ▶ Séance suivante dans cette heure » (Paul, 05/11 20:14-22:38).
- **Restauration en cas de `BUG`** : le blob `1ac9e85ce718` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : le bouton et l'enchaînement. Au hub, ce que la 8.89.0 écrit de nouveau : une deuxième trace d'heure sur le même créneau (dans la séance suivante, sous sa séance), la marque « séance faite » sur la trace close par le bouton. Comment la 8.88.0 afficherait une case avec deux traces : la première séance seulement (`edtSeanceDeTrace`, lu dans le code) ; sa reprise prendrait la première trace (la séance close) — pas mesuré.

### POINT DE RETOUR — `index.html` AVANT promotion 8.89.1-㉓ (06/11/2026, conscience n°16)
- blob `3a2b8eba6042` (commit `844a215`) · 3 164 982 o · md5 `5af41f3dd114e294ed9dca37f9c6df36` · v8.89.0-㉒
- **Motif** : le bouton « ▶ Séance suivante dans cette heure » aussi quand la fin de l'heure est ouverte.
- **Restauration en cas de `BUG`** : le blob `3a2b8eba6042` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : le bouton sur le cahier de textes quand la fin de l'heure est ouverte. Au hub : rien de nouveau par rapport à la 8.89.0.

### POINT DE RETOUR — `index.html` AVANT promotion 8.89.2-㉓-micro (06/11/2026, conscience n°16)
- blob `eae83db7e941` (commit `76728d2`) · 3 165 118 o · md5 `ab3edae2ee14383c3f429100e9465ad0` · v8.89.1-㉓
- **Motif** : les absents de l'heure (le micro des absents).
- **Restauration en cas de `BUG`** : le blob `eae83db7e941` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : un absent d'une heure d'avant redeviendrait barré aux heures suivantes de la séance, et le mot aux absents compterait les absents de toute la séance. Au hub : rien de nouveau (la 8.89.2 lit les mêmes segments de l'appel, elle n'écrit rien d'autre).

### POINT DE RETOUR — `index.html` AVANT promotion 8.90.0-㉔ (08/11/2026, conscience n°16)
- blob `587543f54181` (commit `cea34c5`) · 3 165 933 o · md5 `7ad449baaad0807eade4061288c03a86` · v8.89.2-㉓-micro
- **Motif** : le morceau de samedi — les trois travaux du 05/11 (K, P, Q), cinq petites dettes, le récit, l'horloge d'une heure rattrapée ou reprise puis enchaînée (et sa date), la fenêtre « Quelle notion ? » et les noms des notions.
- **Restauration en cas de `BUG`** : le blob `587543f54181` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : « Fermer l'atelier » qui annule le lancement ; la Relecture sans les quatre boutons ; une seule session à la fois sur le tableau ; la garde du gel ; les pages de la mise en commun ; la fiche du papier sans balises ; le prénom corrigé dans la diapo en grand ; l'entête « Diapo null sur 0 » ; le panneau « attesté » ; le récit (repères, « on a continué », verdict, fin d'heure en mode test, compte des questions, compte des présents) ; l'horloge et la date de la séance enchaînée après une heure rattrapée ou reprise ; la fenêtre « Quelle notion ? » et les noms sans code. Au hub : le parcours écrit sur les mêmes chemins permis (K15 : 28 écritures ; en mode test 15, toutes sous `/site/tableau_test`) ; une séance enchaînée après une heure reprise s'écrit désormais sous la date de sa case (avant : sous la date du jour) — revenir ne la déplace pas.

### POINT DE RETOUR — `index.html` AVANT promotion 8.91.0-㉕ (08/11/2026, conscience n°16)
- blob `2cf441d3c1c5` (commit `637c42e`) · 3 199 779 o · md5 `3664da2b06f70e5db7469b60487ca16a` · v8.90.0-㉔
- **Motif** : les boutons de mise en forme (G et S sur la barre du pilotage ; les mêmes boutons, le même ordre, les mêmes infobulles, la même allure au pilotage et dans l'Atelier).
- **Restauration en cas de `BUG`** : le blob `2cf441d3c1c5` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : G et S de nouveau dans la palette « A » au pilotage ; des infobulles différentes aux deux endroits ; les boutons plats sans couleur dans l'Atelier. Au hub : rien de nouveau (les boutons font ce qu'ils faisaient).

### POINT DE RETOUR — `index.html` AVANT promotion 8.91.1-㉖ (08/11/2026, conscience n°16)
- blob `1584159a86ef` (commit `c229efb`) · 3 200 135 o · md5 `38d619d3d034b716bdbe5bfd0781e5ea` · v8.91.0-㉕
- **Motif** : le compte des heures (la case et le pilotage, un seul découpage).
- **Restauration en cas de `BUG`** : le blob `1584159a86ef` → PUT sur `contents/index.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : la case qui dit le même nombre d'heures que le pilotage ; la troisième heure d'une séance (la séance redite finie après 2 heures) ; la séance 9 sans heure vide. Au hub : rien de nouveau.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.5 (08/11/2026, conscience n°14)
- Avant : 8.0.4, 2 075 390 o, md5 `54c0af98864fb7cb31fdfb3dddc3a745`, blob `91d3a552a35a` (commit `13d677e`), copie au sas `SAUVEGARDES/evaluation-qcm-8.0.4-avant-8.0.5-2026-11-08.html`. Promu : 8.0.5, 2104265 o, md5 `12fd1beebd65729ef3fa480f7281b717`, commit `9371574`, blob `0e0e1baa915a`.
- **Restauration en cas de `BUG`** : remettre la copie du sas à la place de `evaluation-qcm.html`, vérifier l'adresse en ligne bit à bit contre `54c0af98…`. **Ce que revenir ferait perdre** : la reprise d'une séance rouverte (une lecture du soir de Paul redeviendrait effaçable), la carte du QCM au portail, le mélange, les « jamais avec » à l'arrivée, l'oubli après l'heure, la corbeille avant import et restauration, l'émoji. **Données** : rien de nouveau au site, sinon la corbeille (`corbeille/qcm-…`) aux gestes d'import et de restauration ; une 8.0.4 relit tout ce qu'écrit la 8.0.5 (`finLe` est ignoré).


### POINT DE RETOUR — `index.html`, `dictee_universelle.html`, `reecriture.html` AVANT promotion 8.91.2-㉗ + dictée 2.6.1 + réécriture 2.4.2 (08/11/2026, conscience n°16)
- `index.html` : blob `0a7ea605f4f9` (commit `5e002ed`) · 3 209 801 o · md5 `48ae8db7902834819b0154264346a88b` · v8.91.1-㉖
- `dictee_universelle.html` : blob `ea4f8a36af53` · 1 997 272 o · md5 `a9020d67543394c5780347aedb484980` · v2.6.0
- `reecriture.html` : blob `e63068398f82` · 275 929 o · md5 `1d9ce172495d8b2a2070c4876866ebd6` · v2.4.1
- **Restauration en cas de `BUG`** : le blob du fichier en cause → PUT sur `contents/<fichier>`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : la vérification sur réseau lent (deux sessions pourraient de nouveau tenir le tableau) ; « Comparaison rapide » qui bloque l'élève ; la marque « raté » qui se perd en correction rapide. Au hub : rien de nouveau.

### POINT DE RETOUR — `index.html` AVANT promotion 8.91.3-㉘ (08/11/2026, conscience n°16)
- blob `99d27acde120` (commit `b8f9795`) · 3 216 541 o · md5 `71603d630a864edba4090dbbd84116f9` · v8.91.2-㉗
- **Restauration en cas de `BUG`** : le blob → PUT sur `contents/index.html`, puis bit à bit contre le md5. **Ce que revenir ferait perdre** : sur « Où en est la classe », le vrai nombre d'élèves et de diapos, le retour depuis la Relecture, la réactivation visible. Au hub : rien de nouveau.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.16 (17/11/2026, conscience n°17-QCM)
- Avant : 8.0.15, 2 312 731 o, md5 `d083b3b06718c6197611cb6addbb9c86`, blob `b999e3a1dacc`, copie au sas `SAUVEGARDES/evaluation-qcm-8.0.15-d083b3b0.html`. Promu : 8.0.16, 2 328 175 o, md5 `afa643a9dcbf194060f713fca3279d97`, commit `20ec191`, blob `1053c3a628da` (sas `code-qcm` = `1be844012`).
- **Ce que revenir ferait perdre** : la reconnexion sur sa propre tablette, la tablette rechargée qui garde ses élèves, l'écoute allégée (les clics perdus reviendraient sous la charge d'une vraie classe), la console en direct au 1er tour, la vue 👁 qui reste ouverte. La 8.0.16 écrit en plus, dans la présence de chaque élève, `eveil` (l'écran gardé allumé) ; qu'une séance jouée en 8.0.16 se relise telle quelle en 8.0.15 n'est pas mesuré.
- **Revenir** : recopier la sauvegarde sur `evaluation-qcm.html`, pousser, vérifier le md5 en ligne.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.15 (16/11/2026, conscience n°17-QCM)
- Avant : 8.0.14, 2 282 378 o, md5 `52d4984bc3eefe19939d9ad39a983ef0`, blob `02d90a442d2e`, copie au sas `SAUVEGARDES/evaluation-qcm-8.0.14-52d4984b.html`. Promu : 8.0.15, 2 312 731 o, md5 `d083b3b06718c6197611cb6addbb9c86`, commit `f22634f`, blob `b999e3a1dacc` (sas `code-qcm` = `feba9daf`).
- **Ce que revenir ferait perdre** : la lecture rapide pendant la pause (plein écran, la classe repliée aux noms avec ⚠, une touche par question, le turbo, le point d'autonomie en étape), les choix multiples écrits chacun entre guillemets, et l'évaluation en deux séances. Une évaluation enregistrée « en deux séances » reste lisible en 8.0.14 (aucun champ nouveau) ; seul son contrôle à l'import la refuserait. Les lectures de pause faites en 8.0.15 sont de la même forme qu'en 8.0.14.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.14 (14/11/2026, conscience n°17-QCM)
- Avant : 8.0.13, 2 269 542 o, md5 `bfa16c9bcc212f583b088502deb3f9d7`, blob `8f82f12f6238` (commit `c322da2`), copie au sas `SAUVEGARDES/evaluation-qcm-8.0.13-bfa16c9b.html`. Promu : 8.0.14, 2 282 378 o, md5 `52d4984bc3eefe19939d9ad39a983ef0`, commit `345a66b`, blob `02d90a442d2e`.
- **Attention avant de revenir** : la 8.0.14 écrit un chemin nouveau, `qcm/evaluations/<id>/publiee`. La 8.0.13 l'ignore : toutes les évaluations, brouillons compris, réapparaissent au lancement. Côté MJPC (9.4.0-㊶), « Lier » continue de cacher celles marquées non publiées. **Ce que revenir ferait perdre** : la case publiée / non publiée, l'enregistrement au fil dans l'éditeur (on retombe sur « rien n'est écrit avant 💾 »), les compétences lues dans les séances quand la fiche du chapitre n'en a pas.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.13 (12/11/2026, conscience n°17-QCM)
- Avant : 8.0.12, 2 265 130 o, md5 `cd9a02c76b319adbb0af41a734d180b2`, blob `afc4af3bdc79` (commit `a90c636`), copie au sas `SAUVEGARDES/evaluation-qcm-8.0.12-cd9a02c7.html`. Promu : 8.0.13, 2 269 542 o, md5 `bfa16c9bcc212f583b088502deb3f9d7`, commit `c322da2`, blob `8f82f12f6238`.
- Revenir est sans risque : mêmes données (`lecturesPause/`) ; la 8.0.12 n'offre simplement plus l'interrupteur.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.12 (12/11/2026, conscience n°17-QCM)
- Avant : 8.0.11, 2 234 592 o, md5 `6e20856be28bcf588481e07ccd772c43`, blob `cb8c67b24d2c` (commit `a6fac12`), copie au sas `SAUVEGARDES/evaluation-qcm-8.0.11-6e20856b.html`. Promu : 8.0.12, 2 265 130 o, md5 `cd9a02c76b319adbb0af41a734d180b2`, commit `a90c636`, blob `afc4af3bdc79`.
- Revenir est sans risque pour les données : la 8.0.12 n'écrit aucun chemin nouveau (mêmes lectures en pause que la 8.0.11, `lecturesPause/`).

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.11 (11/11/2026, conscience n°17-QCM)
- Avant : 8.0.10, 2 196 914 o, md5 `368295a8343ec6192d08d44fdde62a74`, blob `1b7edb66b59e` (commit `723d16b`), copie au sas `SAUVEGARDES/evaluation-qcm-8.0.10-368295a8.html`. Promu : 8.0.11, 2 234 592 o, md5 `6e20856be28bcf588481e07ccd772c43`, commit `a6fac12`, blob `cb8c67b24d2c`.
- **Attention avant de revenir** : la 8.0.10 perd des clics sur une tablette lente (refusés sans rien dire) et compte une réponse arrivée après la fermeture. Les séances écrites par la 8.0.11 restent lisibles par la 8.0.10 (`reponses` inchangé ; `essais/` et `lecturesPause/` sont ignorés).

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.10 (11/11/2026, conscience n°17-QCM)
- Avant : 8.0.9, 2 176 882 o, md5 `ef6aad98f1479402eadeb94ecf0f0317`, blob `7354419713bd` (commit `71c3db6`), copie au sas `SAUVEGARDES/evaluation-qcm-8.0.9-avant-8.0.10-2026-11-11.html`. Promu : 8.0.10, 2 196 914 o, md5 `368295a8343ec6192d08d44fdde62a74`, commit `723d16b`, blob `1b7edb66b59e`.
- **Attention avant de revenir** : la 8.0.9 reprend mal une séance en pause (les tablettes oublient leurs élèves en 15 s, fin de l'heure figée, absences effacées, numéros de tablette décalés). **Ce que revenir ferait perdre** : pas de plan avant l'appel, « 🔓 Ouvrir aux élèves », l'élève mal placé déconnecté avec « … va sur la tablette … », son voisin « … appelle … ! », les ordres nommés, le bouton « Pas là ? » retiré, la reprise corrigée.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.9 (10/11/2026, conscience n°17-QCM)
- Avant : 8.0.8, 2 169 049 o, md5 `de6143e385a3914a97b2e1d6c4275b46`, blob `c7ff364f57b5` (commit `df55100`), copie au sas `SAUVEGARDES/evaluation-qcm-8.0.8-avant-8.0.9-2026-11-10.html`. Promu : 8.0.9, 2 176 882 o, md5 `ef6aad98f1479402eadeb94ecf0f0317`, commit `71c3db6`, blob `7354419713bd`.
- **Restauration en cas de `BUG`** : remettre la copie du sas, vérifier en ligne bit à bit contre `de6143e3…`. **Ce que revenir ferait perdre** : les moitiés interverties à la correction, l'animation, le message et le bouton de confirmation, les ✓ sur la console (les confirmations rangées sous la séance sont ignorées par la 8.0.8).

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.8 (09/11/2026, conscience n°17-QCM)
- Avant : 8.0.7, 2 143 380 o, md5 `b69455ca098571add7ba2afbc7ffba34`, blob `fa2ead41c36f` (commit `ce7d610`), copie au sas `SAUVEGARDES/evaluation-qcm-8.0.7-avant-8.0.8-2026-11-09.html`. Promu : 8.0.8, 2 169 049 o, md5 `de6143e385a3914a97b2e1d6c4275b46`, commit `df55100`, blob `c7ff364f57b5`.
- **Restauration en cas de `BUG`** : remettre la copie du sas à la place de `evaluation-qcm.html`, vérifier l'adresse en ligne bit à bit contre `b69455ca…`. **Ce que revenir ferait perdre** : les vraies durées de Réglages (les mesures restent rangées dans les séances, la 8.0.7 les ignore) ; l'écriture au profil de l'élève à chaque correction ; la vraie heure (la 8.0.7 montre toujours « ⚠️ Attention »).

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.7 (09/11/2026, conscience n°17-QCM)
- Avant : 8.0.6, 2 124 609 o, md5 `43800ee4ffe60a6c80d9c8c1baa8f684`, blob `7038bcde9037` (commit `fd5ecde`), copie au sas `SAUVEGARDES/evaluation-qcm-8.0.6-avant-8.0.7-2026-11-09.html`. Promu : 8.0.7, 2 143 380 o, md5 `b69455ca098571add7ba2afbc7ffba34`, commit `ce7d610`, blob `fa2ead41c36f`.
- **Restauration en cas de `BUG`** : remettre la copie du sas à la place de `evaluation-qcm.html`, vérifier l'adresse en ligne bit à bit contre `43800ee4…`. **Ce que revenir ferait perdre** : « Annuler cette séance » et son écran « ⚠️ Attention » (oublier toute la séance, ou seulement aujourd'hui) ; les chronos visibles sur les deux moitiés de la tablette ; le ✓ orange de « Trouvée au dernier moment » chez le prof ; l'en-tête compté de « 📄 Lire les copies ». La copie « avant ce cours » qu'une reprise faite en 8.0.7 range dans la séance est ignorée par la 8.0.6, sans dommage.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.0.6 (08/11/2026, conscience n°14)
- Avant : 8.0.5, 2 104 265 o, md5 `12fd1beebd65729ef3fa480f7281b717`, blob `0e0e1baa915a` (commit `9371574`), copie au sas `SAUVEGARDES/evaluation-qcm-8.0.5-avant-8.0.6-2026-11-08.html`. Promu : 8.0.6, 2 124 609 o, md5 `43800ee4ffe60a6c80d9c8c1baa8f684`, commit `fd5ecde`, blob `7038bcde9037`.
- **Restauration en cas de `BUG`** : remettre la copie du sas à la place de `evaluation-qcm.html`, vérifier l'adresse en ligne bit à bit contre `12fd1bee…`. **Ce que revenir ferait perdre** : rouvrir plus d'une fois ; l'appel et les binômes refaits à la reprise ; l'absent d'un cours hors de son total ; « Annuler » à l'appel d'une reprise qui effacerait de nouveau toute la séance ; la reprise en mode test ; les chapitres de MJPC (la liste redeviendrait celle des seuls chapitres à compétences, numérotés par leur place). Une évaluation enregistrée en 8.0.6 porte son chapitre sous la forme « <niveau>/<uid> », que la 8.0.5 ne lit pas : elle s'y afficherait sans chapitre.

### POINT DE RETOUR — `index.html` AVANT promotion 8.92.0-㉙ (08/11/2026, conscience n°16)
- blob `4494235c4976` (commit `4b9537f`) · 3 221 546 o · md5 `b990ec612b2dda9499ea415c7d27a417` · v8.91.3-㉘
- **Restauration en cas de `BUG`** : le blob → PUT sur `contents/index.html`, puis bit à bit contre le md5. **Ce que revenir ferait perdre** : « une autre séance… », « réduire » le tableau, la phrase vraie, la page 1 des diapos grisées, le récit sans doublons, la fiche en longue feuille avec défilement et zoom, le zoom des blocs de texte. Au hub : `ficheDefil` et `doc.defil` dans l'état de la scène (ignorés par l'ancienne version) ; le réglage « réduire » gardé sur l'ordinateur de la classe (sans effet pour l'ancienne).

- **09/11/2026 06:19 — 8.93.0-㉚** (prod `b4a7817`, md5 `8682f23c0f144abf6005877299399e89`) · point de retour : **8.92.0-㉙** (prod `47df129`, `index.html` md5 `06d3cbc52f6090d03db29c05aa228acd`) — `git checkout 47df129 -- index.html`.

- **09/11/2026 06:56 — retour à la 8.92.0-㉙** (prod `777d19c`, md5 `06d3cbc52f6090d03db29c05aa228acd`) : la 8.93.0-㉚ cassait lenchaînement
- **09/11/2026 — 8.94.0-㉛** (prod `eba0016`, md5 `001767f27cc58b038eea76c18bcd9177`) · point de retour : **8.93.0-㉚** (prod `65842d3`, md5 `fa171c2d2ca9b6df0809374d4b7b9d37`).

- **09/11/2026 — 8.95.0-㉜** (prod `c1ba487`, md5 `5b6aaa51c9ef360f2ded1f0cd4685486`) · point de retour : **8.94.0-㉛** (prod `0c79ec7`, md5 `001767f27cc58b038eea76c18bcd9177`).

### POINT DE RETOUR — `redaction.html` AVANT 1.4.32.1-micro (10/11/2026, conscience n°14)
- Avant : 1.4.32-RU, md5 `ca7893f8f938cee69c21ae652f646ff4`, blob `645c333d3e55`, copie au sas `SAUVEGARDES/redaction-1.4.32-avant-1.4.32.1-micro-2026-11-10.html`. Revenir ferait perdre : le bouton « ➕ Une page à cette copie » et le don d'une page « blanche » à l'élève choisi.

- **10/11/2026 — retour à la 8.93.0-㉚** (prod `bb17b18`, md5 `fa171c2d2ca9b6df0809374d4b7b9d37`), mot de Paul 08:51 : enregistrements lents ou bloqués en 8.95.0-㉜ (cause non mesurée).

- **10/11/2026 — 8.96.0-㉝** (prod `e50d0db`, md5 `a2cffb6d0bdcfb6d0545fb141daf6888`) · point de retour : **8.93.0-㉚** (prod `24726c8`, md5 `fa171c2d2ca9b6df0809374d4b7b9d37`).

- **10/11/2026 — 8.97.0-㉞** (prod `ea389fc`, md5 `9ca59b74b3b542df01ca6c9e952bcd61`) · point de retour : **8.96.0-㉝** (prod `dff1c0d`, md5 `a2cffb6d0bdcfb6d0545fb141daf6888`).

### POINT DE RETOUR — `redaction.html` AVANT 1.4.32.2-micro (10/11/2026, conscience n°14)
- Avant : 1.4.32.1-micro, md5 `93750c737fd20e59ccb66c67fa137eee`, blob `c4341e158b86`, copie au sas `SAUVEGARDES/redaction-1.4.32.1-avant-1.4.32.2-micro-2026-11-10.html`. Revenir ferait perdre la case « + ajouter une page » et « La donner à … ».

### POINT DE RETOUR — `redaction.html` AVANT 1.4.32.3-micro (10/11/2026, conscience n°14)
- Avant : 1.4.32.2-micro, md5 `50f49cd9898e05c4ab52b87b227bb765`, blob `0876c7183618`, copie au sas `SAUVEGARDES/redaction-1.4.32.2-avant-1.4.32.3-micro-2026-11-10.html`. Revenir ferait perdre l'ajout d'une ancienne photo comme page neuve.

- **8.98.0-㉟** (12/11/2026 07:45, C17, « promeus » de Paul 07:43) — md5 `a06f5e997e08a088f1feda0de63a86c5`, commit prod 5bf4720, sas `samedi/integration` 734686d (assemblé 32cf4922, banc complet `BS-BANC/banc.sh` 22/22). Contenu : BF, BG, BH/BH2/BQ (cahier de textes), BK, BL, BM, BN, BO, BP, BR, BS, BT. Vérifié en ligne bit à bit. **Point de retour : 8.97.0-㉞** (md5 9ca59b74…, commit précédent de `index.html`).

- **8.99.0-㊱** (12/11/2026 14:04, C17, « promeus » de Paul 14:03) — md5 `2047010856a5dd3b340bc5cd4ab2334f`, commit prod 8ce699d, sas `samedi/integration` 84de36a (assemblé 02529973). Contenu : BV (fenêtre quand ça sonne), BX (décompte de 10 s, « Ça a sonné », séance faite qui dit son échec), BU (répétition lente, lectures du lancement en un tour), BW (clic de l'emploi du temps : une seule fenêtre ; emploi du temps abonné à ses heures). Banc complet 23/24 sur b916c21a (bw-edt 11/15 : l'autre onglet ne suit pas — non bloquant, dette ouverte) ; sur 02529973 : bv 26/26, bq 11/11, bt-sonne 13/13, bx 18/18. Vérifié en ligne bit à bit. **Point de retour : 8.98.0-㉟** (md5 a06f5e997e08a088f1feda0de63a86c5, commit 5bf4720).

- **9.0.0-㊲** (12/11/2026 17:10, C17, « promeus » de Paul 17:09) — md5 `fd60a47cbd6ade1b1ab4cda8ce3eebf7`, commit prod 74ef150, sas `samedi/integration` 0b3d27b (assemblé 9c11cb8b). Contenu : BY (les fiches en classe). Banc complet 24/25 (bw-edt autre onglet, dette connue), AQ 74/74, BY 14/14, BX 18/18. Vérifié en ligne bit à bit. **Point de retour : 8.99.0-㊱** (md5 2047010856a5dd3b340bc5cd4ab2334f, commit 8ce699d).

- **9.1.0-㊳** (12/11/2026 22:19, C17, « Promeus » de Paul 22:17) — md5 `70e5c9157a1533f3fcb2dc8d440b418a`, commit prod 9653d06, sas `samedi/integration` 02d6b6f (assemblé 25086f2e). Contenu : BZ (le récit dit tout ce qui est apparu au tableau), CA (Atelier : témoin vrai, pas de diapo générée dans la trame, « Annuler » ne réécrit que la diapo). Banc complet 24/25 (bw-edt, dette connue), BY 14/14, BX 18/18, AW 16/16, AQ 74/74 ; vrai hub inchangé pendant les essais (maj relu avant/après). Vérifié en ligne bit à bit. **Point de retour : 9.0.0-㊲** (md5 fd60a47cbd6ade1b1ab4cda8ce3eebf7, commit 74ef150).

- **9.2.0-㊴** (13/11/2026 16:02, C17, « promeus » de Paul 16:01) — md5 `a8bf7a068de120f79f8cef38c96abc6e`, commit prod feedb67, sas `samedi/integration` 9c3946c (sans CE). Contenu : CB (écrans à jour sans recharger, deux ordinateurs, Fin d'heure hors des activités, curseur normal sur la fiche), CC (la copie de la classe suit l'Atelier pour le non-joué). Banc complet 25/26 (bw-edt, dette connue), BX 18/18, BY 14/14 ; vrai hub inchangé pendant les essais. Vérifié en ligne bit à bit à 16:02:42. **Point de retour : 9.1.0-㊳** (md5 70e5c9157a1533f3fcb2dc8d440b418a, commit 9653d06). Ce que le retour ferait perdre : les écrans qui se mettent à jour seuls, la copie qui suit l'Atelier ; les copies déjà rattrapées par 9.2 resteraient telles quelles (aucune donnée effacée).

- **9.3.0-㊵** (13/11/2026 21:56, C17, « Promeus » de Paul 21:55) — md5 `bef44b5858eec4e7e9d2efb7ccd203a7`, commit prod e57b84e, sas `samedi/integration` f886eca (assemblé 51ba1f09), sondes à jour d739b5d. Contenu : CE (la copie suit l'Atelier pendant l'heure, un seul compte des heures, échéance 6 heures + « Autre date… », 400 « n diapos à reprendre », E2 « Clore » ne réécrit plus la copie) ; CF (le récit de Paul jamais effacé à l'ouverture, `versionsDe` réparé). Banc complet 25/26 (bw-edt connu ; bf-vh, bc, ench-test mis à « à reprendre », même nombre), BX 18/18, BY 14/14 ; vrai hub inchangé. Vérifié en ligne bit à bit à 21:56:40. Copie du chapitre 3e ch1 avant promotion : `/tmp/sauv-tests-9.3/ch1-avant-promo.json` (hors dépôt). **Point de retour : 9.2.0-㊴** (md5 a8bf7a068de120f79f8cef38c96abc6e, commit feedb67) ; le retour remettrait le défaut du récit effacé à l'ouverture.

- **9.4.0-㊶** (14/11/2026 06:55, C17-QCM, « Promeus » de Paul 06:53) — md5 `23d9b5313345f9cdd736dd05544ea336`, commit prod 1396545, sas `samedi/integration` f6490f2b (assemblé 315fdb19). Contenu : CG (la date part vers École Directe avec un travail réécrit ; Relecture copie le travail de son heure ; le récit reprend le texte daté de Paul tel quel ; « de l'heure N » = heure de la décision ; Lier sans QCM `publiee:false` ; `dr_normaliserTrame` retire les fins d'heure sans heure de la trame ; code mort d'`ouvrirFin` retiré). Banc complet 26/26 VERT (bw-edt 15/15) ; sonde CG 41/41, CB 10/10, CC 15/15, CE 23/23, CF vert ; vrai hub inchangé. Bit à bit à 06:55:08. Copies avant promotion : `/tmp/sauv-tests-9.4/` (3e ch1, 4e ch0, hors dépôt). **Point de retour : 9.3.0-㊵** (md5 bef44b5858eec4e7e9d2efb7ccd203a7, commit e57b84e).

- **9.5.0-㊷** (15/11/2026 15:08, C17, « Promeus » de Paul 15:06) — md5 `50b62c6672c39c9ef83d97fade0bca25`, commit prod c5f54c4, sas `samedi/integration` f9e5e6ff (assemblé f97afa2a). Contenu : CI (« À régler » : un seul bouton pour l'instance, le texte exact visible, « Coller la réponse de l'instance » avec aperçu, « ↩ Défaire ce remplissage », le vrai genre du fichier, « ta version » comptée, le contrat des pages HTML repris) ; CH (17 règles CSS mortes retirées, `.fin .debord` gardée). Banc complet 26/26 VERT, sonde CI 49/49, CG 41/41 ; vrai hub inchangé. Bit à bit à 15:08:47. Copies 4e ch0 et ch1 avant promotion : `/tmp/sauv-tests-9.5/` (hors dépôt). **Point de retour : 9.4.0-㊶** (md5 23d9b5313345f9cdd736dd05544ea336, commit 1396545).


- **9.6.0-㊸** (16/11/2026 14:43, C17, « Promeus » de Paul 14:41) — md5 `198a45a624dc3527dd75ecae46b9713f`, commit prod 7f57cef, sas `samedi/integration` a4763a1e (assemblé 7f9a052e). Contenu : CK-A (✍ comme G/S/A, journal et récit des marques, « ↩ H2 » dans l'Atelier, « heure 3 · suite », la coupure qui repart seule, retomber sur son écran après F5, USB ✅/⌛, « Grisé : » retiré, pages dans la colonne, numérotation, frise jour et mois) ; CK-B (« ⇄ Tout lier », texte justifié, chapitre à la corbeille avec ses fiches, « Ranger ses N fiches avec lui », remise à la bonne adresse) ; CL (séance à la corbeille avec ses fiches, « Rien à régler dans ce chapitre. », témoin vrai, CI recalée, copie relue au hub avant la corbeille). Banc 26/26 VERT ; CL 62/62, CK-A 70/70, CK-B 108/108, CI 49/49, CG 41/41, CB, CC, CE, CF verts ; vrai hub inchangé. Bit à bit à 14:43:03. **Point de retour : 9.5.0-㊷** (md5 50b62c6672c39c9ef83d97fade0bca25, commit c5f54c4).

- **9.7.0-㊹** (17/11/2026 06:18, C17, « Promeus » de Paul 06:17) — md5 `cb4a8521e204bae477ee641ab1341c3a`, commit prod 4f89011, sas `samedi/integration` ae3321ed (assemblé a6084315). Contenu : CM (les chapitres suivent seuls par le témoin `/site/structure_maj/<niveau>`, relecture de la structure seule ; redessin à l'écriture faite après « + Séance » et ✕ ; la file des écritures du déroulé, une à la fois par chemin, dans l'ordre ; séance vide sans erreur) ; CK-A correctif (« ↩ » de l'Atelier et du pilote = la liste unique du complément 400). Chaîne une fois : CM 79/79, CL 62/62, CK-A 74/74, CK-B 108/108, CG 41/41, CB, CC, CE, CE5, CF verts, CI 49/49 ; banc 26/26 ; bk seul 3 × 45/45 ; vrai hub inchangé. Bit à bit à 06:18:28. **Point de retour : 9.6.0-㊸** (md5 198a45a624dc3527dd75ecae46b9713f, commit 7f57cef).

- **9.8.0-㊺** (17/11/2026 17:46, C17, « 618 ok » de Paul 17:24) — md5 `d0890c97d69e67c7ede9d27cdfad4f4a`, commit prod b0b2f58, sas `samedi/integration` 16dda439 (assemblé 7169da94). Contenu : CN (l'atelier, la vue papier, Structure et « Mes feuilles » suivent une feuille changée ailleurs ; plus d'écrasement silencieux ; fenêtres à cases à cocher, « Valider » / « Plus tard » ; l'emploi du temps suit une publication) ; CO (récit sans mots collés ; réponse validée en quittant la diapo ; image à droite et diapos filles ; bande noire ; travail à faire un seul texte ; image du chapitre en « ta version » ; bilan traversé non fait ; « Documents de la séance » avec les fiches du chapitre et « Toutes mes fiches… ») ; CQ (15 s par envoi, 20 s par lecture pendant l'heure ; clôture jamais à moitié ; boîte noire). Banc 26/26, sonde-co 20/20, sonde-co-l2 24/24, CQ 55/55. Bit à bit à 17:46:30. **Point de retour : 9.7.0-㊹** (md5 cb4a8521e204bae477ee641ab1341c3a, commit 4f89011).
- **9.9.0-㊻** (17/11/2026 20:50, C17, « promeus » de Paul 20:49) — md5 `e9b960ae32749b4c3ab72935fd0e8d97`, commit prod df41ead, sas `samedi/integration` 7cdea59c (assemblé ba4e6b94). Contenu : CR (617 une page relit le hub avant d'écrire et n'écrase jamais plus récent ; reprise ; « Heure reprise » ; 613 ; 633/634/643 l'Atelier sans marques de classe ; 588 ; ligne sous « ma version » ; fenêtre « Tout est enregistré » juste hub coupé). Banc 26/26, sonde-co 20/20, sonde-co-l2 24/24. Bit à bit à 20:50:36. **Point de retour : 9.8.0-㊺** (md5 d0890c97d69e67c7ede9d27cdfad4f4a, commit b0b2f58).
- **9.10.0-㊼** (18/11/2026 20:54, C17, « Promeus » de Paul 20:53) — md5 `a2e116550b5b84967657f5fc888698bd`, commit prod ac34c01, sas `samedi/integration` ff22aa2cb (assemblé d1329aa9). Contenu : CS (les listes à trou du hub : `dr_repsSures`, `dr_parDiapoRempli` ; l'erreur de lancement n'est plus recouverte). Banc 26/26, sonde-cs 23/23, sonde-co 20/20, sonde-co-l2 24/24. Bit à bit à 20:54:34. **Point de retour : 9.9.0-㊻** (md5 e9b960ae32749b4c3ab72935fd0e8d97, commit df41ead).
- **9.11.0-㊽** (19/11/2026 08:25, C17, « Promeus » de Paul 08:24) — md5 `90f4f5248149359ea17ee32b1c2c1cd7`, commit prod b4912ee, sas `samedi/integration` b6e2836ed (assemblé bbcce546). Contenu : CW (heure glissée sur un créneau libre, liste « Déplacer » le jour même, plus de sélection pendant le glisser), CU (mémoire de la Relecture hors de l'Atelier, titre « Où en est », boîte noire annulée, frappe sans nom), CV (Relecture : miniatures, diapo ouverte, seules diapos jouées). Banc 26/26, sondes cu 30/30, cv 11/11, cw 13/13 · 7/7 · 6/6. Bit à bit à 08:25:20. **Point de retour : 9.10.0-㊼** (md5 a2e116550b5b84967657f5fc888698bd, commit ac34c01).
- **9.12.0-㊾** (19/11/2026 19:44, C18-déroulé, « promeus » de Paul 19:39) — md5 `ee8eaf00e6f4e686452e6fb5aaae186b`, commit prod 096ecda, sas `samedi/integration` ff71d3bc9 (assemblé ffdebb1b). Contenu : CX (« on change de classe » : `dr_changerDeClasse`, la réactivation d'une classe ne s'ouvre plus vide après la Relecture d'une autre). Sondes cx 41/41, cx2 14/14 ; banc 22/34 au compte d'origine, 12 lignes sans données d'origine comparées sur données du 19/11 (pareil). Lu bit à bit sur le site à 19:45. **Point de retour : 9.11.0-㊽** (md5 90f4f5248149359ea17ee32b1c2c1cd7, commit b4912ee).
- **9.13.0-㊿** (20/11/2026 06:48, C18-déroulé, « Promeus » de Paul 06:48) — md5 `63015d08aee182ca1e4937b302263fb4`, commit prod b38b0fd, sas `samedi/integration` a0de8a814 (assemblé 20e3419e). Contenu : DA (annulation après rechargement, gel, « Où en est » qui n'écrit plus, SF3-03, SF3-07, SF3-08). Lu bit à bit à 06:49 ; essayé sur le vrai site, 0 chemin laissé au hub. **Point de retour : 9.12.0-㊾** (md5 ee8eaf00e6f4e686452e6fb5aaae186b, commit 096ecda).

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.1.0 (19/11/2026, conscience n°17-QCM)
- Avant : 8.0.16, 2 328 175 o, md5 `afa643a9dcbf194060f713fca3279d97`, blob `1053c3a628da`, copie au sas `SAUVEGARDES/evaluation-qcm-8.0.16-afa643a9.html`. Promu : 8.1.0, 2 592 370 o, md5 `8ae8bc9004eb30db874d978be9b623f7`, commit `8d3125d`, blob `c8a9ccef7bd7` (sas `code-qcm` = `d954756a8`).
- **Ce que revenir ferait perdre** : tout le nouveau format (étapes, certitude, tablette seule, note construite à la correction, aides par élève, hors temps à compter). Une séance lancée en 8.1.0 est marquée `lancee/nf` et écrit `essais/`, `aides/`, `dispenses/` : la 8.0.16 ne les lit pas. Ne revenir qu'entre deux séances, jamais pendant une séance du nouveau format.
- Revenir : recopier la sauvegarde sur `evaluation-qcm.html`, pousser, vérifier le md5 en ligne `afa643a9`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.1.1 (19/11/2026, C17-QCM)
- Avant : 8.1.0, 2 592 370 o, md5 `8ae8bc9004eb30db874d978be9b623f7`, blob `c8a9ccef7bd7`, copie au sas `SAUVEGARDES/evaluation-qcm-8.1.0-8ae8bc90.html`. Promu : 8.1.1, 2 599 120 o, md5 `8022145351191b743afa0a25865cd285`, commit `35b0ab9`, blob `d0f02ac51ed2` (sas `code-qcm` = `a6d1d2f35`).
- **Ce que revenir ferait perdre** : les textes de l'ancien flux reviendraient devant l'élève et devant Paul (feuille, stylo, « tu n'as plus rien à écrire ») ; la séance sur papier retrouverait ses quatre défauts. Les données écrites sont les mêmes qu'en 8.1.0 : revenir ne casse aucune séance.
- Revenir : recopier la sauvegarde sur `evaluation-qcm.html`, pousser, vérifier le md5 en ligne `8ae8bc90`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.2.0 (20/11/2026, C17-QCM)
- Avant : 8.1.1, md5 `8022145351191b743afa0a25865cd285`, blob `d0f02ac51ed2`, copie au sas `SAUVEGARDES/evaluation-qcm-8.1.1-80221453.html`. Promu : 8.2.0, 2 595 187 o, md5 `7ea38fc2a3c737eaddd12204238a15a0`, commit `2b111c8`, blob `f0097bd69f68` (sas `code-qcm` = `00692bbb9`).
- **Ce que revenir ferait** : les séances d'avant réapparaîtraient (la 8.1.1 réécrit la séance active d'avant) ; les évaluations sans type redeviendraient lançables. La 8.2.0 n'écrit rien de nouveau dans la base : revenir ne casse aucune séance.
- Revenir : recopier la sauvegarde sur `evaluation-qcm.html`, pousser, vérifier le md5 en ligne `80221453`.


### POINT DE RETOUR — `evaluation-qcm.html` AVANT promotion 8.2.1 (21/11/2026, C17-QCM)
- Avant : 8.2.0, md5 `7ea38fc2a3c737eaddd12204238a15a0`, blob `f0097bd69f68`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.0-7ea38fc2.html`. Promu : 8.2.1, 2 627 979 o, md5 `03d5acdd52b5bb59452c7825d50bca66`, commit `b669d5f`, blob `567aae87c5f8` (sas `code-qcm-821` = `99db54331`).
- **Ce que revenir ferait** : tous les défauts de la session fuzzing Q1 reviendraient (« Parti » sur le mauvais élève, « enregistrée » avant le hub, élève sans question noté 0, compétence sans question « 🔴 Maîtrise insuffisante »…) ; une console 8.2.0 qui se ferme pourrait de nouveau recréer des nœuds `lastDisconnect`. La 8.2.1 écrit les réponses dans la même forme : revenir ne casse aucune séance.
- Revenir : recopier la sauvegarde sur `evaluation-qcm.html`, pousser, vérifier le md5 en ligne `7ea38fc2`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT le micro 8.2.1.1 (21/11/2026, C17-QCM)
- Avant : 8.2.1, md5 `03d5acdd52b5bb59452c7825d50bca66`, blob `567aae87c5f8`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.1-03d5acdd.html`. Promu : 8.2.1.1-micro, md5 `624adaec8f2ba5ced97f762c3028aa7f`, commit `3e78055`, blob `02624f52f48d`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.2 (22/11/2026, C17-QCM)
- Avant : 8.2.1.1-micro, md5 `624adaec8f2ba5ced97f762c3028aa7f`, blob `02624f52f48d`, commit `3e78055`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.1.1-micro-624adaec.html`. Promu : 8.2.2, md5 `9e4e93fd2847c430d34d524d8971c319`, blob `d83b3e006941`. Une question typée par la 8.2.2 porte un champ « avant » (ses cases d'origine) : la 8.2.1.1 l'ignore et lit la question comme une question au nouveau format.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT le micro 8.2.2.1 (22/11/2026, C17-QCM)
- Avant : 8.2.2, md5 `9e4e93fd2847c430d34d524d8971c319`, blob `d83b3e006941`, commit `3bf4925`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.2-9e4e93fd.html`. Promu : 8.2.2.1-micro, md5 `e121f2711886cab0331ca000bb5bee7a`, blob `6ad48be1a3be`. Aucune donnée de la base n'est touchée par ce micro.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.4 (23/11/2026, C17-QCM)
- Avant : 8.2.2.1-micro, md5 `e121f2711886cab0331ca000bb5bee7a`, blob `6ad48be1a3be`, commit `4b0b573`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.2.1-micro-e121f271.html`. Promu : 8.2.4, md5 `f5f21d324cc90bac1faf9394cbc9395c`, blob `96d5fc672601`. Données : la 8.2.4 écrit dans l'historique de présence d'une séance un départ marqué (`parti:true`) et une ligne « présent » à l'arrivée d'un retardataire ; la 8.2.2.1 les lit comme des lignes ordinaires de l'historique.
- **Ce que revenir ferait** : « La plus ratée » reviendrait même à 100 % de réussite ; rien d'autre. Le micro n'écrit rien dans la base.
- Revenir : recopier la sauvegarde sur `evaluation-qcm.html`, pousser, vérifier le md5 en ligne `03d5acdd`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.6 (29/11/2026, C17-QCM)
- Avant : 8.2.4, md5 `f5f21d324cc90bac1faf9394cbc9395c`, blob `96d5fc672601`, commit `889cbda`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.4-f5f21d32.html`. Promu : 8.2.6, 2 732 407 o, md5 `56d8b2779a64de65f96a11ab03b7bc21`, blob `53cff4f4ec55`.
- **Ce que revenir ferait** : la liste du menu long ne chercherait plus que par le début, sans tolérer signes ni fautes de frappe ; une réponse « comptée juste » par Paul ne compterait plus (la 8.2.4 ne lit ni `preuves` ni `comptees`, qui resteraient dans la base sans être lues) ; une question « enchaînement » serait notée étape par étape, sans sa règle ; une étape « citation » serait une étape à menu long ordinaire. Rien n'est effacé dans la base.
- Revenir : recopier la sauvegarde sur `evaluation-qcm.html`, pousser, vérifier le md5 en ligne `f5f21d32`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT le micro 8.2.6 (01/12/2026, C17-QCM)
- Avant : 8.2.6, md5 `56d8b2779a64de65f96a11ab03b7bc21`, blob `53cff4f4ec55`, commit `1ba0bc5`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.6-56d8b277.html`. Promu : 8.2.6-micro, 2 733 348 o, md5 `0fb36ca6e4c124990e8cd4f362cb44da`, blob `928f67881594`, commit `cb4c3ad`.
- Revenir : recopier la sauvegarde sur `evaluation-qcm.html`, pousser, vérifier le md5 en ligne `56d8b277`.


### POINT DE RETOUR — `ardoise.html` (02/12/2026)
- Avant : le fichier n'existait pas. Promu : ardoise 1.0, 35 322 o, md5 `d7ee41dfe78ff1fae8c923d7a3bd7c05`, blob `752f5fa331d1`.
- **Ce que revenir ferait** : l'adresse de l'ardoise ne s'ouvrirait plus sur les tablettes. Rien n'est dans la base ; aucune autre page n'est touchée.
- Revenir : retirer `ardoise.html`, pousser.

### POINT DE RETOUR — `ardoise.html` AVANT la 1.0.1 (02/12/2026)
- Avant : 1.0, md5 `d7ee41dfe78ff1fae8c923d7a3bd7c05`, blob `752f5fa331d1`, commit `1bca20f`. Promu : 1.0.1, md5 `01c0fafeba5c167d94d2ea7c15cba136`, blob `080692f6f926`.
- **Ce que revenir ferait** : le « ? » repasserait tout à droite, sous la croix des tablettes. Rien dans la base.
- Revenir : `git show 1bca20f:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne `d7ee41df`.

### POINT DE RETOUR — `ardoise.html` AVANT la 1.1 (02/12/2026)
- Avant : 1.0.1, md5 `01c0fafeba5c167d94d2ea7c15cba136`, blob `080692f6f926`, commit `14cb350`. Promu : 1.1, md5 `fd44270cad7f28a3fbb50b816a0c7a8d`, blob `1d4f0605ac66`.
- **Ce que revenir ferait** : les phrases tapées ne reviendraient plus à la ligne ; les crochets seuls déjà posés sur une tablette seraient perdus (la 1.0.1 ne les connaît pas : elle les écarte à l'ouverture et ne les réécrit pas au geste suivant). Rien dans la base.
- Revenir : `git show 14cb350:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne `01c0fafe`.

### POINT DE RETOUR — `ardoise.html` AVANT la 1.2 (02/12/2026)
- Avant : 1.1, md5 `fd44270cad7f28a3fbb50b816a0c7a8d`, blob `1d4f0605ac66`, commit `44a8e29`. Promu : 1.2, md5 `aa1697aa99bf11ae14531b0c6e6a047e`, blob `ecf91b4dd2f4`.
- **Ce que revenir ferait** : sur les tablettes Android 8.1, « Tout effacer » et l'aide « ? » ne marcheraient plus au toucher, et Annuler défairait deux gestes. Rien dans la base.
- Revenir : `git show 44a8e29:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne `fd44270c`.

### POINTS DE RETOUR — 02/12/2026, les mots du cours (C17-QCM)
- `evaluation-qcm.html` AVANT la 8.2.7 : 8.2.6-micro, md5 `0fb36ca6e4c124990e8cd4f362cb44da`, blob `928f67881594`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.6-micro-0fb36ca6.html`. Promu : 8.2.7, md5 `6860ddf4…`, blob `bdcef63f3b19`, commit `869b3af`.
- `index.html` AVANT la 9.14.0-72 : 9.14.0-71 de C21, md5 `f7924a59eac83616f4bb74a999e53d75`, commit `64a9d16` (la sauvegarde au sas `SAUVEGARDES/index-9.14.0-68-dac7a1bc.html` est la 68, pas la 71 : revenir à la 71 = `git show 64a9d16:index.html`). Promu : 9.14.0-72, md5 `453971a2…`, blob `160bda44a72f`, commit `c07296a`.
- Revenir : recopier le fichier d'avant, pousser, vérifier le md5 en ligne. Les mots du cours restent dans la base (`taxonomie/termes`) : la 8.2.6-micro et la 71 les ignorent.

### POINT DE RETOUR — `ardoise.html` AVANT la 1.3 (04/12/2026)
- Avant : 1.2, md5 `aa1697aa99bf11ae14531b0c6e6a047e`, blob `ecf91b4dd2f4`, commit `1d87d74`. Promu : 1.3, md5 `93cbd369ea948f022362a7f9476cbea6`, blob `45877856ff71`.
- **Ce que revenir ferait** : le trait au doigt redeviendrait plus lent sur les tablettes anciennes. Les ardoises gardées dans les tablettes se relisent pareil (même forme). Rien dans la base.
- Revenir : `git show 1d87d74:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne `aa1697aa`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.8 (05/12/2026, C17-QCM)
- Avant : 8.2.7, md5 `6860ddf459db8d39e113cc0c57ece614`, blob `bdcef63f3b19`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.7-6860ddf4.html`. Promu : 8.2.8, md5 `8cf17aab…`, blob `369ceb3e6506`, commit `ce80ab1`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.9 (05/12/2026, C17-QCM)
- Avant : 8.2.8, md5 `8cf17aab166859abedc4d74500a5c0c7`, blob `369ceb3e6506`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.8-8cf17aab.html`. Promu : 8.2.9, md5 `34fdbc04…`, blob `29537db6d29a`, commit `b544ace`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.10 (05/12/2026, C17-QCM)
- Avant : 8.2.9, md5 `34fdbc0471ce468459fe0ccb7132bb6d`, blob `29537db6d29a`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.9-34fdbc04.html`. Promu : 8.2.10, md5 `498ba2eb…`, blob `30f397c613f2`, commit `35885f3`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.11 (05/12/2026, C17-QCM)
- Avant : 8.2.10, md5 `498ba2ebf6fdf91b21b9f713a2732434`, blob `30f397c613f2`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.10-498ba2eb.html`. Promu : 8.2.11, md5 `bafe077b…`, blob `bde3b934e1fd`, commit `6484d14`.
- Pour retirer l'évaluation des 4e collée le 05/12 : il suffit de supprimer `qcm/evaluations/eval_1796507984142` (aucune séance n'a encore été jouée).

### POINT DE RETOUR — `ardoise.html` AVANT la 1.4 (06/12/2026)
- Avant : 1.3, md5 `93cbd369ea948f022362a7f9476cbea6`, blob `45877856ff71`, commit `8c1a37d`. Promu : 1.4, md5 `2d57a09bf164ec37ceff55d055a17793`, blob `2f235a15732e`.
- **Ce que revenir ferait** : plus de lecture des mots (rien ne s'en sert encore) ; deux crochets côte à côte ne donneraient de nouveau qu'un crochet ; en mode Étiquette, un clic sur un souligné rouvrirait la phrase. Les ardoises gardées dans les tablettes se relisent pareil (une étiquette garde seulement un `sous` en plus, ignoré par la 1.3). Rien dans la base.
- Revenir : `git show 8c1a37d:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne `93cbd369`.

### POINT DE RETOUR — `ardoise.html` AVANT la 1.5 (06/12/2026)
- Avant : 1.4, md5 `2d57a09bf164ec37ceff55d055a17793`, blob `2f235a15732e`, commit `d04a8d4`. Promu : 1.5, md5 `41f3f56dffce3542deb08a59d1fc99cd`, blob `dc446891a3ca`.
- **Ce que revenir ferait** : plus d'outil Flèche ; les flèches déjà posées dans les tablettes seraient écartées à la relecture (type inconnu de la 1.4), le reste de l'ardoise se relit pareil. Rien dans la base.
- Revenir : `git show d04a8d4:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne `2d57a09b`.

### POINT DE RETOUR — `ardoise.html` AVANT la 1.6 (06/12/2026)
- Avant : 1.5, md5 `41f3f56dffce3542deb08a59d1fc99cd`, blob `dc446891a3ca`, commit `1d98a27`. Promu : 1.6, md5 `0317c66ce96fdd022378f156939df586`, blob `d308a65ac604`.
- **Ce que revenir ferait** : les textes tapés en 1.6 reviendraient à l'interligne serré (leur champ `il` est ignoré par la 1.5 : leurs mots remonteraient d'environ 50 px sous leurs crochets) ; plus de point de départ ni de couloirs pour les flèches. Rien dans la base.
- Revenir : `git show 1d98a27:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne `41f3f56d`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.13 (06/12/2026, C17-QCM)
- Avant : 8.2.11, md5 `bafe077bb098cf53ea2b88ce559fe631`, blob `bde3b934e1fd`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.11-bafe077b.html`. Promu : 8.2.13, md5 `85104077…`, blob `61ecb17c807a`, commit `8238046`.

### POINT DE RETOUR — `ardoise.html` AVANT la 1.7 (06/12/2026)
- Avant : 1.6, md5 `0317c66ce96fdd022378f156939df586`, blob `d308a65ac604`, commit `f40d636`. Promu : 1.7, md5 `f0e75c21ceef06ff26690da881df3eb7`, blob `b69acbeac733`.
- **Ce que revenir ferait** : le bouton « Écrire » reviendrait ; les flèches redeviendraient toutes du même bleu (le champ `nu` est ignoré par la 1.6), avec le point de départ sur le mot. Rien dans la base.
- Revenir : `git show f40d636:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne `0317c66c`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.14 (06/12/2026, C17-QCM)
- Avant : 8.2.13, md5 `851040772033adf114fcb928cdf3478d`, blob `61ecb17c807a`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.13-85104077.html`. Promu : 8.2.14, md5 `950d271d…`, blob `2922d3ac6723`, commit `720315c`.

### POINT DE RETOUR — `ardoise.html` AVANT la 1.8 (06/12/2026)
- Avant : 1.7, commit `aca9480`. Promu : 1.8, md5 `5d84cc826b85aec63279f2e23a738fc9`, blob `b50f72da161c`.
- **Ce que revenir ferait** : plus d'aimant ni de pointillés ; les textes tapés en 1.8 reviendraient à l'écart serré (champ `es` ignoré par la 1.7 : leurs mots glisseraient sous leurs marques) ; un souligné avec pointillés serait dessiné plein (la 1.7 ignore le champ `pt`). Rien dans la base.
- Revenir : `git show aca9480:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne.

### POINT DE RETOUR — `ardoise.html` AVANT la 1.9 (06/12/2026)
- Avant : 1.8, md5 `5d84cc826b85aec63279f2e23a738fc9`, blob `b50f72da161c`, commit `c5b20cb`. Promu : 1.9, md5 `22698ce8d520e9a75e07da5982732013`, blob `5048e37a01bc` ; fichier neuf `polices/roboto-latin-400-normal.woff2` (md5 `4279528ce0e7dc28919e6f8ce5f0eaa5`).
- **Ce que revenir ferait** : la police de l'appareil revient (Segoe UI sur l'ordi, Roboto sur les tablettes) ; le fichier de police peut rester, il n'est plus lu. Rien dans la base.
- Revenir : `git show c5b20cb:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne `5d84cc82`.

### POINT DE RETOUR — `ardoise.html` AVANT la 2.0 (08/12/2026)
- Avant : 1.9, md5 `22698ce8d520e9a75e07da5982732013`, blob `5048e37a01bc`, commit `4b81b89`. Promu : 2.0, md5 `3a3b923d7634ac28ff4728b0bb2c86b6`, commit `0de3b9f` (avec MJPC 9.14.0-85).
- **Ce que revenir ferait** : plus de deuxième ligne grise (la bulle noire revient), plus d'écoute de l'appel : les tablettes ne choisissent plus de groupe, ne se figent plus, ne peuvent plus envoyer au tableau. Le pilotage de MJPC continuerait d'écrire l'appel sans que personne l'entende. Rien à défaire dans la base (les nœuds `site/ardoise/…` restent, inoffensifs).
- Revenir : `git show 4b81b89:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne `22698ce8`.

### POINT DE RETOUR — `ardoise.html` AVANT la 2.1 (14/12/2026)
- Avant : 2.0 modifiée par C21 (`ARDOISE_VERSION` 2026-12-08), md5 `b4ae0d7350548d1c67b34fab443167e0`, blob `739b30361b48`, commit `8044c5c`. Promu : 2.1, md5 `fe7fa0b76daad42f367252d4ae2e65e3`, blob `e1c3857c3f13`, commit `fc6dfdc`.
- **Ce que revenir ferait** : la gomme emporte de nouveau la phrase avec la marque ; une phrase neuve se pose de nouveau là où l'élève clique (le clavier peut la cacher). Rien avec MJPC ni dans la base.
- Revenir : `git show 8044c5c:ardoise.html > ardoise.html`, pousser, vérifier le md5 en ligne `b4ae0d73`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.15 (07/12/2026, C17-QCM)
- Avant : 8.2.14, md5 `950d271d5638c28f74a937087a1be212`, blob `2922d3ac6723`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.14-950d271d.html`. Promu : 8.2.15, md5 `a390fe86…`, blob `f3ce89261bee`, commit `1106792`.


### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.16 (07/12/2026 22:04, C17-QCM)
- Avant : 8.2.15, md5 `a390fe867dc5336f0b7db8449cd2ea21`, blob `f3ce89261bee`, commit `1106792`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.15-a390fe86.html`. Promu : 8.2.16, md5 `08ca37e8…`, blob `5b2f08426b5a`.
- **Ce que revenir ferait** : les deux compétences d'autonomie redeviennent « atteintes » d'office ; les bilans repassent sur 20 en dur ; la bonus peut de nouveau dépasser le maximum. Les notes d'investissement et d'autonomie déjà écrites restent dans la base, non lues.
- Revenir : `git show 1106792:evaluation-qcm.html > evaluation-qcm.html`, pousser, vérifier le md5 en ligne `a390fe86`.

### POINT DE RETOUR — `evaluation-qcm.html` AVANT la 8.2.17 (08/12/2026 12:10, C17-QCM)
- Avant : 8.2.16, md5 `08ca37e862f9b2a91a4a3791563314ff`, blob `5b2f08426b5a`, commit `8824ef9`, copie au sas `SAUVEGARDES/evaluation-qcm-8.2.16-08ca37e8.html`. Promu : 8.2.17, md5 `46ccbb9d…`, blob `6b16670f193e`.
- **Ce que revenir ferait** : « étape » redésigne les morceaux de question ; le 🕵️ redevient un texte sans bord. Aucune donnée n'a changé de forme : rien à réparer au hub.
- Revenir : `git show 8824ef9:evaluation-qcm.html > evaluation-qcm.html`, pousser, vérifier le md5 en ligne `08ca37e8`.


### POINT DE RETOUR — `redaction.html` AVANT 1.4.33-RU (08/12/2026 13:25, C20-étude, « Promeus » de Paul)
- Avant : 1.4.32.3-micro, md5 `6fcdf7eaad85c1c73b2eb6ed83492720`, blob `048178cfeaf6`, commit `76a0e85` ; copie au sas `SAUVEGARDES/redaction-1.4.32.3-avant-1.4.33-RU-2026-12-08.html`.
- Après : 1.4.33-RU, md5 `a58639bdb819e42f06a38bba9fa5ba59`, blob `e2b424534692`, commit `fcc7059` ; assemblé par la conscience depuis le sas `c20-dettes-ru-M1` `de957e9` (identique au candidat audité) ; vérifié en ligne bit à bit à 13:27.
- Revenir ferait perdre : la bande au canon de la dictée (arrêt sur chaque faute de l'IA et chaque remarque, types sous la carte, case remplie, B/U/R, deux phrases du pourquoi, « Déjà marqué », une seule Construction, règle unique quand Paul corrige sa recopie), le cadre calé sur les mots entiers, la garde « rien ne s'écrit sans la photo », le bouton « Copier le prompt ». Les copies corrigées sous 1.4.33-RU restent lisibles par 1.4.32.3 (aucune note ne bouge) ; les décisions prises sur les remarques dans la bande, je ne sais pas si 1.4.32.3 les relit toutes : non mesuré.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.34-RU (09/12/2026 15:58, C20-étude, « promeus » de Paul)
- Avant : 1.4.33-RU, md5 `a58639bdb819e42f06a38bba9fa5ba59`, blob `e2b424534692`, commit `fcc7059` ; copie au sas `SAUVEGARDES/redaction-1.4.33-RU-avant-1.4.34-RU-2026-12-09.html`.
- Après : 1.4.34-RU, md5 `7517416e0dd42fdeac2eb6bbbb712239`, blob `f83160a5a9b3`, commit `d5f8a9f` ; assemblé par la conscience depuis le sas `c20-m5-a3` `7e90963` (identique au candidat audité).
- Revenir : remettre la copie du sas à la place de `redaction.html`. Les pages chargées en A3 avec la 1.4.34 gardent leur identité (source.m) ; la 1.4.33 les lit comme des pages A4.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.35-RU (09/12/2026 22:17, C20-étude, « promeus » de Paul)
- Avant : 1.4.34-RU, md5 `7517416e0dd42fdeac2eb6bbbb712239`, blob `f83160a`, commit `d5f8a9f` ; copie au sas `SAUVEGARDES/redaction-1.4.34-RU-avant-1.4.35-RU-2026-12-09.html`.
- Après : 1.4.35-RU, md5 `82913972ecaae4ced0adfc6e9f23c35d`, blob `996feb1c9381`, commit `ba23298` ; assemblé depuis le sas `c20-m5-ronds` `6d8d8d4`.
- Revenir : remettre la copie du sas. Les pages chargées avec la 1.4.35 gardent leurs lignes avec la 1.4.34.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.36-RU (13/12/2026 15:24, C20-étude, « promeus » de Paul)
- Avant : 1.4.35-RU, md5 `82913972ecaae4ced0adfc6e9f23c35d`, blob `996feb1c9381`, commit `ba23298` ; copie au sas `SAUVEGARDES/redaction-1.4.35-RU-avant-1.4.36-RU-2026-12-13.html`. Pas de `etude-de-texte.js`.
- Après : 1.4.36-RU, `redaction.html` md5 `16a8e7d566176ae55d2b844830b9d47f`, `etude-de-texte.js` md5 `b89bc9487b707599d3384d10387f3089`, commit `065c801` ; assemblés depuis le sas `c20-etude` (`5ca8cf5`).
- Revenir : remettre la copie du sas ; `etude-de-texte.js` peut rester (la 1.4.35 ne le charge pas). Un sujet passé en étude garde `config/genre` et `config/etude`, que la 1.4.35 ignore : elle le montre comme une rédaction.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.37-RU (13/12/2026 21:27, C20-étude, « promeus d'avance » de Paul)
- Avant : 1.4.36-RU, md5 `16a8e7d566176ae55d2b844830b9d47f` (`etude-de-texte.js` `b89bc948…`), commit `065c801` ; copie au sas `SAUVEGARDES/redaction-1.4.36-RU-avant-1.4.37-RU-2026-12-13.html`.
- Après : 1.4.37-RU, md5 `8c0ce1ca174144bb62aaeb2341accc09` (`etude-de-texte.js` `bde63bda…`), commit `886aa1a` ; assemblés depuis le sas `c20-p1-paquet` (`1f76749`).
- Revenir : remettre les deux fichiers d'avant ensemble (`git show 065c801:<fichier>`). Les pages déplacées avec la 1.4.37 restent chez leur nouvel élève.

### POINT DE RETOUR — `correction_dictee.html` AVANT promotion 6.7.0-L19 (13/12/2026, conscience C21)
- blob `3b9c4e98719d` (commit `789c8fb7bbb2`) · 1 014 115 o · md5 `a4f2c28329f2020f1afc5d4f09bdd014` · 6.7.0-L18
- **Motif** : l'écran de fin calculé par `computeNote`, la case « Regagner des points », le lancement en 3 étapes — sas `code-dictee-l19` `f0b955a`. Promu : 1 031 634 o, md5 `9a057a6d732988175a924f405041fe87` (commit `91a7f6e4eed0`, blob `5636a8420933`). **Données** : nouvelles clés de `config` (`regain`, `regainDecideLe`), que L18 ignore.
- **Restauration en cas de `BUG`** : le blob `3b9c4e98719d` → remis sur `correction_dictee.html`, puis bit à bit contre le md5 ci-dessus. **Ce que revenir ferait perdre** : l'écran de fin recalcule de nouveau à part (trois chiffres possibles pour une copie) ; plus de case « Regagner des points » (le module tourne toujours) ; le lancement sans étapes ni verrou.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.38-RU (13/12/2026 22:30, C20-étude, « promeus d'avance » de Paul)
- Avant : 1.4.37-RU, `redaction.html` `8c0ce1ca174144bb62aaeb2341accc09`, `etude-de-texte.js` `bde63bda7cd80f5cd3d443dcf0b389d4`, commit `886aa1a` ; copie au sas `SAUVEGARDES/redaction-1.4.37-RU-avant-1.4.38-RU-2026-12-13.html`.
- Après : 1.4.38-RU, `39717e5a…` et `df48a300…`, commit `5c4cb04` ; sas `c20-nuit` (`2fc42c6`).
- Revenir : `git show 886aa1a:redaction.html` et `git show 886aa1a:etude-de-texte.js`, ensemble. Rien n'est écrit au site par cette version.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.39-RU (14/12/2026 01:40, C20-étude)
- Avant : 1.4.38-RU, `39717e5abe03c0debe10f7080369b7b7` et `df48a300628708470c23966f9db5f265`, commit `5c4cb04` ; copie au sas `SAUVEGARDES/redaction-1.4.38-RU-avant-1.4.39-RU-2026-12-14.html`.
- Après : 1.4.39-RU, `1fabb1e6…` et `40610c70…`, commit `556735c`. Revenir : `git show 5c4cb04:<fichier>` pour les deux. Une étude déjà envoyée à l'IA ou corrigée avec la 1.4.39 garde ses données ; la 1.4.38 ne les montre pas.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.40-RU (14/12/2026 02:50, C20-étude)
- Avant : 1.4.39-RU, `1fabb1e672a5b7d3726c0863418c59fd` et `40610c700ee7940e51b7623c67089a06`, commit `556735c` ; copie au sas `SAUVEGARDES/redaction-1.4.39-RU-avant-1.4.40-RU-2026-12-14.html`. Après : 1.4.40-RU, `dc2b66a5…` et `5611e015…`, commit `89df757`. Revenir : `git show 556735c:<fichier>` pour les deux ; « Pas de réponse » (`scan.recopie.sansReponse`) est ignoré par la 1.4.39.

### POINT DE RETOUR — `index.html` AVANT 9.14.0-95 (14/12/2026 07:45, C20-étude)
- Avant : 9.14.0-94, md5 `99fd5422c46144381a66a2999ba2b9a8`, commit `c119225` ; copie au sas `SAUVEGARDES/index-9.14.0-94-avant-9.14.0-95-2026-12-14.html`. Après : 9.14.0-95, `c968582411820a7da26312ffaf7eed71`, commit `8384929`. Revenir : `git show c119225:index.html`. Rien n'est écrit au site par ce changement.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.42-RU (14/12/2026 10:31, C20-étude)
- Avant : 1.4.40-RU, `dc2b66a54aa0305bccc6832261a822dc` et `5611e0158002723b1254d8f4dbd0462f`, commit `89df757` ; copie au sas `SAUVEGARDES/redaction-1.4.40-RU-avant-1.4.42-RU-2026-12-14.html`. Après : 1.4.42-RU, `06dc356f…` et `4ce519ee…`, commit `75b2fcf`. Revenir : `git show 89df757:<fichier>` pour les deux ; `config/contexteEtude` est ignoré par la 1.4.40.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.43-RU (14/12/2026 12:36, C20-étude)
- Avant : 1.4.42-RU, `06dc356f5dee3a9e5160d15c57139a2a` et `4ce519eef938d50c2b73c8e7c764ee65`, commit `75b2fcf` ; copie au sas `SAUVEGARDES/redaction-1.4.42-RU-avant-1.4.43-RU-2026-12-14.html`. Après : 1.4.43-RU, `53fdd657…` et `99a0da32…`, commit `8820fde`. Revenir : `git show 75b2fcf:<fichier>` pour les deux.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.45-RU (14/12/2026 16:07, C20-étude)
- Avant : 1.4.43-RU, `53fdd657db87dc9de57a38da07fd6463` et `99a0da32ebf01065ba5d641da6f8f2d0`, commit `8820fde` ; copies au sas `SAUVEGARDES/redaction-1.4.43-RU.html` et `SAUVEGARDES/etude-de-texte-1.4.43-RU.js`. Après : 1.4.45-RU, `3e0d6af9…` et `83551878…`, commit `e49f870`. Revenir : `git show 8820fde:<fichier>` pour les deux ; un mot rouge laissé dans une recopie reste à sa place, sans accolades, et la 1.4.43 le lit comme du texte.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.46-RU (14/12/2026 17:27, C20-étude)
- Avant : 1.4.45-RU, `3e0d6af9ec25205044a772f024108a10` et `83551878cf0fe4d3273e7b5303546fd4`, commit `e49f870` ; copies au sas `SAUVEGARDES/redaction-1.4.45-RU.html` et `SAUVEGARDES/etude-de-texte-1.4.45-RU.js`. Après : 1.4.46-RU, `524b3d21…` et `e5ea8c88…`, commit `f31997b`. Revenir : `git show e49f870:<fichier>` pour les deux ; une page déjà remise reste remise (c'est la recopie juste), la trace `replacements` est ignorée par la 1.4.45.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.47-RU (14/12/2026 20:16, C20-étude)
- Avant : 1.4.46-RU, `524b3d21…` et `e5ea8c88…`, commit `f31997b` ; copies au sas `SAUVEGARDES/redaction-1.4.46-RU.html` et `SAUVEGARDES/etude-de-texte-1.4.46-RU.js`. Après : 1.4.47-RU, `61649d12…` et `afa847c7…`, commit `d967a3e`. Revenir : `git show f31997b:<fichier>` pour les deux ; les données écrites par PATCH ont la même forme que celles écrites par PUT, la 1.4.46 les lit telles quelles (mais elle revient à la perte à deux fenêtres).

### POINT DE RETOUR — `redaction.html` AVANT 1.4.48-RU (14/12/2026 21:22, C20-étude)
- Avant : 1.4.47-RU, `61649d12f32774eb28c5ebdbcdf4294d` et `afa847c76df4d7a9bdaa067cf7c75011`, commit `d967a3e` ; copies au sas `SAUVEGARDES/redaction-1.4.47-RU.html` et `SAUVEGARDES/etude-de-texte-1.4.47-RU.js`. Après : 1.4.48-RU, `26036595…` et `51fd4017…`, commit `0824752`. Revenir : `git show d967a3e:<fichier>` pour les deux ; rien de neuf n'est écrit au site par la 1.4.48.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.49-RU (17/12/2026 23:55, C20-étude)
- Avant : 1.4.48-RU, `2603659571607b54d2a36333c2ea533a` et `51fd4017202aa35f289afaf041e93ad9`, commit `0824752` ; copies au sas `SAUVEGARDES/redaction-1.4.48-RU.html` et `SAUVEGARDES/etude-de-texte-1.4.48-RU.js`. Après : 1.4.49-RU, `922798be…` et `1d776c3a…`, commit `a425a84`. Revenir : `git show 0824752:<fichier>` pour les deux ; la 1.4.49 n'écrit rien de neuf au site (`rcEncre` ne fait que lire).

### POINT DE RETOUR — `redaction.html` AVANT 1.4.59-RU (27/12/2026 21:34, C20-étude)
- Avant : 1.4.55-RU avec le coffre du 25/12, `7ce49de3e3ae7c5a30b85fd498265f13` et `20a6f2b829e2b48cc14ad0cd4c6d91d4`, commit `34bf7d2` ; copies au sas `SAUVEGARDES/redaction-1.4.55-RU-coffre.html` et `SAUVEGARDES/etude-de-texte-1.4.55-RU.js`. Après : 1.4.59-RU, `efa6fad9…`, `045b6c9f…`, et le fichier neuf `sujets/dnb-blanc-12-2026/image-1.jpg`, commit `67709db`. Revenir : `git show 34bf7d2:redaction.html` et `git show 34bf7d2:etude-de-texte.js` ; l'image peut rester. Données écrites au site par la 1.4.59 et lues par une 1.4.55 sans gêne : `coupe` sur les pages (la 1.4.55 l'ignore, les photos du site ne changent pas), `qVu` sur les lignes, `envoi.com`, les places des mots (`fil`, `filDe`) ; à vérifier copie par copie si l'on revient.

### POINT DE RETOUR — `redaction.html` AVANT 1.4.55-RU (23/12/2026 12:14, C20-étude)
- Avant : 1.4.49-RU, `922798be563f439cb639b8887f79434f` et `1d776c3a167b90e50e2b0d3b68fab7a3`, commit `a425a84` ; copies au sas `SAUVEGARDES/redaction-1.4.49-RU.html` et `SAUVEGARDES/etude-de-texte-1.4.49-RU.js`. Après : 1.4.55-RU, `bf7df21a…` et `20a6f2b8…`, commit `a8a2937`. Revenir : `git show a425a84:<fichier>` pour les deux ; la 1.4.55 n'écrit rien de neuf au site (le placement ne fait que lire l'encre).

### POINT DE RETOUR — `redaction.html` AVANT 1.4.60-RU (29/12/2026 19:00, C20-étude)
- Avant : 1.4.59-RU, `efa6fad99dc79bdb1b5838b804edc6c6`, `045b6c9f4ac7f5a2ebefd902057df865` (etude-de-texte.js) et `66cf38bfcfea2007259f2e7752883cba` (etude_dugain.html), commit `187401b`. Après : 1.4.60-RU, `f68e1da8…`, `4e38f8a0…`, `97ccf0e0…`, commit `d68c1da`. Revenir : `git show 187401b:redaction.html`, `git show 187401b:etude-de-texte.js`, `git show 187401b:etude_dugain.html`, les trois ensemble (la page ferme l'onglet « Étude de texte » si les deux versions diffèrent). Le retour se fait par l'historique de ce dépôt. Aucune donnée écrite au site par la 1.4.60 : le retour est sans effet sur le hub.

### POINT DE RETOUR — l'étude de texte AVANT 1.5.0-RU (31/12/2026 08:42, C20-étude)
- Avant : 1.4.60-RU, `redaction.html` `f68e1da88dee2eee3aaf9f4fc2d300fb`, `etude-de-texte.js` `4e38f8a0a4d7b4eb8ad442e42d428d2a`, commit `bccdcee` ; `parcours-moteur.js`, `parcours.css` et `banque-questions.json` n'existaient pas. Après : 1.5.0-RU, `c0c33457…`, `9af9c587…`, et les trois fichiers neufs, commit `192f443`. Revenir : `git show bccdcee:redaction.html`, `git show bccdcee:etude-de-texte.js`, puis retirer les trois fichiers neufs, en un commit. Les parcours importés et les corrigés écrits au hub restent dans les copies et le sujet : la 1.4.60 les ignore.

### POINT DE RETOUR — l'étude de texte AVANT 1.5.1-RU (31/12/2026 11:37, C20-étude)
- Avant : 1.5.0-RU, `parcours-moteur.js` `d553c75be4124ff45061deff876969a5`, `parcours.css` `c1b5561429f8…`, `etude-de-texte.js` `9af9c587a9cdceef5e0d69afe1933fb6`, `redaction.html` `c0c33457e4bb51ec8ac56c80273628ef`, commit `e28f9c9`. Après : 1.5.1-RU, `5a00a40e…`, `b418ba5d…`, `f8681322…`, `c8c28636…`, commit `f126ffd`. Revenir : `git show e28f9c9:<fichier>` pour les quatre fichiers. Les parcours importés au hub ne dépendent pas de la version : un fichier fabriqué après le retour reprend le moteur de la 1.5.0.

### POINT DE RETOUR — l'étude de texte AVANT 1.5.2-RU (31/12/2026 12:49, C20-étude)
- Avant : 1.5.1-RU, `etude-de-texte.js` `f868132239983c90b7f10af3392ea017`, `redaction.html` `c8c28636b41b841da98c24f792e67496`, commit `41ff761`. Après : 1.5.2-RU, `d2d2b9a9…`, `1592bf46…`, commit `4fbabcb`. Revenir : `git show 41ff761:etude-de-texte.js`, `git show 41ff761:redaction.html`. Les notes de réécriture se recalculent à l'ouverture : revenir fait reperdre 0,5 aux 4 copies des Dylan touchées.

### POINT DE RETOUR — l'étude de texte AVANT 1.6.0-RU (31/12/2026 17:58, C20-étude)
- Avant : 1.5.2-RU, `etude-de-texte.js` `d2d2b9a9de9c0f798fbaf599e7072439`, `redaction.html` `1592bf4648d1deb3d9c9656e15fd7aa7`, `parcours-moteur.js` `5a00a40e…`, `parcours.css` `b418ba5d…`, commit `e7dd65f`. Après : 1.6.0-RU, `cc0fa77a…`, `77eebbbc…`, `7efe14d9…`, `920e01de…`, commit `8692e9e`. Revenir : `git show e7dd65f:<fichier>` pour les quatre fichiers. Les données écrites par la 1.6.0 (`SUJET.etude.mode`, `scan.etude.valorisation`) sont ignorées par la 1.5.2 : revenir rend aux copies la règle de la 1.5.2 (une seule réponse non rédigée sans malus, plafond seulement montré) et retire la valorisation de la note.

### POINT DE RETOUR — « ✍ Recopier » AVANT 1.6.1-RU (01/01/2027 15:15, C20-étude)
- Avant : 1.6.0-RU, `redaction.html` `77eebbbc7e15395d96ae9626c0c05fbe`, `etude-de-texte.js` `cc0fa77ae76abb44b2ba23429d7364c3`, commit `b1875de`. Après : 1.6.1-RU, `380a3690…`, `3e58bb4e…`, commit `ca57cfe`. Revenir : `git show b1875de:redaction.html` et `git show b1875de:etude-de-texte.js`. La clé `mjpc_fil_masque` du navigateur est ignorée par la 1.6.0.
