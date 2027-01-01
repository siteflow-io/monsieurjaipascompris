# OÙ TROUVER QUOI — table d'entrée de l'index des fonctions


## L'EMPLOI DU TEMPS — en ligne depuis le 03/09/2026 (8.73.0)

**Où c'est dans le fichier** : entre les bornes `EDT — début` et `EDT — fin` de `index.html`. **229 fonctions `edt*`**. On y entre par **trois portes seulement** : `edtArriveeProf`, `edtSectionPanneau`, `edtOuvrir`.

**Où c'est au hub** : tout sous **`/site/edt/`** — `calendrier`, `grille`, `creneaux`, `periodes`, `photos`, `reglages`, `decisions`. Deux exceptions nommées, et deux seulement : les **dates de l'année** vivent avec les dates du brevet sous `/site/config/brevetDates`, et les **absents** sous le chemin de la trace de l'heure.

**Ce qu'on cherche le plus souvent :**

| je cherche… | c'est là |
|---|---|
| ce que l'année m'a coûté | `edtTotauxPerdues`, `edtHeurePerdue` — écran « Heures perdues… » |
| pourquoi une heure est comptée perdue | `EDT_MOTIFS` (4 motifs), `edtMotifDe`, `edtMotifEnClair` |
| banaliser une heure | `edtSansSeance`, `edtBlocBanaliser`, `EDT_CATEGORIES` (10 catégories) |
| déplacer, échanger, prendre un créneau | `edtDeplacerVers`, `edtTroisIssues`, `edtEchangerHeures`, `edtEcraserHeure` |
| une heure à replacer | `edtHeuresAReplacer`, `edtReplacerHeure`, `edtPerteSeche` |
| la liste des destinations et ses filtres | `edtCreneauxOu`, `edtDestinationsPour`, `edtQuoiChercher` |
| la vue Année | `edtPeindreAnnee`, `edtAnnee*` — **aucune écriture, elle affiche seulement** |
| les dates de l'année | `edtPoserDateAnnee`, `edtValiderDatesAnnee`, `edtSaisirDateAnnee` |
| la photo du prévu | `edtPhoto`, `edtPhotoAuto`, `edtEcheancesPhoto` |
| l'identité d'un objet | `EDT_FAMILLES` (9 préfixes), `edtPoserIdsObjet`, `edtApparier`, `edtIdMenteur` |
| **toute écriture** | **`edtEcrireArchive`** — la porte unique : elle archive l'état d'avant et **abandonne si l'archivage échoue** |
| la photo d'avant une écriture | `edtPhotoDe` — **prise AVANT toute mutation** |
| la classe d'essai | `edtEnEssai`, `creneauxFictifs` dans le JSON de la grille — **visible au seul mode test, en violet** |

**Les outils, au sas** (`siteflow-io/mjpc-chantier`) : la garde `PONT/EDT/outils/verif_edt.py` — **cinq questions**, dont « l'écriture centrale n'écrit que là où le site l'envoie » et « les consignes du site et les fichiers `prompts/` disent la même chose ». Les bancs : `PONT/EDT/tests/`, **tous rejoués par `banc-tout.mjs`** (32 bancs, 93 repères).

**Ce qu'il faut savoir avant d'y toucher** — les deux trous du lot 2ter : **la banalisation par-dessus une coche** et **les dates de l'année** existaient dans le code, prouvées par des bancs qui **appelaient la fonction**, et **n'étaient atteignables par aucun clic**. **Une fonction sans chemin n'existe pas pour Paul.**

> **Lis ceci AVANT `INDEX-FONCTIONS.md`.** L'index répond aux noms techniques ; cette table répond aux mots
> qu'emploie Paul. Elle existe parce que la conscience n°9 a proposé **trois fois** de créer ce qui existait déjà.
>
> **Règle d'usage** : avant d'écrire une fonction ou de proposer une fonctionnalité, cherche ici. Si tu trouves,
> va lire le code. Si tu ne trouves pas, cherche dans `INDEX-FONCTIONS.md`, puis un synonyme — et seulement
> alors conclus que ça n'existe pas.
>
> Chaque ligne a été **mesurée sur la production** par la conscience n°9 les 24-25/08/2026.
>
> **Un avertissement de méthode, payé cher.** La n°9 a écrit ici que le type `oral` « n'existait pas », sur la foi
> d'une phrase de Paul commençant par « je pense que… ». Vérification faite : **il existe**, c'est un type de
> séance né du chantier 3e. *Une hypothèse de Paul reste une hypothèse tant qu'elle n'est pas mesurée* — et une
> hypothèse écrite dans un index se propage de conscience en conscience.

| Paul dit… | ÇA EXISTE, c'est… | où |
|---|---|---|
| « la fin d'heure », « le T-5 », « décider du sort des activités » | **complet** : appel discret dans le bandeau + modale ; quatre choix (**reporter · donner à la maison · annuler · ne rien donner**), extrait de l'activité, **notions nommées** qui ne seront pas travaillées ; s'ouvre une seule fois | `atT5Appliquer` `atT5Appel` `atT5Modale` `atT5Choix` `atT5Etat` `atT5Reste` `atT5Veille` — site |
| « copier pour École Directe », « mon cahier de textes » | **deux boutons** : « contenu de séance » et « travail à faire », HTML nettoyé | `copierED` — **moteur** |
| « le récit », « ce qu'on a fait aujourd'hui » | **écrit tout seul** : un paragraphe par activité, **seulement ce qui a été montré**, consignes à l'imparfait, citations du surligné, élèves nommés, bilan et travail à faire | `recit` `majVues` `impafait` `connecteur` `citations` — **moteur** |
| « la liasse », « le papier », « à coller dans le cahier » | récit en A4 + chaque fiche **annotée par la classe** | `pap` / rendu papier — **moteur** ; impression : `atImprimer*` — site |
| « le tableau », « la vue projetée » | **page autonome** `?vue=tableau` + **bouton** « Ouvrir la vue tableau » (patron du QCM) ; **elle survit à la déconnexion du pilote** | `sesBootTableau` `sesTabMonter` `sesTabPoll` `sesOuvrirTableau` — site |
| « le téléphone » | QR + pilotage mobile ; **le VIF n'y est PAS encore porté** (dette) | `sesBootTel` `sesTelPeindre` `sesTelGeste` — site |
| « taper les initiales », « la liste qui se réduit », « le VIF » | **existe au pilotage ordi** : champ d'initiales, réduction à chaque lettre, ouverture automatique dès qu'un seul candidat reste, motifs 1/2/3, note, Ctrl+Z, résolution canonique (« TM » trouve « MT ») | `_drVifInstaller` — site |
| « qui a participé », « la participation » | liste cliquable, **trois motifs**, historique par élève, compteurs vert/bleu, correction et suppression | `partAjoute` `ouvrirPart` `histoire` `quiParle` `peintQui` — **moteur** |
| « ce que la classe a vu est enregistré » | **copie au fil de l'eau** vers `deroule_joue/<classe>/ecrans`, débounce 900 ms, à chaque geste en classe | `_drCopieAuto` — site |
| « le temps réel par activité », « le vécu » | mesuré et écrit : début/fin réels, minutes par activité, passages, compétences, décisions du T-5 | `atVecuDemarrer` `atVecuEntrer` `atVecuSortir` `atVecuEcrire` `atVecuAfficher` — site |
| « la trace de l'heure », « heure de tant à tant » | **une trace par heure**, clé `jour_créneau_classe`, écrite **au fil**, reprise si relance dans le même créneau | `_drTraceAuto` `_drCleHeure` `_drCreneauHeure` `_drPaquetHeure` `_drTraceReprendre` — site |
| « reprendre une correction faite en classe dans ma préparation » | **existe** : à la clôture, cases à cocher, **rien n'est repris par défaut**, les modifications restent attachées à la classe | `atDrClotureModale` `atDrModifsDeLaSeance` `atDrReprendre` — site |
| « le texte déborde », « ça part sur l'écran suivant » | **coupure automatique** par moitiés, en cascade : étapes, réponses multiples, **texte d'une réponse unique** (garde l'initiale + marque de suite), texte du bloc, blocs de fiche. **Schéma et image ne se coupent jamais** | `scinde` `degorge` `coupeTexte` `verifDeborde` — **moteur** |
| « le dézoom recolle » | **réabsorption** : étapes concaténées, réponse recollée, `vues` additionnées ; à l'export, refusion pour que l'artifice ne fuie pas dans la donnée | `reabsorbe` `ctxReabs` — moteur ; `_drRefusionner` — site |
| « les diapos fils », « suite 1, suite 2 » | écrans de suite `grp`/`suite`/`frag` ; **jamais d'identité propre** : ils portent celle du père et meurent au dézoom | `scinde` `supprimeSuite` `bornes` — moteur ; `_drVuePere` `_drRangPere` — site |
| « l'identité des écrans » | posée **en un seul point de passage** (patron `idBloc`), jamais dans les 13 fonctions qui créent des écrans | `_drIdentifierEcrans` `_drEidNeuf` `_drEidDuRang` `_drRangDeLEid` — site |
| « le zoom » | cinq crans **en points** : 24 · 32 · 38 · 44 · 52. Il agit sur la **taille de police**, donc le texte se recompose | `zoom` `cale` `calePilote` `PT[]` — moteur |
| « dévoiler », « bit pour bit » | dévoilement bloc à bloc, `rev` et `vues` par bloc ; animation d'arrivée | `devoile` `replie` `pas` `va` `borneRev` `animeArrivees` — moteur |
| « à écrire », « ce que les élèves copient » | encadré pointillé bleu + main qui écrit ; marques posables | `armeMk` `marque` `editeMarque` — moteur |
| « mettre en lumière », « surligner » | mise en lumière d'un bloc + surligneur quatre couleurs | `spot` `stylo` — moteur |
| « le gel » | fige la projection sans figer le pilotage | `gel` — moteur |
| « le chrono » | chronomètre + envoi au tableau | `chrono` `regleChrono` — moteur ; `sesTelChrono` — site |
| « les schémas », « carte mentale, frise, arbre, cycle, tableau » | **cinq formes dessinées en SVG**, avec placement anti-chevauchement — **dans le moteur uniquement** : l'atelier des feuilles ne les a PAS (dette) | `schemaHTML` `carte` `frise` `arbre` `cycle` `grille` `separe` `surface` `dessine` — moteur |
| « injecter un chapitre », « coller le JSON » | inventaire « Ce que tu as déjà / Ce que l'IA apporte » + **quatre voies** : créer · compléter · remplacer · **créer un double** (titre suffixé, décision du 09/08) | `chOuvrir` `chVerifier` `chRendre` `chInjecter` `chInjecterConfirme` `_chSouche` — site |
| « publier », « envoyer » | **deux choses distinctes** : publication de l'onglet dans l'arborescence ≠ envoi depuis l'éditeur. Quatre états à afficher aux deux endroits (doctrine C5, **à vérifier si c'est en place**) | `edPublier*` — site |
| « la clé », « le code prof », « le coffre » | 29 fonctions de sécurité — **corps à ne jamais modifier**, comparés à chaque audit | `secu*` — site |
| « les classes », « la classe test » | gestion, codes élèves, classe test interne | `loadClasses` `cleClasse` `classeTestId` `estClasseTest` `_genererCodesClasse` — site |
| « l'emploi du temps » | huit créneaux 2026-27 : 08:00-08:55 · 08:57-09:52 · 10:07-11:02 · 11:04-11:59 · 13:00-13:55 · 13:57-14:52 · 15:07-16:02 · 16:04-16:59 | `AT_EDT` — site |

| « oral », « récitation » | **EXISTE** : `{id:'oral', libelle:'Oral et récitation'}` — **type de SÉANCE**, né du chantier chapitre 3e (récitation coévaluée), tranché par Paul, ajouté en 8.59.5. Les huit types : intro_image · etude_texte · notions · dictee_reecriture · atelier_ecriture · remediation · **oral** · tache_finale | `CH_TYPES_SEANCE` `chVocabulaireTypes` — site |
| « les kinds », « les outils d'un item » | `doc` · `dictee` · `reecriture` · `analyse_logique` · `qcm` · `tache` · `diaporama` | `CH_KINDS` — site |

## CE QUI N'EXISTE PAS — vérifié, ne cherche pas
| Paul en parle | état réel |
|---|---|
| **le bloc bilan** (l'acte de clôture de la séance, avec sa coche) | **n'existe ni au prompt ni au moteur.** Le prompt ne connaît que cinq types de blocs : consigne, question, fiche, schéma, image. Le cadrage du 19/08 le décide pourtant. **À créer.** |
| **les schémas, frises, cartes mentales dans les FEUILLES** | l'atelier n'a qu'une composante `schema` = **rectangle vide à hauteur réglable**. Le vrai rendu à cinq formes est dans le moteur du déroulé, jamais porté aux feuilles |
| **le VIF au téléphone** | existe au pilotage ordi, pas au mobile |
| **le T-5 au téléphone** | zéro mention dans tout le rendu mobile |
| **le profil de classe** | la matière est au hub (`deroule_joue/<classe>` : copies, `part`, `scene`, `vecu`), **rien ne la lit** |
| **le profil élève** | le nœud `mjpcProfils` existe et est alimenté ; **jamais lu** |
| **le temps réel** | interrogation toutes les 900 ms, pas d'écoute — décision de Paul du 23/08, jamais faite |
| **la version visible sur le tableau et le téléphone** | la pastille est un enfant du corps de page, **masqué par ces vues** |

## AJOUTS DU 25/08/2026 (conscience n°10, après les promotions 8.67.1 · 8.68.0 · 8.69.0) — mesurés sur la production
| les mots de Paul | ce qui existe, où | pour la classe (mots de Paul) |
|---|---|---|
| « le T-5 nomme les notions » | `atTaxoLibelle` résout par `chIdsTaxo` (notions + compétences + transversales) ; `chChargerTaxo` au passage en régime classe (8.67.1) | la modale de fin d'heure dit « Décrire une image fixe ou mobile », plus `litt-036` |
| « le tableau distant saute d'une diapo » | la copie jouée naît identifiée : `_drIdentifierEcrans(_ecrans)` dans `atDrJouer` (8.68.0) ; le mur résout `eid` | « les élèves voient une autre activité que celle dont je leur parle » — plus jamais |
| « le zoom doit se transmettre » | la scène porte `iz` + ratio du pilote ; le mur se découpe dans une boîte à ce ratio (`_sesTabBoite`, `_sesTabComposer`, `_drMorceauDuDevoilement`) (8.69.0) | « le zoom sert pour la classe, pas pour moi… sinon il ne sert à rien » |
| « le téléphone est une télécommande de zoom » | la réglette du moteur reprise au téléphone (`sesTelCran`, `sesTelMajCran`), branchée sur la scène, jamais sur `W.zoom()` | « je suis au fond de la classe… je vois le tableau comme les élèves » |
| « deux réglettes » | le dernier geste gagne, sans oscillation (`sesAppliquer`) | — |
| « rien ne déborde » (Win+K, étape unique longue) | filet « ce qui est projeté tient » sur la fenêtre locale ; enveloppe de `scinde` : une étape ou un énoncé long se coupe en fragment `suiteEt`/`suiteQ`, recollé au dézoom et à l'export (`_drRecollerEtapes`) — moteur intact | « je ne promeus pas sur dette » |
| « le mur montre un autre morceau que moi » · « les étapes dévoilées se revoilent » | la scène porte le dévoilement du GROUPE entier (`_drVueGroupe`), la position déclarée (`pos`), la boîte de l'émetteur (`bw`) ; le mur suit la position quand la source en a une (8.70.0) | « exactement le morceau que j'ai sous les yeux » ; rien de dévoilé ne se revoile |
| « la réglette est très difficile à piloter au doigt » | au téléphone : deux boutons − / + (`sesTelCranPas`), cran affiché, butées 1 et 5 (8.70.0) | « remplace la réglette par - et + » |
| **dette connue du moteur (8.70.0)** | au cran 5, en montant cran par cran, la découpe du mur peut différer d'un morceau du pilote (`zoom()` ne recolle qu'au dézoom) — aller directement au cran voulu l'évite ; LOT G | « s'il faut refaire le moteur, il faut » |

**Ce qui n'existe toujours pas (mis à jour)** : le VIF au téléphone · le T-5 au téléphone · la version visible sur tableau et téléphone · la vue emploi du temps · le profil de classe (et le récit rangé dans la trace de l'heure) · le profil élève · le bloc bilan · l'absence saisie en classe · le temps réel (sondage 900 ms). Registre : `MJPC6-DETTES.md`.

## AJOUTS DU 08/09/2026 (conscience n°12) — REFONTE DU DÉROULÉ : où sont les choses, rien n'est promu

**Le chantier** : cadrage en cours, dans la conversation, tour par tour ; le transcript mot pour mot est au sas `TRANSCRIPTS/C12/TRANSCRIPT-C12.md`, ses pièces dans `TRANSCRIPTS/C12/pieces/` (préfixe `Tn-` = tour n).

| je cherche… | c'est là |
|---|---|
| la passation C11 → C12 dans la version que Paul a lue | sas `TRANSCRIPTS/C12/pieces/T1-PASSATION-C11-C12-version-lue-par-Paul.md` (celle de `TRANSCRIPTS/C11/` est la version fausse, `n°11 · 93`) |
| le bug de l'éditeur, vu par le geste | pièces `T3-edit.mjs`, `T3-edit-journal.txt`, captures `T3-e01-*`, `T3-e04-*` ; registre n°12 · 03 |
| le lancement depuis l'emploi du temps qui ne montre pas le pilotage | pièces `T5-*` ; registre n°12 · 05 |
| les maquettes | figées : `T7-*` (v1), `T8-*` (v2), `T9b-*` (v3) ; manipulables : `T10-*` (v4), `T14-*` (v5, garde), `T16-*` (v6, relecture), `T17-*` (v7, relecture en onglet), `T18-*` (v8, tient dans la fenêtre) — chaque manipulable a son gabarit (`*-template.html`), son générateur (`gen-*.py`, données du hub simulé `PONT/EDT/tests/hub/`) et son banc (`*.mjs`) |
| l'inventaire complet du moteur et du pont (ce qui existe aujourd'hui) | pièces `T31-inventaire-moteur.txt` (157 fonctions, interface, raccourcis) et `T31-inventaire-pont.txt` (130 fonctions) |
| les cadrages du 25/08 toujours valables (temps, intégration) | sas `DEROULE/CADRAGE-TEMPS.md`, `DEROULE/CADRAGE-INTEGRATION.md` |
| les décisions de Paul et les dettes de ce chantier | registre `docs/MJPC6-DETTES.md`, section G (n°12 · 01 à 13) |
| comment charger la page dans un navigateur sans rien écrire | les bancs `Tn-*.mjs` : Chromium du conteneur + Playwright, faux hub par `addInitScript`, `route` qui coupe tout ce qui n'est pas `file:` |

**Ce qui n'existe pas — vérifié le 07-08/09** : aucune branche ni dossier du LOT G (le moteur `AT_DR_B64` est identique au 25/08, md5 `2ba70f9ef8aacb6f81962ea4e1b62944`) ; aucune heure jouée dans le hub réel (`deroule_joue` vide partout) ; aucune app d'entraînement perso des élèves ; aucun cockpit prof ; aucun document de cadrage de la base saine déposé (il s'écrit dans la conversation d'abord).

## AJOUTS DU 12/09/2026 (conscience n°12) — les cadrages de la base saine sont au sas

| je cherche… | c'est là |
|---|---|
| **le cadrage de la classe** (tableau, gel, gardes, journal, mise en commun, pages, heures et bilan, travail à faire et décisions, immuabilité, clic droit, notes, commentaires, appel) | sas `DEROULE/CADRAGE-1-LA-CLASSE.md` — règles numérotées, à citer dans le mandat et les bancs |
| **le cadrage de la relecture** (le récit, « ce qui s'est passé », les notes versées, le travail à faire en entier, les prénoms, l'échéance) | sas `DEROULE/CADRAGE-2-LA-RELECTURE.md` |
| **le cadrage des notions** (apprendre, coût et alertes, notion imprévue, créer une notion, garde Éduscol, compléter / réécrire) | sas `DEROULE/CADRAGE-3-LES-NOTIONS.md` |
| les versions de ces cadrages telles que Paul les a lues avant dépôt | pièces `T43-`, `T48-`, `T76-` du transcript C12 |
| la maquette v9a.1 (l'heure), manipulable | pièces `T45-maquette-pilotage-ordi-v9a1-manipulable.html`, gabarit `T45-v9a-template.html`, générateur `T45-gen-v9a1.py`, bancs `T44-test-v9a.mjs`, `T44-bancs2-v9a.mjs` |
| ce que Paul a dit fin août sur le report (fin de séance, pas fin d'heure) | transcript C10, L4406 et L4854 |
| ce que le site sait de la taxonomie et de sa création de notions | `index.html` L2160-2556 (éditeur M8bis) ; l'audit Éduscol `docs/MJPC6-audit-eduscol.md` ; le journal du 02/08 (M-TAXO-LIT) |
| les préalables à mandater à part | registre n°12 · 18 (les attendus au hub ; le volet littérature) |

## AJOUTS DU 15/09/2026 (conscience n°12) — le cadrage est complet

| je cherche… | c'est là |
|---|---|
| **le cadrage de la préparation** (l'écran, les objets et leurs gardes, texte, page, vidéo, documents, le prompt d'injection, le mode d'emploi) | sas `DEROULE/CADRAGE-4-LA-PREPARATION.md` |
| le cadrage vérifié contre l'existant, joué, section par section (✔ / ✘ / ∅) | pièce `T81-RAPPORT-cadrage-contre-existant-corrige.md` ; bancs `T80-existant*.mjs`, `T81-existant3.mjs`, `T83-blocs.mjs`, `T79-vif.mjs` ; captures `T79-`, `T80-ex-`, `T81-ex-`, `T83-bl-` |
| les manques de l'éditeur décrits par le consultant du chapitre « Poésie et peinture » | sas `CONSULTANT/CHAPITRE-1/LISEZ-MOI.md` (« les gestes empêchés »), `registre-chapitre-3e.md` (dettes 25, 29, 30, amendement du 26/08), `retro-ingenierie-prompt-chapitre.md` |
| le prompt du déroulé tel qu'il est au hub | `site/atelier/prompts/deroule` (chargé par `mjpcPromptCharger`) ; copie lue en pièce du tour 91 |
| l'éditeur de taxonomie et la création de notions | `index.html` L2160-2556 (M8bis) ; cadrage 3 §5-6 |
| les espaces de travail École Directe de Paul (pour les vidéos à la maison) | pièce `T101-espaces-de-travail-ED.png` ; cadrage 4, 4b.6 |
| ce qui reste avant le mandat | v9b, v9c, la maquette de la préparation, la séquence de test ; à part : les attendus au hub (cadrage 3 §6) |
| **le protocole à suivre dès qu'on travaille sur une maquette** (ce qu'elle est, les règles apprises, les preuves, la livraison, quand s'arrêter, le passage au mandat) | **`PROTOCOLE-MAQUETTE.md`, à la racine du dépôt de production** (Paul, 15/09) |

## AJOUTS DU 01/10/2026 (conscience n°12) — PROMOTION 8.74.0-⓪ : le mode test est étanche

| Quoi | Où |
|---|---|
| le transport routé par le mode test | `mjpcFetchOk(url, options)` : en `m8TestOn()`, toute écriture non-GET vers `FIREBASE_BASE` va au magasin `M8_TEST_STORE` (clé `/chemin`, un DELETE pose `null`, un PATCH éclate ses clés) ; hors hub (Drive) : inchangé |
| ce qui passe par ce transport | `_fbPutPath` / `_fbDeletePath` → `_corbeillePut` (la corbeille), `_purgeExec` (la purge), `ensureEleveUuid` (`/eleves`, `/eleves_index`), les dépôts d'atelier |
| la purge de rentrée du site | `MJPC_PURGE.purger` de `index` = `["eleves_index","codes","eleves"]` ; le contrat publié au hub (`/manifestes/index`) se republie à la connexion prof (`publierManifesteREST`) |
| l'année de l'inscription d'un élève | `ensureEleveUuid` → `_anneeScolaire()` (bascule en août), plus d'année en dur |
| le chantier « l'élève » | cadrage `DEROULE/CADRAGE-6-L-ELEVE.md` (sas) ; mandats `MANDATS/MANDAT-ELEVE-1.md` (livraisons ⓪ → ④, ⓪ promue) et `MANDATS/MANDAT-ELEVE-2.md` (attend la refonte du déroulé) ; livraisons `LIVRAISONS/ELEVE-1/<n>/` |
| ce qui n'existe pas encore (vérifié) | le profil élève (`/classes/<slug>/profils`), l'aménagement (`amenagements`), `nbDispositifs`, la fiche élève, l'import du fichier .xlsx, le rappel des équipes éducatives — livraisons ① → ③ à venir |

## AJOUTS DU 01/10/2026 — PROMOTION 8.74.0-① : l'import du fichier de classe (l'aperçu)

| Quoi | Où |
|---|---|
| le bloc « Importer la liste d'une classe » | en tête d'« Élèves & codes » (`_profSectionEleves` → `eliSectionHtml`) ; ids `eli-zone`, `eli-fichier`, `eli-apercu`, `eli-valider`, `eli-annuler` |
| la lecture du .xlsx | `eliLireFichier` (SheetJS 0.18.5, `ELI_SHEETJS_URL`, chargé à la demande par `eliChargerSheetJS`) ; le collé tabulé : `eliSurCollage` ; feuille « Les élèves », en-têtes du logiciel sautées (`ELI_ENTETES_LOGICIEL`), ligne des colonnes par ses mots |
| l'analyse et l'aperçu | `eliAnalyser` (clé `sanMJPC`, doublons, anomalies, déjà présents / nouveaux / absents), `eliApercuHtml`, `eliRendre` ; l'état dans `ELI_ETAT` |
| l'appariement de classe | `eliMots` (mots nettoyés par `edtNormaliser`, « 3 » = « 3e »), `eliMemeClasse`, `eliApparier`, `eliChoisirClasse` (la liste « classe visée », Paul confirme) |
| « Valider » | `eliValider` — à ① ne fait que le dire ; l'écriture arrive à ② |
| le mode test et la lecture des classes | `_m8Superposer(racine, val)` : en mode test, le magasin se superpose à `loadClasses` / `loadCodes` (dette n°12 · 82 ✔) |

## AJOUTS DU 01/10/2026 — PROMOTION 8.74.0-② + QCM 7.7.0 : l'import écrit, le profil existe

| Quoi | Où |
|---|---|
| le profil d'un élève | `/classes/<slug>/profils/<sanMJPC(nom)>` = { sexe (clair), naissance / dispositif / pap (paquets `mjpcChiffrer`), remarques, synthese (③), majLe, attente } — écrit par `eliEcrire` / `_eliPut` via `mjpcLot` |
| ce que les apps lisent | `/classes/<slug>/amenagements/<clé>` = { sexe, dicteeAmenagee } ; `/classes/<slug>/nbDispositifs` (entier, aucun nom) ; jamais `profils` |
| l'attente de la clé | `ELI_ATTENTE` (dans la page, jamais au hub) ; `eliChiffrerEnAttente` à la saisie de la clé (`secuPoserCle`) ; `eliAttenteHtml` la ligne « n fiches attendent ta clé » |
| la reprise au premier import | `eliPremier`, `eliReprise` (sexes du QCM là où le fichier n'en donne pas ; `classes_amenages` → pap-15 + dicteeAmenagee), `eliRestes` / `eliRestesEnCorbeille` (restes des classes supprimées → corbeille `restes-eleve-1`, puis effacés) |
| la classe absente ou sans année | `eliModaleClasse` → la fenêtre « Nouvelle classe » existante pré-remplie (`submitCreateClass`, `closeCreateClassModal`), puis l'import continue (`ELI_SUITE`) |
| le retrait et l'archivage | `_deleteEleveCls` + `eliOpsRetrait` (profil + aménagement en corbeille, `eliRecompterDispositifs`) ; `_b2BuildExtract` : l'archive transmissible ne porte jamais la fiche ; `_eleveFootprint` |
| le sexe dans le QCM | `evaluation-qcm.html` 7.7.0 : `surveillerClassesAvecSexes` lit `amenagements` par la clé de classe ; n'écrit plus `qcm/eleveSexes` (le contrat de purge le garde tant qu'il n'est pas vide) |

## AJOUTS DU 01/10/2026 — PROMOTION 8.74.0-③ : la fiche élève et le rappel des équipes éducatives

| Quoi | Où |
|---|---|
| la fiche élève (fiche d'identité, première page du profil) | « Élèves & codes » → clic sur un nom → `elfOuvrir` / `elfFicheHtml` ; état `ELF` ; les quinze libellés `ELF_PAP` (pap-01 … pap-15, mot pour mot) ; `elfCase`, `elfRemarque`, `elfSynthese`, `elfDispositif`, `elfSexe` ; styles `elf-*` |
| l'enregistrement chiffré | `elfEnregistrer` (clé exigée, fenêtre propre) → `_elfChif` (= `mjpcChiffrer(SECU.cle, JSON)`) pour `dispositif`, `pap`, `remarques`, `synthese` ; `majLe` ; `amenagements/<clé>/dicteeAmenagee` ; `nbDispositifs` ; via `mjpcLot` |
| la lecture d'une fiche | `elfProfil`, `elfLire` (déchiffrement avec la clé ; sans clé : sexe seul) ; `elfRedessiner` ne touche pas la saisie en cours |
| le ◆ dans la liste | `elfChargerFleches` / `elfMarquerListe` (avec la clé seulement) |
| le rappel des équipes éducatives | page des classes : `elfRappel`, `elfEssDuNiveau` (motif `/[ée]quipes?\s+[ée]duc/` + niveau dans `edtAnneeEvenements`, première date), `elfRappelClasseHtml`, `elfOuvrirClasse` ; la case de l'heure : `elfPremieresCases`, `elfRappelCaseHtml` dans `edtPeindreSemaine` (un nombre, jamais un nom) |
| la place réservée du longitudinal | le commentaire « PROFIL ÉLÈVE — suivi longitudinal » (feuille de route) pointe vers la fiche ; la composante `place_agregats` « Historique et progression de l'élève » reste réservée (dans l'année seulement, cadrage 6 · 1.7) |

## AJOUTS DU 01/10/2026 — PROMOTION correction_dictee 6.6.0 : la dictée lit la fiche (le mandat « L'ÉLÈVE — 1 » est complet)

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| d'où vient l'aménagement d'un élève | `isEleveAmenage(clé, override, registre)` — l'override par dictée (`/correction_dictee/<id>/amenages/<clé>`) prime, sinon la fiche : `registreDepuisAmenagements(/classes/<clé de classe>/amenagements)` (`dicteeAmenagee === true`), la classe par `cleDuRegistre` ; `classes_amenages` n'est plus lu que pour tracer une fois les copies d'avant |
| la ligne PAP et le bloc | `lignePapDictee` dans `CorrScreen` (« Tout passer en non aménagé pour cette dictée » / « Tout repasser en aménagé (leur fiche) ») ; clic droit `toggleAmenageDictee` (aller / retour) |
| la trace d'une copie | `traceCopie`, `traceDe`, `modesAmenagee` → `results/<clé> = { …, amenagee, mode, base }` ; `baseDeCopie(r, baseDictee)` lit la base ; `traceAncienne` / `traceSiAbsente` pour les copies d'avant |
| les cinq écritures qui posent une copie | `save` (normal et rapide), la restauration depuis la corbeille, l'échange / le transfert, le reclassement M → P, le recalcul (`EditionDictee`, épargne `amenagee === true`) |
| la moyenne | encart Moyenne de `CorrScreen` (copies sur la base de la dictée + « n copies aménagées — moyenne m/base ») ; `buildDicteeJSON` (bilan exporté, chaque note avec `note_sur`) |
| ce que voit l'élève | sa note sur la base de sa copie, aucun mot ; la feuille papier `buildAmenageePapierHtml` sans « aménagée » |
| le bac à sable | `genererDonneesTest` (élèves `ZZTEST …`, aménagement du 2e), `purgerDonneesTest` |

## AJOUTS DU 01/10/2026 — PROMOTION ② bis : les nouvelles classes dans les apps, le QCM ne ressuscite plus les classes

| Quoi | Où |
|---|---|
| la liste « Classe » d'un niveau dans la dictée et la réécriture | `classeDuNiveau(c, niveau)` (le champ `niveau` du nœud `/classes/<clé>`, repli sur le début de la clé sans niveau), `nomDeClasse(c)` — `correction_dictee.html` (création et édition), `reecriture.html` (création) |
| le QCM et l'ancien carnet `qcm/classes` | `migrerClassesUneFois` ne fait plus rien (rend 0, 0) ; `rangerAncienCarnet` (bouton « Ranger l'ancien carnet de classes », Données → Sauvegarde → Maintenance, professeur) : corbeille `qcm-classes-legacy-<ts>` compté, puis effacement ; `qcm/classes` hors de `MJPC_PURGE` du QCM |
| le nom des classes dans le QCM | `libClasseQCM` / `libelle` — listes, tableau projeté, badge de l'élève (la clé reste ce que le QCM lit et écrit) |
| ce qui reste à faire par Paul | ranger l'ancien carnet ; supprimer « 4E Banksy », « 4e Pythagore », « 5E Hergé » ; « compléter » une classe (les restes `qcm/eleveSexes` / `classes_amenages` partent en corbeille) ; la purge de rentrée ; l'appariement de l'emploi du temps |

## AJOUT DU 01/10/2026 — micro correction_dictee 6.6.2 : la duplication est totale

| Quoi | Où |
|---|---|
| dupliquer une dictée | le bouton ⧉ de la liste → `dupliquerDicteeEntiere(d, cb)` : copie `DUP_REGLAGES` (`config` → « Copie de … », non publiée ; `dictee` ; `copyOptions` ; `exercices` ; `exercices_html` ; `binomes` ; `heure`), jamais `DUP_ETAT_ELEVES` (`results`, `absents`, `amenages`, `autocorrection`, `effacees`, `exercices_results`, `exercices_consultes`, `exercices_imprimes`, `copyPublishedAt`) |

## AJOUT DU 01/10/2026 — correction_dictee 6.7.0-L1 : jamais de perte en mode texte

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| l'enregistrement à chaque geste du mode texte | `autoTexte(ne, nx, pos)` dans `CorrEleve`, appelée par `clickWord`, `selectType`, `confirmFautifTexte`, `confirmInsert`, `removeExtra` → `p.onAutoSave` (dans `CorrScreen`, les deux `onAutoSave` : trace + position) → `save` |
| la position reprise | `results/<clé>/texteIdx` (le dernier mot touché) ; `lastTouched` initialisé depuis `texteIdx`, un effet de défilement à l'ouverture ; `fastIdx` reste celle du mode rapide |
| ce qui reste du bouton | « Enregistrer (…) → suivant » : contrôle « mots recopiés » puis l'élève suivant ; tout est déjà au hub |

## AJOUT DU 01/10/2026 — correction_dictee 6.7.0-L2 : ⇧R bascule

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| ⇧R dans les deux sens | l'écoute du clavier de `CorrScreen` (`onKey` : ignore INPUT / TEXTAREA / SELECT ; `tab==="correct"&&cur` → `setTab("rapide")` ; `tab==="rapide"` → `setCur(cur||eleveRapideParDefaut())`, `setTab("correct")`) ; `eleveRapideParDefaut` = la règle de l'onglet Rapide ; `onExitFast` revient à la même copie |

## AJOUT DU 01/10/2026 — correction_dictee 6.7.0-L3 : M adaptée, garde du mot juste

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| la touche M qui s'adapte | `typeAdapteM(wt)` (E sur apostrophe, P sur signe, sinon M) dans l'écoute du clavier de `CorrEleve` ; alias « / » |
| le bouton mis en avant + Entrée | `preselectionRapide(wt)` → `.fast-preselect` sur « Ponct. manqu. ↵ » / « Élision ↵ » ; Entrée le valide (sur un mot ordinaire, Entrée passe au suivant) |
| la garde du mot juste | `motJuste(saisie, attendu)` dans `confirmFautifI` (rapide) et `confirmFautifTexte` (texte) ; état `gardeMot`, message `.garde-mot` « C'est le mot juste : recopie ce que l'élève a écrit. » |
| le clavier du mode rapide | G, L, M (/), I (?), A, Espace, Retour, Entrée, ⇧R — P et E retirées (boutons gardés) |
| code mort | `RapideGlobal` (ancien écran) : jamais appelé — dette n°12 · 97 |

## AJOUT DU 02/10/2026 — correction_dictee 6.7.0-L5 : le reclassement ponctuation

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| la règle | `estSigne(w)` (ponctuation hors apostrophe) ; `reclassementPonctuation(copie, tokens, baseDictee, bareme)` → `{champs, n, mVersP}` ou `null` |
| l'application une fois à l'ouverture | l'effet d'ouverture de `CorrScreen` (après la trace de ④) : corbeille `corbeille/<jour>/reclassement-ponctuation_<hhmmss>_<clé>` (`_meta.chemin` = `correction_dictee/<id>/results/<clé>`, `data` = copie d'avant) puis `results.update` ; la ligne « ✓ n copies reclassées (ponctuation) » |
| un signe posé en plus | `confirmInsert` : `extras[] = {afterIdx, word, type:"P"}` ; affichage « +, P » (`.extra-p`) ; `computeNote` compte un extra `P` au forfait ponctuation (brevet) ou au coût P (préparée), `counts.P` l'inclut |
| ce qui a disparu | le bouton « M→P » et `hasConv` (patch d'il y a un an) |

## AJOUT DU 02/10/2026 — correction_dictee 6.7.0-L6 : la copie suivante par initiales

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| le champ en fin de copie rapide | `CorrEleve` : état `rechFin` + référence, effet de focus quand `fastDone` ; la liste (6 au plus) avec « absent » / « ✔ corrigée » ; Entrée / clic → `p.onOuvrirRapide(clé)` |
| l'ouverture en mode rapide | `CorrScreen` : `onOuvrirRapide` (l'élève choisi devient celui de l'onglet Rapide) |
| le clavier qui se tait dans un champ | la garde au début de l'écoute du clavier de `CorrEleve` (INPUT / TEXTAREA / SELECT / contentEditable) |

## AJOUT DU 02/10/2026 — correction_dictee 6.7.0-L7b : la largeur du professeur

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| la largeur des écrans de correction du professeur | `.container.corr-prof{max-width:1100px}` sur les deux racines de `CorrEleve` (mode texte, mode rapide) ; `.container` (760 px, partagé par les écrans élèves) inchangé |
| la phrase en mode rapide | `.ctx-phrase` : bornée par les ponctuations fortes, le mot courant en gras, coupée « … » aux bords |

## AJOUT DU 02/10/2026 — correction_dictee 6.7.0-L8 : le clavier du mode texte

| Quoi | Où (`correction_dictee.html`, `CorrEleve`) |
|---|---|
| la recherche permanente | états `rechTexte`, `candIdx` ; `motsTexteL8`, `candidatsL8`, `premierDepuis` ; classes `cand-blink`, `cand-courant` ; la bande `.bande-recherche` ; Échap efface, Retour efface une lettre |
| le curseur | état `curseur` (suit le dernier mot corrigé) ; `boiteMot`, `deplacerL8` (← → sautent la ponctuation, ↑ ↓ par la géométrie) ; classe `curseur-blink` ; la page suit le mot ; Entrée ouvre |
| menu ouvert au clavier | l'écoute du clavier du mode texte : G, L, M (`typeAdapteM`), I, A → `selectType` (le type remplace l'ancien) ; G/L → champ avec `motJuste` ; Entrée valide, Échap annule |
| Ctrl+Z | `annulerDerniereL8` (la pile des erreurs posées dans cette ouverture) → `autoTexte` |
| ce qui ne bouge pas | le mode rapide (`fastMark`, `fastSkip`, `confirmFautifI` identiques à l'octet), ⇧R, les champs, les écrans élèves |

## AJOUT DU 02/10/2026 — correction_dictee 6.7.0-L10b : la capitalisation des formes fautives

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| les objets « forme » | `correction_dictee_erreurs/<id>` = { id, creeLe, mot, forme, type, dicteeId, texteKey, niveau } ; `idForme`, `motCleForme` (majuscule de début de phrase ignorée), `empreinteTexte` ; dans `MJPC_PURGE.preserver` et `MJPC_MANIFESTE.noeuds` |
| l'écriture / la reconstruction | `formesSynchroniser` (à chaque `save` : écrit, met à jour, retire tant que la copie existe) ; `formesOuverture` + `finOuvertureL10` (une fois : « ✓ n formes retenues », `formeId` dans les erreurs relues) |
| la liste et le pavé | `FORMES` (en mémoire), `formesPour(mot)` ; dans `CorrEleve` : `listeFormesHtml`, `numeroHtml`, `numFormes`, `toucheFormes` (Numpad par `e.code`, composition, préfixe, Entrée, Échap) ; `listeFormesTexte` pour le mode texte ; styles `.liste-formes`, `.num-formes`, `.forme-cand`, `.forme-exact` |
| ce qui a été retiré en L10b | « Ctrl + chiffre » (code et textes) — le pavé seul choisit ; sans pavé : le clic |

## AJOUT DU 02/10/2026 — correction_dictee 6.7.0-L9 : l'identité des copies, la date de correction

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| l'identité d'une copie | `results/<clé>/{id, creeLe, modifieLe}` ; `idCopie()` ; posée dans `save`, le reclassement, le recalcul, la restauration ; les copies d'avant : l'effet d'ouverture de `CorrScreen` (une fois, `creeLeInconnu`) |
| la date vue par l'élève | `config.dateCorrection` (Réglages, `dateCorrectionTs`) → `dateVueCopie(d, corr)` : la liste de l'élève (`etatDicteeEleve`) et la feuille (`buildCopieHtml`) |
| le bandeau | `derniereEffacee` (exclut `geste === "echanger"`, saute `ignoree`) ; « Non, laisser dans la corbeille » → `effacees/<clé>/<date>/ignoree = true` |

## AJOUT DU 02/10/2026 — correction_dictee 6.7.0-L11 : les formes acceptées

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| la règle du texte | `correction_dictee_textes/<texteKey>/formesAcceptees/<motClé>/<formeClé>` = { mot, forme, creeLe, origine, dicteeId } ; `ACCEPT` (en mémoire), `cleFb`, `accepteesDe`, `estAcceptee`, `accepteesAilleurs`, `autresDicteesDuTexte`, `accepteesCharger`, `cheminRegle`, `poserRegle`, `retirerRegle` |
| l'effet et le rétroactif | `marquerSansCout` (erreur `sansCout: true`), `computeNote` (saute, `counts.sansCout`), `recalculerTexte` + `phraseRecalc` (« n copies recalculées (ici et dans « … ») »), l'ouverture de `CorrScreen` (ligne « ✓ Formes acceptées : … ») |
| en correction | `CorrEleve` : `boutonAccepterL11` (« ✓ forme acceptée (ce texte) » / « ✕ ne plus accepter », inactif case vide), `formeEnCoursL11`, `accepterCourantL11` ; aucun raccourci ; `listeFormesHtml` : « acceptée » / « acceptée dans « titre » » + « accepter ici » |
| Préparation / Réglages | `FormesAccepteesPrep` (bouton « ✓ Formes acceptées », texte cliquable, pastilles, garde) ; `Reglages` (section « partagées avec », retirer) |
| l'élève | `buildCopieHtml` (« forme acceptée » à la place du coût, répétitions sans les acceptées), les deux cartes d'erreur de l'autocorrection, le tableau de points ; le bilan exporté (`sans_cout`) |

## AJOUT DU 02/10/2026 — correction_dictee 6.7.0-L12 : l'aide « ? » qui suit l'écran

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| l'aide | `AIDE` (état global), `aidePoser`, `aideContexte`, `useAide` (dans `CorrScreen`, `CorrEleve`, `EditionDictee`), `AIDES` (les neuf contextes : les lignes), `lignesAide`, `AideContextuelle` (fenêtre, onglets « Ici » / « Nouveautés ») ; rendue par `AppProf`, `CorrScreen`, `CorrEleve` — jamais côté élève |
| les touches | « ? » hors champ, F1 (interceptée) partout, Échap ferme l'aide seule ; « i » seul = Illisible (l'alias « ? » retiré) |
| la règle | toute livraison qui ajoute ou change un geste ajoute ou corrige sa ligne dans `AIDES` |

## AJOUT DU 03/10/2026 — correction_dictee 6.7.0-L13 : l'attente de la première séance, 45 min hors classe

| Quoi | Où (`correction_dictee.html`, `EleveCorrection`) |
|---|---|
| le verrou | `heureLue` / `heureRef` (écoute de `correction_dictee/<id>/heure`) ; sans heure jamais lancée → l'écran d'attente (deux phrases + « ← Mes dictées ») ; la session posée seulement quand une séance existe |
| hors classe | `horsClasseL13` (séance close ou passée, aucune en cours), `ouvHC` (le moment de l'ouverture), `finEffL13` (45 min) à la place de `finDeFenetre` ; le bandeau ; à zéro → « Mes dictées » |
| la fenêtre | `finDeFenetre` : 55 → 45 min hors heure |

## AJOUT DU 03/10/2026 — correction_dictee 6.7.0-L14 : la note des élèves aménagés

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| la règle | `computeNote` : pour une copie `amenagee:true`, les erreurs hors `lacunes[].tokenIdx` sont `sansCout` (motif `amenage`) ; `counts.sansCout` |
| le rétroactif | l'effet d'ouverture de `CorrScreen` (corbeille `recalcul-amenage` puis `results.update`) ; recalcul quand `dictee/amenagee.lacunes` change |
| l'élève | `EleveCorrection` : l'encart avec la phrase de Paul ; l'écran de fin « (sur les k mots à compléter) » ; `buildCopieHtml` : la phrase, la note aménagée, coût sous les mots des trous seulement |

## AJOUT DU 03/10/2026 — correction_dictee 6.7.0-L15-0b

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| la règle par place | `cheminRegle(tk, idx, forme)` = `correction_dictee_textes/<tk>/formesAcceptees/<place>/<forme>` ; `regleEnMemoire`, `ACCEPT.parTexte[tk][place]` ; la conversion une fois à l'ouverture (corbeille) |
| la majuscule | `motJuste` : identique casse comprise seulement ; les objets de L10 gardent la casse |
| l'élève marqué aménagé après coup | `CorrScreen` : `amenLus` (les trois sources), l'effet « la trace suit le marquage » → `recalcul-amenage_…` en corbeille, message « copie recalculée : n erreurs comptées sur k mots à compléter » |
| ⇧R depuis le mot courant | `CorrEleve` : `__posL15` (position publiée), reprise à l'ouverture de l'autre mode ; « ← Texte », Pause |

## AJOUT DU 03/10/2026 — correction_dictee 6.7.0-L15a : le paramétrage de la version aménagée

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| les propositions crédibles | `propositionsPourL15a` (les formes de L10 d'abord, puis `reglesCibleesL15a`, `HOMOPHONES_L15A` ; jamais vide ni le mot) ; `indiceEcartL15a` (mode C) ; `suggestDistracteurs` ne reste que dans `addLacune` (morte — code mort, dette 97) |
| le paramétrage | `ConfigAmenagee` : écoute en direct du hub, `setDefaultMode` + `completerPourMode` (suivi d'effets, message compté), la fenêtre d'un mot (`ouvrirFenL15a`, `enregistrerFenL15a`, `retirerFenL15a`, `autresFormesL15a`, Entrée / Échap) ; `EditionDictee` (`resteIci`) |

## AJOUT DU 04/10/2026 — correction_dictee 6.7.0-L13b : l'heure close à fin + 10

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| la règle de l'heure | `GRACE_HEURE`, `heureActive`, `heureClose`, `heureFinEffective`, `heureFermeeSeule`, `dansHeureLancee` (T3), `finDeFenetre` |
| côté élève | `EleveCorrection` : `horsClasseL13` (après la clôture), `finEffL13` |
| côté professeur | le Suivi (colonne « Pas fini », la carte de l'heure), l'accueil (la ligne « heure fermée seule à … (non clôturée) »), l'aide (Données) |

## AJOUT DU 04/10/2026 — correction_dictee 6.7.0-L15b : l'adresse tient la dictée, l'onglet et la copie

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| l'adresse | `ONGLETS_DONNEES_L15B`, `ongletVersUrlL15b`, `urlVersOngletL15b`, `adresseProfL15b` (replaceState), `lireAdresseProfL15b` (jamais quand `eleveKey` est présent) |
| la réouverture | `App` (au rechargement), `AppProf` (rouvrir l'endroit une fois les classes lues ; la garde dictée inexistante ; « ← Retour » nettoie), `CorrScreen` (l'onglet et la copie de départ) |

## AJOUT DU 04/10/2026 — correction_dictee 6.7.0-L15c : l'accueil rangé

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| l'accueil | `NIVEAUX_L15C`, `nomClasseLisibleL15c` (libellé MJPC → « 3e Dylan Bob »), `dateCourteL15c` ; `chargerDictees` (niveau, classe lisible, `config.creeLe` posé une fois, copies corrigées / attendues, rendues) ; la liste par niveaux, la ligne C1 (taux, statut, coche « publiée » → `config.published`), le pied (« ＋ Nouvelle dictée » replié), le mode test replié |
| l'atelier | `OutilsTestSouche` (« Éprouver » retiré, boutons renommés) |
| « rendre les copies ▸ » | ouvre `CorrScreen` sur Données → Copies avec le bouton « Rendre les copies » prêt (focus, pulse) |

## AJOUT DU 04/10/2026 — correction_dictee 6.7.0-L15d-b

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| les codes du bac à sable | `ModeTest` (création : `{classe, createdAt, empreinte, name, sel}` via `mjpcSelAleatoire` / `mjpcEmpreinte`) ; `purgerDonneesTest` (les clés de la classe de test de MJPC épargnées) |
| les modes des copies | `copieRecopiee` (G et L), `recopiesManquantes`, les deux listes de modes (infobulle et compte) |
| l'onglet Rapide | `CorrScreen` : l'effet « [micro L15c-d] » pose l'élève une fois |

## AJOUT DU 04/10/2026 — correction_dictee 6.7.0-L15e : l'import depuis un PDF

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| pdf.js | `PDFJS_L15E`, `PDFJS_WORKER_L15E`, `chargerPdfjsL15e` (le module de travail copié en blob), `lirePdfL15e` |
| la reconnaissance | `groupesL15e` (crochets, parenthèses, barres), `analyserPdfL15e` (texte, groupes, « sur n points », consigne / formulaire / notes écartés, titre), `assemblerL15e` (bonnes formes du classique, notes → indices, crochet multi-mots), `normMotL15e` |
| l'écran | `ImportPdfL15e` (deux zones, états, le texte lu, la fenêtre de L15a, les champs, « Enregistrer la dictée » → la dictée et sa version aménagée, ouverture sur Préparation) ; le pied de l'accueil (`AppProf`) ; l'aide « ? » |
| les propositions | `reglesCibleesL15a` : + pluriel en -aux, + -e final |

## AJOUT DU 05/10/2026 — correction_dictee 6.7.0-L16a : le mode rapide par type

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| les formes par type | `formesPour(mot, attendu, type)` ; `listeFormesTexte` (le type du menu) ; la liste du mode rapide (`askFautifI`) ; le pavé (`prendreFormeI` / texte) ; `formeEnCoursL11` |
| la bascule | `confirmFautifI(valeur, sansBascule, typeImpose)` ; l'état de bascule et son encart (« Passer en L » / « Garder G ») sous le champ |
| « Changer → » et Suppr | l'écran « déjà marqué » (`existingErr.type`) ; le clavier du mode rapide (`e.key==="Delete"` → `fastClear`, hors champ) ; l'infobulle du bouton « ✕ Annuler l'erreur » |
| la ligne centrée | le calcul `a16 / b16` (budget 52 par côté) et la grille `gridTemplateColumns:"1fr auto 1fr"` au-dessus du gros mot |

## AJOUT DU 05/10/2026 — correction_dictee 6.7.0-L15f-b : côté élève et déconnexion

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| le chrono sans note | `EleveCorrection` : la fenêtre du stylo vert (« Ta note de dictée s'affichera à la fin du chrono. »), l'écran de fin masqué pendant le chrono |
| le regain | l'encart « Regagner des points » (la consigne en clair, « Je garde ma note (n/5) » → `autocorrection/<élève>/garderNote`), le détail (« + x regagné », le tableau), la phrase à recopier, le Suivi (« dont +x regagné »), l'export (`autocorrection: {note, sans_regain, regain}`) |
| l'actualisation | `AppEleveCoeurL15f` : écoute de `copyPublishedAt` et `config.published` par dictée ; `EleveCorrection` revient à « Mes dictées » au masquage |
| la déconnexion | `oublierSessionEleveL15f` ; `AppEleve` (l'enveloppe : « Se déconnecter » fixe, par moitié) ; `deconnexion` ; l'écoute de `correction_dictee/<id>/deconnexion/{clé,tous}` et de `heure` (clôture, fin + 10, 45 min → déconnexion) ; le Suivi (« Déconnecté », « Déconnecter », « Déconnecter tous ») |

## AJOUT DU 05/10/2026 — correction_dictee 6.7.0-L15g : les profils de barème

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| les profils | `PROFILS_BASE` (Brevet, Préparée), `PROFILS`, `profilDe`, `profilsListeL15g`, `ecouterProfilsL15g` (`site/baremes/`), `ProfilEditeurL15g` (Voir / Modifier / Dupliquer / Enregistrer le profil), `familleDe` |
| la note | `computeNote(errors, extras, base, bareme)` — l'ordre : sans-coût → un type par mot → répétitions (mot / famille) → forfait plafonné → l'unité ; `coutType` |
| les recalculs | `recalculerDicteeL15g` (profil ou base d'une dictée), `recalculerProfilL15g` (toutes les dictées du profil), la version aménagée (`setBase`), `toastRecalculL15g` ; corbeille `recalcul-preparation_…` / `recalcul-profil_…` |
| le bilan, l'accueil | le Bilan (deux moyennes nommées), la ligne de l'accueil (« barème … ») |
| le branchement MJPC | `heureDeLaDictee(heure)` (seul point d'entrée), « Lancer » (`source`, `seanceId`), le marqueur `[BRANCHEMENT MJPC — déroulé]`, l'aide du Suivi |

## AJOUT DU 05/10/2026 — correction_dictee 6.7.0-L15h : le type C

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| le type C | `TYPE_STYLE.C`, `TYPE_ORDRE`, `TYPE_COST`, `TYPE_COST_BREVET` (forfait) ; `reclassableEnC`, `signesCL15h`, `sousTypeCL15h`, `HOMOPHONES_GRAMMATICAUX_L15H` ; la touche C (`fastMark`, `selectType`), le bouton « C Accent / maj. », l'entrée du menu texte ; `copieRecopiee` / `recopiesManquantes` (C recopié) ; la fiche de l'élève (« Accent », « Majuscule », « Trait d'union ») ; l'aide |
| le reclassement à blanc | `bancs/rapport_L15h1.py` (lecture seule) → `RAPPORT-A-BLANC-L15h1.md` ; L15h-2 à venir : `reclassement-accents_<hhmmss>_<clé>` en corbeille |

## AJOUT DU 05/10/2026 — correction_dictee 6.7.0-L15.1b-1 : l'analyse par l'écart

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| le moteur | `syllabes`, `cesureL151`, `motLongL151`, `motifL151` (l'interpréteur de motifs : casse, tiret, collage, apostrophe, chiffre, cedille, homophone, accent, double, suffixe, terminaisons, lettre, inversion, omise, ajoutee, changee, regex, ajout ; `sauf`, `siVerbe`, `siNom`, `siMot`), `analyserEcartL151`, `motAvantL151`, `analyseErreurL151`, `erreursAnalyseesL151` |
| les objets | `CATEGORIES_L151` (le seed, 41), `ANALYSES_L151`, `categoriesL151`, `homophonesL151`, `ecouterAnalysesL151` (`site/analyses/categories/`, `site/analyses/homophones/`) ; `categorie` dans chaque erreur et dans l'objet forme (`formesSynchroniser`) |
| les lecteurs | `gramComment(err, tokens)` (le premier chemin ; le mot long) et ses appels : la copie (`buildCopieHtml`), l'analyse de l'élève (`AppEleveCoeurL15f`) |
| l'écran | `CommentairesAnalyseL151` (Réglages), `NonReconnusL151` (Bilan), l'aide « ? » |

## AJOUT DU 06/10/2026 — correction_dictee 6.7.0-L15.1b-1d

| Quoi | Où (`correction_dictee.html`) |
|---|---|
| le reclassement réel en C | `RECLASSEMENT_C_L15H2` (la liste validée), `reclasserCL15h2` (à l'ouverture, une fois : `migrations/reclassementC_v1`), corbeille `reclassement-accents_…` |
| la phrase à recopier | `phraseARecopier(…, texte)` (l'écart d'abord), `engagementPourCategorieL151`, `categoriePourEngagementL151` |
| le Prompt IA | `promptIaL151` (via `mjpcPromptComposer`), `TAXO_L151` / `chargerTaxoL151` / `idsTaxoL151` / `codesCompetencesL151`, `erreursToutesDicteesL151`, `TYPES_MOTIF_L151` |
| Vérifier / Injecter | `verifierIaL151`, `injecterIaL151` (`mjpcInjecterAvecArchive`), les rattachements → `/taxonomie/alias/tables/correction_dictee` (statut `propose`), `notionsDeCategorieL151` |
| le profil | `emettreEvenementsProfilL151` (dans `save`) → `/profil/<clé>/events/<horodatage>` ; `MJPC_MANIFESTE.noeuds / notions`, `MJPC_PURGE.preserver` |
| l'écran | `CommentairesAnalyseL151` (la maquette T474 : liste, aperçu, Enregistrer, Texte d'origine, Prompt IA, ↗ Correspondances), `NonReconnusL151` (cumul « toutes dictées ») |

## AJOUTS DU 05/10/2026 — CONSCIENCE n°13 : le déroulé, la maquette p8 (les schémas)

| Quoi | Où |
|---|---|
| le mandat de la maquette p8 (un schéma par diapo, parfaitement lisible ; le moteur des schémas de l'existant repris, avec ses télescopages) | `MANDATS/MANDAT-DEROULE-MAQUETTE-P8.md` (sas), version 3, déposé le 05/10 |
| le complément p8-3b (l'écartement évite aussi les traits qui passent derrière une autre bulle, T11) et l'audit de p8-1 à p8-3 | `MANDATS/COMPLEMENT-DEROULE-P8-3.md` (sas), déposé le 06/10 ; audit : `TRANSCRIPTS/C13/pieces/T17-AUDIT-p8-1-a-p8-3.md` (sas) ; livraisons sur les branches `deroule/p8-1`, `deroule/p8-2`, `deroule/p8-3` du sas |
| les compléments p8-3c (le cahier, la diapo 6 de l'heure 2 et un schéma plausible, les infobulles, le bloc question au tableau) et p8-4 (écrire directement dans la diapo, « Changer de type ») | `MANDATS/COMPLEMENT-DEROULE-P8-3c.md` et `MANDATS/COMPLEMENT-DEROULE-P8-4.md` (sas), déposés le 07/10 ; dettes n°13 · 1 à 7 au registre |
| les compléments p8-3d (la carte de démonstration qui tient, mesurée), p8-4 version 2 (écrire dans la diapo : atelier, répétition) et p8-5 (écrire en classe, copie de la classe, versement à la fin de l'heure) ; la règle de l'audit de faisabilité | `MANDATS/COMPLEMENT-DEROULE-P8-3d.md`, `-P8-4.md`, `-P8-5.md` (sas), déposés le 07/10 ; `docs/MJPC6-1-DISPOSITIF.md`, addendum du 07/10 |
| la décision du 05/10 sur les schémas | `DEROULE/CADRAGE-4-LA-PREPARATION.md` §3.2, sous la ligne « schéma » (sas) |
| la carte de l'existant du déroulé, de l'éditeur, de l'emploi du temps, du tableau distant et du téléphone | `TRANSCRIPTS/C13/pieces/CARTE-EXISTANT-DEROULE.md` et son index `CARTE-EXISTANT-INDEX-FONCTIONS.md` (sas) |
| le moteur des schémas de l'existant | `AT_DR_B64` d'`index.html` (base64 du moteur) : `schemaHTML`, `carte`, `frise`, `arbre`, `cycle`, `grille`, `separe`, `surface`, `mesure`, `cle`, `SCH_COUL`, `tirSch`, `jalSch`, `repeintSch`, le panneau `reglages` (« Un à un / Tout ensemble », « ⌖ Réordonner ») |
| le téléphone (télécommande, par le QR) | `sesBootTel`, `sesTelPeindre` ; le QR : `sesQROuvrir`, `qrScans` |

## AJOUTS DU 11/10/2026 — LA MAQUETTE COMPLÈTE DU QCM, VALIDÉE (conscience n°12)

| Quoi | Où |
| --- | --- |
| la maquette validée du QCM, qui fait foi pour le code | `MANDATS/MAQUETTE-QCM-COMPLETE/maquette-qcm-v7.html` (sas, `main`), md5 `6be84ea1fb636017ce7225bfa3556082` ; la note de validation : `MANDATS/MAQUETTE-QCM-COMPLETE/VALIDEE.md` |
| son livret (une capture et une phrase par scène) | `MANDATS/MAQUETTE-QCM-COMPLETE/livret-maquette-qcm-v7.pdf` (sas) |
| ce que la maquette change dans MJPC, écart par écart | `MANDATS/MAQUETTE-QCM-COMPLETE/README.md`, section « Complément 2 », et `banc/existant/ecarts-mjpc.json` (sas) |
| son banc unique, et les inventaires de l'existant | `MANDATS/MAQUETTE-QCM-COMPLETE/banc/` (sas) : `node banc/banc.js maquette-qcm-v7.html 5 sortie.txt`, avec `PROD=` le clone de la production |
| le cadrage du QCM | `MANDATS/CADRAGE-QCM.md` (sas) ; le prompt de création d'éval : `MANDATS/PROMPT-QCM-CREATION/README.md` ; les libellés élève : `MANDATS/LIBELLES-ELEVE-COMPETENCES/` |
| les audits de la maquette | `AUDITS/MAQUETTE-QCM-COMPLETE-10-10/`, `AUDITS/MAQUETTE-QCM-COMPLEMENT-1-10-10/`, `AUDITS/MAQUETTE-QCM-COMPLEMENT-2-11-10/` (sas) |
| les objets de l'emploi du temps relus au hub le 11/10 | `MANDATS/COMPLEMENT-MAQUETTE-QCM-COMPLETE-2-EDT/` (sas) |

## AJOUTS DU 12/10/2026 — PROMOTION `evaluation-qcm.html` 7.7.2 (la version de secours)

| Quoi | Où |
|---|---|
| la correction sur la tablette de l'élève | `evaluation-qcm.html` 7.7.2, `EleveCorrection` : la bonne réponse marquée d'après `question.bonnes` (l. 4365) |
| le téléphone qui pilote | `evaluation-qcm.html` 7.7.2, `VuePhone` : `mode` déclaré au niveau du composant (l. 5437), pour la liste des élèves et la bande des questions |
| le banc de la 7.7.2 | `AUDITS/QCM-REPARATION-7.7.2-12-10/banc.js` (sas) : `APP_FILE=… BANC=AUDITS/QCM-MODE-TEST-09-10/banc node banc.js sortie.txt` |
| l'évaluation de 4e en ligne, et le prompt de création rempli pour son chapitre | `MANDATS/EVAL-4E-PARIS/` (sas) |

## AJOUTS DU 13/10/2026 — PROMOTION `evaluation-qcm.html` 8.0.0 (le code de la maquette v9)

| Quoi | Où |
|---|---|
| le code source de la 8.0.0, et son assemblage | branche `code-qcm` du sas, `LIVRAISONS/CODE-QCM/src/` ; `python3 LIVRAISONS/CODE-QCM/build.py` donne `evaluation-qcm.staging.html` (md5 `9a5f581453edbf5f7778d4fffb2f8fdd` à `42e2d974`) |
| les bancs de la 8.0.0 | `LIVRAISONS/CODE-QCM/banc/` (sas, `code-qcm`) : `bash banc/assembler.sh` (`COURT=1` pour l'assemblage court) |
| les contrôles de la conscience | `AUDITS/CONTROLES-QCM-APP/controles-app.js` (sas, `main`), md5 dans `EMPREINTES.md5` |
| les défauts et les reprises du 13/10 | `LIVRAISONS/CODE-QCM/DEFAUTS-OUVERTS.md` et `VERDICT.md` (sas, `code-qcm`) |
| revenir à la 7.7.2 | `docs/MJPC6-restauration.md`, point de retour du 13/10 (blob `07f11ffcc65e`) |

## AJOUTS DU 15/10/2026 — PROMOTION `evaluation-qcm.html` 8.0.1 (la reprise 7)

| Quoi | Où |
|---|---|
| le code source de la 8.0.1 | branche `code-qcm` du sas, `LIVRAISONS/CODE-QCM/src/` (md5 `054fcca31c7d1028eb0f7487ec4e9c4e` à `a89453c0`) |
| la reprise 7 et ses contrôles | `LIVRAISONS/CODE-QCM/DEFAUTS-OUVERTS.md` et `VERDICT.md` (sas, `code-qcm`) ; `AUDITS/CODE-QCM-AUDIT-1101-15-10/`, `-1141-`, et `AUDITS/CODE-QCM-AUDIT-1221-15-10` (sas, `main`) |
| la maquette « 📄 Lire les copies » (v4, et v1 à v3) | `MANDATS/MAQUETTE-QCM-LIRE-COPIES-13-10/` (sas, `main`) |
| les contrôles de la conscience, refaits pour l'entrée des élèves | `AUDITS/CONTROLES-QCM-APP/controles-app.js` (md5 `b7d6b6ef…`, `EMPREINTES.md5`) |
| revenir à la 8.0.0 | `docs/MJPC6-restauration.md`, point de retour du 15/10 (blob `1d88a05aa268`) |

## AJOUTS DU 16/10/2026 — PROMOTION `evaluation-qcm.html` 8.0.2 (micro, le nom des classes)

| Quoi | Où |
|---|---|
| le nom d'une classe à l'écran | `nomClasseV`, en tête de `LIVRAISONS/CODE-QCM/src/c3-base.js` (branche `code-qcm` du sas, `99a7de1d`) ; la règle vient de `nomClasseLisibleL15c` (`correction_dictee.html`) |
| le contrôle du micro | `AUDITS/CODE-QCM-MICRO-NOM-CLASSES-16-10` (sas, `main`) : la sonde du nom des classes, avant et après |
| revenir à la 8.0.1 | `docs/MJPC6-restauration.md`, point de retour du 16/10 (blob `552b5a07ba1f`) |

## AJOUTS DU 16/10/2026 — PROMOTION `evaluation-qcm.html` 8.0.3 (micro : la feuille du voisin, les notes, le chrono de la lecture)

| Quoi | Où |
|---|---|
| les phrases de la correction avec un voisin | `src/etape3.js` : `LignesAttest2`, `EcrLecture`, `EcrRevele` (l'option `voisin`, passée par `MoitieH`, `src/c3-tablettes.js`), `Coeval` (branche `code-qcm` du sas, `9faf1e63`) |
| les questions pas encore lues d'une note | `nonLuesV`, `NonLuesV`, en tête de `src/c3-base.js` ; le tableau de la séance (`ResultatsV`, `src/c4-seances.js`), le bilan de classe (`BilanClasseH`, `src/c3-corr.js`), « Lire les copies » (`NoteDirecteL`, `src/lire-copies.js`) |
| le chrono de la lecture, à la main | `PilotCorrectionH`, `src/c3-corr.js` (le geste de `TempsCarteH`, `ACT.ajouterTemps`) |
| le contrôle du micro | `AUDITS/CODE-QCM-MICRO-0803-16-10` (sas, `main`) |
| revenir à la 8.0.2 | `docs/MJPC6-restauration.md`, point de retour du 16/10 (blob `94e7818b6572`) |

## AJOUTS DU 16/10/2026 — PROMOTION `evaluation-qcm.html` 8.0.4 (le contrôle à froid des micros)

| Quoi | Où |
|---|---|
| le contrôle à froid : l'ordre, les relectures des quatre, leurs trouvailles | `LIVRAISONS/CODE-QCM/DEFAUTS-OUVERTS.md`, section « Contrôle à froid des micros de la conscience — 16/10/2026 » (sas, `code-qcm`) |
| le verdict de QCM-4 et son banc des micros | `LIVRAISONS/CODE-QCM/VERDICT.md`, `banc/banc-micros-16-10.js` (et `-d`, la mesure du temps tapé pendant un tour), `sorties/2026-10-16_1448/` (sas, `code-qcm`) |
| revenir à la 8.0.3 | `docs/MJPC6-restauration.md`, point de retour du 16/10 (blob `5f216f5aaf61`) |


## AJOUTS DU 30/10/2026 — MISE EN LIGNE DE `redaction.html` 1.2.0-RU : CORRIGER SUR LES SCANS

| ce que tu cherches | où c'est |
|---|---|
| l'app | `https://siteflow-io.github.io/monsieurjaipascompris/redaction.html?mode=prof&v=1.4.32-RU` → la rédaction → la classe → « 📄 Corriger sur les scans » |
| la grille à cases | au site : `redactions/<id>/config/grille2` (posée le 30/10 sur `sujet_mvqx0bld_6pj89w` et `sujet_mvtd85g7_ycxjq3`) ; source au sas `MANDATS/REDACTION-UNIVERSELLE/maquette/grille2.json` (`grille2.py`) |
| le paquet (photos, PDF) | jamais au site : le navigateur du professeur (IndexedDB `mjpc_scans`, avec la photo entière de chaque page pour la retouche) |
| les pages, les marques, les réponses | au site : `redactions/<id>/scan/<classe>/pages/<page>` ; `redactions/<id>/copies/<classe>/<élève>.scan` ; l'endroit exact : `suivi/<classe>.scanCurseur` |
| le fichier de l'élève | « 📨 Fichiers École Directe » : un fichier par élève, en lecture seule, sans aucun appel au site (`scEleveLecture`) |
| la grille en stickers (1.4.16-1.4.17) | au site : `redactions/<id>/config/stickers` et `config/stickersLignes` ; posée par Paul dans Réglages → « La grille et ses stickers » ; le fichier de la lettre de la Grande Guerre : sas `MANDATS/REDACTION-UNIVERSELLE/STICKERS/stickers-lettre-grande-guerre.json` (textes proposés, à valider ligne par ligne) ; code : sas `MANDATS/REDACTION-UNIVERSELLE/maquette/grille-stickers.js` |
| les cadres et les étoiles des stickers chez l'élève (1.4.17) | `scCadresStickers` (aucun cadre n'en croise un autre) et `decoller` (aucune étoile sur une autre, ni sur la marge) dans `eleve.js`, embarqués dans le fichier de l'élève |
| la garde de l'export (1.4.18) | `stGardeExport` (`grille-stickers.js`) : l'énoncé, la grille de stickers chargée et validée ; `rcExportIA` refuse et le dit ; la raison en tête de la ligne du flux (`rcEtatIA`) |
| la marge au téléphone (1.4.18) | `ranger` dans `eleve.js` (fichier de l'élève) : pastilles et numéros à la hauteur d'une ligne de la copie (`pages[].pas`), un seul rang, la photo décalée d'autant |
| tout exporter à la suite (1.4.19) | `rcEnAttente` (une copie partie qui attend son retour ; `envoi.retour` quand un retour est arrivé sans elle), `rcNomEnvoi` (le nom du fichier), `RC_CONSIGNE_FICHIER` (« corrige_ » + ce nom), `rcIAChargerPlusieurs` (plusieurs retours d'un coup), le bouton « ↻ Renvoyer les copies en attente » (`#rcRenvoyerIA`) |
| le paquet en vignettes (1.4.20, 404) | `scVuePaquet` (une carte par élève, ses étapes, ses pages ; un redessin ne touche pas au focus) et `scPqOuvrir` (une vignette ouvre la recopie à cette page) dans `scan.js` ; `scRendre` choisit entre le paquet et « 🔤 Les initiales » (`SC.attrib`) |
| le chrono de la recopie et de la bande (1.4.20, 403) | `rcChronoRendre` (`#rcChrono`, en haut de la recopie), `rcDureeCourte` ; le total de la classe sous « 📋 Le flux » : `rcFluxTotal` (`recopie.js`) ; au site : `copies/<classe>/<élève>.scan.recopie.temps` (compté par `rcCompter`) |
| « 📷 La photo » (1.4.20, 402) | `rcPhotoOuvrir` (la fenêtre `#rcPhotoF`, les raisons des boutons grisés dans `#rcPhotoPourquoi`), `rcPhotoFaire` (`recopie.js`) ; une copie de l'appli tournée « en vue » : `vueTournee`, `lignesDroites` sur la page au site (`scTournerPage`, `scTournerPageVieux`, `scan.js`) |
| « 📦 Tout rendre » (1.4.20, 405) | `scToutTelecharger` (un zip, `scZip` et `scCrc32`, sans bibliothèque), `scNomFichierED` (« NOM Prénom.html »), `scTitreFichier` (`eleve.js`) ; la colonne « Correction » de la liste École Directe : la note, ou « corrigée », « en cours, N % », « pas commencée » |
| la sauvegarde JSON de toute la rédaction (1.4.20, Paul 13:12) | `svPaquet`, `svFaire`, `svTelecharger`, `svVerifier`, `svProposer`, `svCopieCorrigee` (`avancement.js`) ; au site : `sauvegardes/redactions/<rédaction>/<clé>` ; « 💾 Télécharger la sauvegarde » : la fenêtre de la fin du paquet et « 📋 Le flux » (`#rcSauvegarde`) ; « 📤 Restaurer » la relit (même format que « 📸 Snapshot ») |
| le Bilan avec les stickers (1.4.20, 406) | les colonnes « Lignes » et « Ton temps » : `avLignesTemps`, `avLignesTempsClasse`, `avDureeB` ; « ▸ sa grille » : `avGrilleBouton`, `avGrilleBasculer`, `avGrilleDetail`, `AV_GRILLES` (`avancement.js`) |
| le tableau des élèves au flux unique (1.4.20) | `scAvancement` (la phrase 25, le corrigé 25, la bande 50 au prorata de ses arrêts ; 100 % quand `svCopieCorrigee`) et `avCarteEtat` (« Corrigé » seulement à 100 %) |
| l'aide « ? » (1.4.20, 407) | `RU_AIDES.scan`, `.recopie`, `.bande`, `.bilan`, `.fiches`, `.reglages` ; `aidePoser` choisit l'aide de l'écran ouvert |
| les cadres sur le blanc correcteur (1.4.20) | `rcCalerMots` (`recopie.js`), étape 1 : les mots d'encre choisis par la largeur que leurs lettres demandent et des blancs larges, la place attendue ne fait que départager |
| la bande sur une lettre entière (1.4.24, 626) | `rcBandeLettre` (`recopie.js`) : toutes les lignes bout à bout, chacune ajustée ; ← → dans `rcBandeClavier` sur un sticker de toute la lettre |
| les paragraphes (1.4.24, 632) | `rcParagraphes` (une ligne sautée, un retrait, une ligne d'avant courte sur une fin de phrase ; `l.par` vrai ou faux à la main), `rcParBasculer`, `rcParEtat` (« ¶ Paragraphe », `#rcPar`) ; l'export porte `par: true` ; `RC_CONSIGNE_PARAGRAPHES` (`recopie.js`) |
| la fin de la bande (1.4.24, 633, 638) | `rcBandeNonDecides`, `rcBandeNom` (« Il reste N arrêts : … », Entrée va au premier) ; `rcBandeGarderRq` (Entrée garde les remarques, avec sa confirmation), `rcBandeManque` ; « ✓ Copie corrigée » (`.rc-bande-ok`) (`recopie.js`) |
| la consigne qui demande d'abord (1.4.24, 669) | `RC_CONSIGNE_AVANT`, `RC_CONSIGNE_DOUTE` (« manque », pour le professeur seul), `RC_CONSIGNE_CONTEXTE` (`recopie.js`) ; le contexte gardé : `stContexte`, `stContexteGarder`, `stContexteVoir` (« 📎 Le contexte de l'IA ») (`grille-stickers.js`) ; au site : `redactions/<rédaction>/config/contexteIA` ; l'en-tête au-dessus de la lettre : `rcRapprocherLignes` |
| le commentaire général (1.4.24, 704) | `RC_CONSIGNE_COMMENTAIRE` ; `rcCg`, `rcCgPropose`, `rcCgARelire`, `rcCgCharger` (la proposition de l'IA : `recopie.commentaireIA`), `rcCgRendre` (`#rcCg`, `#rcCgTexte`), `rcCgGarder` (`recopie.js`) ; au site : `copies/<classe>/<élève>/scan/commentaire` ; dans le fichier de l'élève : `.cg` (`eleve.js`) ; `svCopieCorrigee` l'attend (`avancement.js`) |
| la grille faite avec l'IA (1.4.24, 702) | `ST_CONSIGNE_GRILLE`, `stGrilleIA` (« ⇪ Faire la grille avec l'IA », `#stGrilleIA`) ; `stImporter` garde son contexte (`grille-stickers.js`) |
| un sticker enlevé de la grille (1.4.24, 710) | `stRanger`, `stRangerOui` (`etat: "range"`) ; `stArrets`, `stRqVisibles` et le fichier de l'élève ne lisent que `stActifs` ; `stRqRelecture` la montre grisée (`grille-stickers.js`) |
| l'accueil (1.4.24, 642) | `avCarteResumer`, `avCartesResumer` (`avancement.js`, appelé par `synchroniser`) : `copies/<classe>/<élève>/scan/carte` = `{pct, fini}` ; `avAccueil` (dans la page, avant `ruCopieFinie`) : « N corrigée(s) sur M · P % » dans `ruListeSujets` |
| le flux d'en haut (1.4.24) | `rcEtatIA` (`recopie.js`) : « N corrigée(s) » compte `svCopieCorrigee` |
| les flèches de la bande (1.4.25, Paul 16:30) | `RC_PAS_FLECHE` (0,012 de la largeur de la page) et `RC_PAS_FIN` (0,004, avec Maj) dans `rcBandeClavier`, qui appelle `rcBandeGlisser` (`recopie.js`) ; sur un sticker de toute la lettre : `rcBandeLettre`, ligne par ligne |
| l'en-tête de la lettre (1.4.26, Paul 16:40) | `enTete` dans le dessin de la feuille de recopie et `RC_DATE` (`recopie.js`) : la phrase grise sur la seule ligne vide juste au-dessus de la lettre, aucune quand la première ligne recopiée porte une date |
| l'écho du site (1.4.27, Paul 16:53) | dans `synchroniser` : la signature `RU.sig` sous la forme du site (`scFb`), `ruMien` ; dans `ruAbonner` : seules les copies touchées par le message (`touchees`), `ruEchoAncien` (un écho périmé ignoré), `ruGarderLocal` (la copie ouverte gardée sur une décision pas encore enregistrée) (`avancement.js` pour les trois fonctions) ; au banc : le faux hub renvoie chaque écriture (`mjpc_faux_hub_echo`, `gen-maquette.py`), l'épreuve `banc/echo.mjs` |
| « 📂 Mon dossier », feuille par feuille (1.4.28, C14 55) | `scDossierFichiers`, `scParImage`, `scFeuilleParImage`, `scEmpreinteImage`, `scPageProche(hex, avecPhoto)` (`scan.js`) : 8 points au plus, la suivante à 24 |
| après un retour de l'IA, seul ce qui change (1.4.28, C14 66 à 71) | `rcRevenue`, `rcReprise`, `rcRepriseTexte`, `rcPorteeLignes`, `rcVuGarder` (`recopie.vu` : `paras`, `st`), `rcReprendreLigne`, `RC_CONSIGNE_REPRENDRE`, l'export (`envoi.paras`, `envoi.st`, `envoi.reprise` ; « reprendre » dans le fichier), « Rien à envoyer », `rcCompteIA` (`changees`) (`recopie.js`) ; `stSig`, `stDesParagraphes`, `stPorteeReprise`, la fusion dans `stIAReussites` (`plusVu`) et `stIARemarques` (`nouvelle`) (`grille-stickers.js`) ; `rcCgNouveau` (le commentaire côte à côte, `#rcCgPrendre`) ; `svCopieCorrigee` (`avancement.js`) |
| « ▶ La bande », copie après copie (1.4.28, C14 72-73) | `rcABande`, `rcBandeReste`, `rcBandeCopies`, `rcBandeSuivanteAReVoir`, `rcBandeOu` (`#rcBdOu`, `#rcBdAvant`, `#rcBdSuite`), `rcBandeAller`, `rcBandeVoisine`, `rcBandeGlobale` (`recopie.js`) ; les boutons `#btnBande` (haut des scans) et `#btnBandeAccueil` (`gen-maquette.py`) ; Entrée au bout dans `rcBandeClavier` |
| le script des Dylan (1.4.28, C14 74) | sas : aucun (données réelles) ; bloc-notes de la conscience `prive/enquete/vu-dylan.mjs` : écrit `recopie.vu` des 24 copies (les paragraphes du site relu à 16:41) |
| « ⚖ Les points » de la grille (1.4.29, C14 80) | `stTotal`, `stPoint`, `stCases`, `stLignesSeuils`, `stFautesSeuils`, `stBaremeTexte`, `stFautesDit`, `stBaremeRegler` (`#stPts0` à `#stPts3`, `#stSeuilF1-3`, `#stSeuilL1`, `#stSeuilL2`, `#stSeuilL3`, `#stSeuilLmax`), `stBaremeLire` (une case dont la plage ne change pas reste telle quelle ; seuils des lignes entre deux nombres de lignes), `stGrilleAvec`, `stGrilleEcrire` (`config/grille2`, `config/total`), `stBaremeGarder` (« Rien n’a changé »), `stSiNotesChangent` (la moyenne avant/après), `stBaremeReporterChoisir`, `stBaremeReporter` (`grille-stickers.js`) ; banc `banc/points.mjs` |
| la note dans les fichiers des élèves (1.4.29, C14 81) | `scNoteVisible`, `scSansNote` (dans `scEleveDonnees`), la case `#scNoteEleve` dans `scFichiersED`, `scNoteEleveChanger` (`config/noteEleve`) (`eleve.js`) |
| le type d'une faute dit vrai de ses mots (1.4.30, C14 94) | `rcMotsDe`, `rcSansSignes`, `rcTypeTient`, `rcCodeValide`, `rcCodeArret`, `rcCodeMarque`, et le type contrôlé dans `rcLettres` et `rcSeparerAnciens` (`recopie.js`) ; lu dans `scEleveDonnees` (`eleve.js`, les fichiers des élèves) et `avFautes` (`avancement.js`, le bilan) ; banc `banc/types.mjs` |
| la correction détaillée dans les fichiers des élèves (1.4.31, C14 109) | `scDetailVisible`, `scCorrigeDetaille` (dans `scEleveDonnees` : `detail`), la case `#scDetail` dans `scFichiersED`, `scDetailChanger` (`config/correctionDetaillee`), et dans le fichier de l'élève `copieCorrigee` (« 📝 Ma copie corrigée », `#cd`, `.cdv`) (`eleve.js`) ; banc `banc/detail.mjs` |
| plus d'empilement de stickers dans les fichiers des élèves (1.4.31, C14 110) | dans `scEleveLecture` (`eleve.js`) : `memeSig`, un seul cadre pour les mêmes mots, `etoiles` (`.stx`, cliquables, `data-s`) ; le fichier sans script, un seul cadre aussi (`scEleveFichier`) ; banc : trois stickers sur les mêmes mots dans `banc/types.mjs`, vérifiés dans `banc/detail.mjs` |
| une feuille relue sur un autre ordinateur retrouve sa photo (1.4.32, C14 117) | `SC_PROCHE` (20), `SC_ECART` (16), `scDistHex`, `scPageProche` ; à l'ouverture des scans (`scOuvrir`) `scReunirPages`, `scDbOter` (`scan.js`) ; banc `banc/retrouver.mjs` |
| la limite du contexte (1.4.24, l'essai de Paul) | `ST_CONTEXTE_MAX` (1 000 000 de signes) dans `stContexteGarder` (`grille-stickers.js`) : au-delà, l'app le dit |
| le code de l'ancien flux des scans retiré (1.4.20, 401) | les 52 fonctions : sas, branche `c14-poignees`, `banc/outil-fonctions-401.mjs` (l'outil qui les a trouvées) et `banc/ancien-flux-retire-1.4.20.mjs.txt` (les vérifications retirées avec elles) ; la version d'avant : `SAUVEGARDES/redaction-1.4.19-RU-avant-1.4.20-2026-11-02.html` |
| la correction par l'élève (à coder) | drapeau `SC_CORRECTION_ELEVE_CODEE` ; dettes : `docs/MJPC6-DETTES.md`, sas `MANDATS/REDACTION-UNIVERSELLE/A-CODER-CORRECTION-ELEVE.md` |
| le générateur | sas `MANDATS/REDACTION-UNIVERSELLE/maquette/gen-maquette.py` : maquette (faux hub fidèle à Firebase) ; `PROD=1` : le fichier à mettre en ligne, même code, sans faux hub |
| revenir en arrière | `docs/MJPC6-restauration.md`, point de retour du 30/10 (1.1.0-RU, commit `dc045e5`) ; le dernier : avant 1.4.20-RU, 02/11 (1.4.19-RU, `55c27b0a…`) |

## AJOUTS DU 27/10/2026 — PROMOTION `index.html` 8.75.0-⑥ (L'ATELIER, LES RÉDACTIONS DEPUIS LE SITE) ET `redaction.html` 1.1.0-RU (LE PANNEAU COMMUN)

| Quoi | Où |
|---|---|
| l'Atelier sans Pilotage ni Relecture (gardés présents et cachés pour les scripts) | `#ong-pilotage`, `#ong-relecture`, `atVuesAller` ; `atClasseFermer` remet la vue sur l'Atelier (E1, A61) |
| la poignée dans l'écran ; la taille de diapo de la classe gardée | `dimensionner` (E1, A60, A69) |
| surligner, couleur, « À écrire » préparés dans l'Atelier | `#at-surl`, `#at-txt`, `#at-ecr` (E1, A62) |
| les notes du présentateur à l'import, sur toute diapo | l'import du chapitre (E1, A64) ; le prompt 1.0 les fait écrire |
| « Diapo trop pleine » = plus d'une page au tableau | `dr_paginerReference`, `S._tailleClasse` (E1, A71) |
| la question du bilan sans ligne vide | `dr_qSansReponse` (E1, A70) |
| « ✏️ Rédactions » au menu des outils ; le kind `redaction` dans « Lier » ; l'onglet « Rédaction » | `openAdminTool('redaction')`, `loadAppList('redaction')`, `gotoRedaction`, `redactionAdresse`, `redactionClasseDuCours` (E1, A65-A68) |
| le prompt d'injection 1.0 | `MANDATS/PROMPT-INJECTION/PROMPT-INJECTION.md` (sas ; la 0.9 gardée à côté) |
| la Rédaction 1.1 : l'accueil, la rédaction ouverte, Snapshot / Restaurer | `redaction.html` : « Mes rédactions », Pilotage / Données / Réglages (E4, RU16-RU17) |
| revenir à la ⑤ ou à la 1.0.0-RU | `docs/MJPC6-restauration.md`, points de retour du 27/10 (blobs `15fbcd436709`, `9387e271e13b`) |

## AJOUTS DU 28/10/2026 — PROMOTION `index.html` 8.75.0-⑦ : LA COLONNE, LES FEUILLES, LA RÉPÉTITION, LES SÉANCES RÉSERVÉES, IDENTITÉ ET RANG (§12.34-§12.39 — E1, E3, E4)

| Quoi | Où |
|---|---|
| la colonne de gauche de l'Atelier : trois niveaux, l'heure de chaque diapo, la poignée | `atSomInjecterEcrans`, `voletAtelier` (`dr-socle.js`), `#at-arbre-poignee`, clé `mjpc_atelier_colonne_gauche` (E4, A84-A85) |
| la colonne de droite garde sa largeur | `dr-socle.js` (`S.ld`, clé retenue par le navigateur ; E4, A85) |
| la mise en forme des feuilles (G, S, ab, A, la légende), gardée à l'impression | l'éditeur de feuille (`ed2PanneauFeuille`), boutons `#atf-surl`, `#atf-legende`… (E4, A86) |
| la classe, l'heure n/N et la date de l'Atelier et de la répétition : une seule source | `dr_proposer`, `dr_heuresDeLaClasse` (`dr-classe.js`, E1, A87) ; le choix de la classe `#dr-classes-choix` |
| en répétition, les élèves de « CLASSE TEST » | `dr-socle.js`, `dr-atelier.js` (E4, A88) |
| le cahier de textes hors de la classe (échéance, travail prévu, contenu prévu de l'heure) | `dr_cahierHorsClasse` (E1, données), le rendu du bloc `cahier` (E4, A91) |
| une séance réservée à une ou plusieurs classes | le champ `classes` de la séance ; « Pour : … » dans Structure (E1, A79-A82) |
| le lancement ouvre la séance que la case nomme ; identité = clé, ordre = rang | `edtProjeter` (`cel.chCle`, `cel.snum`), `edtLancer`, `dr_estCetteSeance`, `seRangDe`, `rangVu` (E1, A83, A89, A90) |
| les captures avant / après de la ⑦ | sas : `TRANSCRIPTS/C13/pieces/T268-01` à `T268-09` |
| revenir à la ⑥ | `docs/MJPC6-restauration.md`, point de retour du 28/10 (blob `40eedf2fd815`) |

## AJOUTS DU 27/10/2026 — PROMOTION `correction_dictee.html` 6.7.0-L18 : TOUTE LA LARGEUR (13 · 61, E4)

| Quoi | Où |
|---|---|
| les écrans du professeur sur toute la largeur | `correction_dictee.html` : `.container-wide`, `.container.corr-prof` (CSS, « [L18 · 13 · 61] ») |
| une ponctuation ne commence jamais une ligne (grille du prof et de l'élève) | `collesL18`, `collesL18Cache`, `grouperL18`, `.mot-colle-l18` |
| ↑ / ↓ en mode texte | `deplacerL8` (le sens exigé au second tri) |
| la livraison, la note, les bancs | sas, branche `l18-largeur` : `LIVRAISONS/DICTEE-CORRECTION/L18-largeur/` (`NOTE.md`, `bancs/cap_l18.py`, `captures/`) |
| les sept bancs à données réelles (codes seulement) | sas : `TRANSCRIPTS/C13/pieces/T263-l18-sept-bancs-sur-les-donnees-reelles.txt` |
| revenir à 6.7.0-L17-1q3 | `docs/MJPC6-restauration.md`, point de retour du 27/10 (blob `c46a514e5a16`) |

## AJOUTS DU 27/10/2026 — MISE EN LIGNE DE LA RÉDACTION UNIVERSELLE 1.0.0-RU (`redaction.html`, E4)

| Quoi | Où |
|---|---|
| l'app (le professeur) | `redaction.html?mode=prof` — sans `id` : la liste des sujets ; `&id=<id interne ou nom court>` ; `&classe=<clé ou nom>` ; `&vue=preparer` ; `&test=1` |
| un sujet au hub | `/redactions/<id interne « sujet_… »>/config` (format `mjpc-redaction-sujet/1`), `copies/<clé classe>/<clé élève>`, `suivi/<clé classe>`, `validations/<clé>` ; les phrases communes lues : `/redactions_communes/validations` |
| « ➕ Nouveau sujet » (« Vérifier », « Créer ») | `ruVerifierNouveau`, `ruValiderSujet`, `ruCreerNouveau` |
| « Préparer le sujet » (aucune fiche avec une phrase non lue) | `ruPreparer`, `ruPrepRendre`, `ruPrepValider`, `ruPrepCase` ; `ruPhrasesNonLues`, `ruFicheBloquee` |
| l'identité d'une copie (id, clés, dates) et « Rattacher » | `idCopie`, `synchroniser` ; la zone « copie sans élève » du tableau de bord |
| le JSON de la lettre de la Grande Guerre (à coller dans « Nouveau sujet ») | `LIVRAISONS/REDACTION/sujets/lettre-grande-guerre.json` (sas, main) ; celui de Dugain : `sujets/dugain.json` (sas, branche `redaction-universelle`) |
| le prompt qui fait écrire un sujet à une IA | dans l'app : « ＋ Nouvelle rédaction » → « Copier le prompt » (`ruPromptSujetCopier`, `ruPromptSujet` : `mjpcPromptComposer` avec `RU_PROMPT_SUJET_TACHE`, `MJPC_PROMPT_CADRAGE`, `RU_PROMPT_SUJET_FORMAT`, `ruPromptSujetCompetences`) ; ses sources : sas `MANDATS/REDACTION-UNIVERSELLE/maquette/grille-stickers.js` (C20-M1, complément 8) et le prompt rédaction 1.0, `MANDATS/REDACTION-UNIVERSELLE/PROMPT-REDACTION.md` (sas, branche `redaction-universelle`) |
| le banc | `LIVRAISONS/REDACTION/banc/banc-ru.mjs` (sas, branche `redaction-universelle`), RU0-RU15 |
| ce qui reste | `LIVRAISONS/REDACTION/NOTE.md` « Ce qui reste » ; 538 et 553 chez Paul ; l'accès depuis le portail (§12.32, E1) |
| revenir en arrière | `docs/MJPC6-restauration.md`, point de retour du 27/10 : retirer `redaction.html` |

## AJOUTS DU 27/10/2026 — PROMOTION `index.html` 8.75.0-⑤ : LES CLASSES PAR LEUR CLÉ, « NOUVEAU CHAPITRE », LA PHRASE DE L'ACTIVITÉ EN COURS (§12.30, §12.31 — E1, E2, E3)

| Quoi | Où |
|---|---|
| trouver une classe par sa clé, son nom ou son nom simplifié (les classes créées dans le panneau ont une clé simplifiée : `3_franklin_aretha`…) | `edtCleClasse` (E1, 13 · 51) ; toutes les lectures de l'emploi du temps passent par elle, l'heure jouée comprise (`_drCleHeureDe` / `edtCleHeure`, A59) ; côté déroulé `dr_slugDe` (E2) |
| « (proposition) » seulement pour un double | `chInjecterConfirme` (E1, 13 · 49) |
| « 📚 Nouveau chapitre » sans la clé | `chOuvrir` (E1, 13 · 50) |
| la phrase « L'activité en cours : … » sous la tête de la séquence | `dr_phraseActivite` (E2, §12.30) |
| les mesures par le geste | `LIVRAISONS/INTEGRATION/E3/bancs/banc-1228.mjs` (`MJPC_CAS=30,51,49,50,39`, 168/168) ; paires `TRANSCRIPTS/C13/pieces/T231-01…05` (sas) |
| le contrat | `MANDATS/INTEGRATION-DEROULE/CONTRAT.md` §12.30, §12.31 (sas) |
| revenir à la 8.75.0-④ | `docs/MJPC6-restauration.md`, point de retour du 27/10 (blob `a8251813942b`) |


## AJOUTS DU 27/10/2026 — PROMOTION `index.html` 8.75.0-④ : TOUT L'ÉCRAN, LES CINQ DETTES, LA SIMPLIFICATION (§12.27, §12.28, §12.29 — E1-E4)

| Quoi | Où |
|---|---|
| l'écran « la classe en cours » : l'heure lancée depuis la case de l'emploi du temps se joue là (ni Structure, ni Atelier, ni Mes chapitres) ; « ↗ Le site dans un nouvel onglet » | `atClasseEnCours`, `atClasseTient`, `atClasseMarquer` (E1, §12.28-3a, 13 · 41) |
| la garde du navigateur pendant l'heure ; le bandeau « Heure en cours avec les … — Reprendre l'heure » dans un autre onglet ; la reprise à l'endroit exact | E2, `dr-classe.js` (§12.28-3c/d/e, 13 · 41) ; pointeur `/site/cours_actif` ; la case : `dr_edtReprendre` |
| le « ? » de chaque écran du prof (bord droit, mi-hauteur ; touche « ? », Échap) | `aideCle`, `aideRendre`, `aideSuivre`, `AIDE_ECRANS` / `AIDE_FIL` (produits depuis `MANDATS/CINQ-DETTES/AIDE-PAR-ECRAN.md` par `LIVRAISONS/INTEGRATION/E1/outils/aide-ecrans.mjs` — ne pas éditer à la main), style `.aide-q` (E1, 13 · 43 ; 13 · 47 ouverte : il ne se voit pas) |
| mode test : ce qu'on publie se voit dans l'emploi du temps | `_siteGet` en mode test : l'arbre lu recompose les feuilles écrites au magasin de test (E1, 13 · 39 ; mesuré pour Dylan seulement) |
| « Fin de l'heure », l'étape 2 dit ce qu'elle attend | `dr_finCompte` (E2, 13 · 40) |
| le récit d'une seule activité : « Cette heure, on a fait » | `dr-recit.js` (E4, 13 · 42, garde RC22) |
| à T-5, une seule chose s'ouvre : la séquence « Fin de l'heure », à droite ; la barre du bas n'existe plus | `palier0` (E2) ; `alerteFermer` tolère une barre absente (§12.29 S1) |
| préparer le cahier : « ❄ Préparer le cahier », « Plus tard », « Montrer le cahier à la classe », « Retour au cours » ; l'écran garde sa forme | `dr_montrerCahier` (E2), la séquence dans la colonne de droite (E1) — §12.29 S2-S3 |
| les noms : « ⧉ Ce que voit la classe », « 🖥 Ouvrir le tableau », « Reprendre l'heure » | §12.29 S4 |
| la répétition dans l'Atelier, sans gestes de classe ; l'Atelier ne lance plus d'heure | §12.29 S5 ; `AUDITS/INTEGRATION-DEROULE/parcours.mjs` P5 |
| tout l'écran, tout le temps | §12.27 : panneau prof bord à bord (12 · 87), ↻ ✕ dans la carte (12 · 88), la rangée de l'emploi du temps (12 · 212), la page du niveau, `#hclasse` (13 · 38), la fenêtre du tableau sans écran du prof (13 · 44), « Voir dans l'arborescence » (13 · 45) |
| les mesures par le geste | `LIVRAISONS/INTEGRATION/E3/bancs/banc-1228.mjs` (316/316), `banc-1227.mjs` (801/801), aux quatre tailles |
| le contrat | `MANDATS/INTEGRATION-DEROULE/CONTRAT.md` §12.27, §12.28, §12.29 ; `MANDATS/SIMPLIFIER/CADRAGE-26-10.md` (S1-S5 et le mot de Paul) |
| revenir à la 8.75.0-③ | `docs/MJPC6-restauration.md`, point de retour du 27/10 (blob `f0cbc31fe81f`) |


## AJOUTS DU 25/10/2026 — PROMOTION `index.html` 8.75.0-② : LA RÉACTIVATION CONSTRUITE (§12.22, §12.25, §12.26 — E1-E4)

| Quoi | Où |
|---|---|
| la diapo « Où en sommes-nous ? » : son contenu (quatre blocs « La dernière fois », « À reprendre », « Les notions », « Le travail » — constante `DR_REACT_TITRES`), construite depuis l'heure jouée d'avant | `dr-recit.js` (inliné dans `index.html`) : `dr_reactivationConstruire(h)`, `dr_reactivationPreparer(h, cb, { cle, paquet })` (le paquet local de la clôture prime sur le hub), `dr_reactivationModifiee(e)` / `dr_reactivationRetour(e)` (« ta version » / la version calculée `construite.calculee`) — E4 ; gardes RC10-RC21 (`LIVRAISONS/INTEGRATION/E4/bancs/`) |
| quand elle naît et où elle vit | à la **clôture** de l'heure h, pour l'heure h+1 : `dr_cloreFin` → `dr_reactApresCloture` → `dr_reactPoser` + `dr_reactEcrireCopie` (`dr-classe.js`, E2) ; **dans la copie de classe seulement** : `C/ecrans` (`deroule_joue/<classe>`), eid `react-h<n>-s<clé>`, `role: 'reactivation'` ; jamais dans le déroulé du chapitre (`dr_normaliserTrame`, `dr_derouleDe`, le versement la sautent — `dr-socle.js` / `dr-atelier.js`, E1, garde A36) ; clôture manquée → construite à l'ouverture (`dr_reactOuvertureAssurer`) |
| la voir avant de lancer, l'écrire, « ta version », ↩ | l'écran « Où en est la classe » (case de l'EDT de l'heure h+1, sans lancer) : la puce « 1. Où en sommes-nous ? » (`#o-react-voir`) → `dr_reactVoir` / `dr_reactApercuRendre` (rendu par `rendre`, jamais `pousser` : rien au tableau, rien au journal) ; l'écriture = le geste du pilote armé avant le lancement (`p8ReactAvantLancement`, `brancherAtelier`, `ecrireDansDiapo` — `dr-atelier.js`, E1) → `dr_reactModifiee` réécrit `C/ecrans` ; l'entête du pilote `#react-entete` : « ↶ Où en est la classe » (`dr_reactRetour`), « ta version » + ↩ `#react-calculee` (`dr_reactRetourCalculee`) — jamais au tableau |
| « Ouvrir par la réactivation » oui / non, le réglage par séance | le bouton de l'écran d'ouverture (`dr_reactBoutonHtml`, `dr_reactBrancher`, E2) ; le réglage `B/deroule/reactivation` = `'oui'` / `'non'` (`dr_reglageReactivation`, porté par `dr_derouleDe`, écrit par `dr_ecrire`), défaut oui ; au lancement `dr_reactInserer` lit la copie (« non » : retirée de la copie) ; le récit : « On a ouvert l'heure par la réactivation : on a rappelé … » (E4) |
| les mesures par le geste | `LIVRAISONS/INTEGRATION/E3/bancs/banc-1226.mjs` (U1-U6 : clôture → copie ; voir sans lancer ; modifier → « ta version » ; ↩ ; l'Atelier sans elle ; l'élève rien avant), `mesure-react-piece.mjs` (hub brut), `mesure-react-charge.mjs` (hub chargé, 13 · 34) ; chez la conscience `TRANSCRIPTS/C13/pieces/T148-react-charge.mjs`, `T157-banc-1226-probe.mjs` |
| le contrat | `MANDATS/INTEGRATION-DEROULE/CONTRAT.md` §12.22 (le cadrage), §12.25 (les tranchages), §12.26 (vue et modifiée avant le lancement — les mots de Paul du 25/10) |
| les dettes promues avec | 13 · 32 (`_drProchainCreneau` retirée), 13 · 33 (rien de coupé), 13 · 34 (titre de bloc avec sa première ligne), 13 · 35 (pas de doublon « Apprendre » / « Les notions ») ; reste ouverte : 13 · 12 (E3, décidée par Paul le 25/10) |
| revenir à la 8.75.0-① | `docs/MJPC6-restauration.md`, point de retour du 25/10 (blob `705c07c06508`) |
| **8.75.0-③ (26/10)** — l'aperçu de la réactivation avant le lancement paginé comme le pilote (« page i / n », ‹ ›, Maj+←/→, la première page d'abord ; sans la zone « ✎ ») | `dr-classe.js` : `dr_reactApercuRendre` (`et.ecrire = false`, `et.pages` recalculées, `S.page` / `S.pagesCourantes`), `dr_reactVoir`, `dr_reactRetour` — dette 13 · 36 (E2 poussée 37) ; mesure E3 `banc-1226.mjs` U2 ; revenir à la ② : point de retour du 26/10 (blob `ffbdab35fa43`) |

## AJOUTS DU 23/10/2026 — PROMOTION `index.html` 8.75.0-① : LE DÉROULÉ INTÉGRÉ (E1-E4)

| Quoi | Où |
|---|---|
| le déroulé dans le site : socle, Atelier, Pilotage, tableau, récit, recyclage | `index.html`, les huit modules inlinés par `AUDITS/INTEGRATION-DEROULE/assembler.mjs` depuis `LIVRAISONS/INTEGRATION/dr/` (sas, branche `integration`) : `dr-socle.js` (`dr_*`, `aller`, `devoiler`, `ordreHeure`), `dr-atelier.js` (`p8*`, notes présentateur, « À régler »), `dr-classe.js` (`dr_lancer`, `lancerHeure`, `ouvrirFin`, la clôture), `dr-tableau.js` (`?vue=tableau`), `dr-recit.js` (le récit, RC1-RC9), `dr-recyclage.js`, `dr-gabarit.js`, `dr.css` |
| lancer l'heure depuis l'emploi du temps | la case → « Préparer » / « Lancer » → `edtLancer` → `dr_lancer` (contrat §12.7, E2) ; le Pilotage s'ouvre (12 · 05 réglée) |
| la fin de l'heure, le cahier de textes, le travail à faire | `ouvrirFin` (`dr-classe.js`), sept étapes ; `deroule.travail["N"]` proposé au T-5 |
| la Relecture (le récit, ce qui s'est passé, le papier, le chapitre) | `dr-recit.js` ; elle lit la copie de classe `C/ecrans`, jamais la trame (13 · 8) |
| l'import d'un chapitre au contrat du prompt | `chValiderChapitre`, `atP2ValiderDeroule`, `chCalculerEcritures` (`index.html`, E1) : les refus mot pour mot du prompt, `fil` « langue », le bilan sans réponse attendue, la diapo du bilan à trois blocs et ses `notes` |
| le prompt d'injection (la pièce que Paul donne à une conversation pour créer un chapitre) | `MANDATS/PROMPT-INJECTION/PROMPT-INJECTION.md` (sas, v0.9) ; la preuve sur pièce : `LIVRAISONS/INTEGRATION/E4/prompt/` (`chapitre-3e-au-contrat.json`, `au-contrat.mjs`, captures) |
| le contrat de l'intégration, ses décisions §12.1-12.24 | `MANDATS/INTEGRATION-DEROULE/CONTRAT.md` (sas) |
| le banc unique et les contrôles | `AUDITS/INTEGRATION-DEROULE/banc.sh` (assemblage, collisions, parcours P0-P12, mode test, K1-K13 par `AUDITS/CONTROLES-DEROULE/controles.mjs`) ; les épreuves `epreuves/banc-sur-integration-<commit>.txt` |
| l'audit final de la conscience | `AUDITS/INTEGRATION-DEROULE/AUDIT-FINAL.md` (sas) ; transcript `TRANSCRIPTS/C13/TRANSCRIPT-C13.md` tours 97-138 |
| ce qui n'existe pas encore | les feuilles du chapitre (`dr_feuilles()` vide : une fiche se lie par clic droit) ; le contrat de pilotage des pages HTML (`mjpc-page` / `mjpc-etape`, L5) ; la réactivation construite (§12.22, après ce promeus, E2/E4) ; l'animation en accéléré du mode test (144) |
| revenir à la 8.74.0-④ | `docs/MJPC6-restauration.md`, point de retour du 23/10 (blob `551ee1cc2aec`) |

## AJOUTS DU 28/10/2026 — PROMOTION `index.html` 8.75.0-⑧ (§12.41-§12.61, 13 · 89)

| Quoi | Où |
|---|---|
| la répétition envoyée au tableau distant | `DR_REP`, `/site/repetition/…` (`dr-atelier.js`) ; `dr_tabLirePointeur` (`dr-tableau.js`) (E1, A92) |
| la vidéo, les images et les PDF de la clé ; la garde vraie ; plusieurs clés | `DR_CLE`, `showDirectoryPicker` gardé en IndexedDB, `dr_videoBrancher`, `dr_cleEtatFichier`, `/site/cle_vue` (E1, A95) |
| « Déposer en ligne » (le relais) | `mjpcDeposerEnLigne`, `mjpcRelais`, `MJPC_RELAIS_URL` (à poser) ; le relais `LIVRAISONS/INTEGRATION/E4/relais/depot.gs` au sas ; préfixe `m2:` (`dr_mediasAdresse`) |
| les trois anciennes lignes Drive, en lecture | `openItem`, `_openAtelierFromList` (`_ligneDriveExiste`), `ed2Papier`, `dr_recitUrlDe` (13 · 88) |
| ⏱ et 👥 sous la diapo ; la répétition avec 3E Charles de Gaulle | `dr-gabarit.js`, `dr_classeTest` (`dr-socle.js`) (E1, A102) |
| l'horloge de la case et « aller à 5 minutes de la fin » (De Gaulle) | `dr_horlogeCase`, `now()` (`dr-socle.js`) (E4, A104) |
| la règle du redessin : poser seulement ce qui change | `dr_poseSi`, `dr_classeSi` (`dr-socle.js`) ; `tick`, `#rep-ou`, `dr_tabVeiller` (1 s), `aideSuivre` au geste (contrat §12.56) |
| rien d'incorrigeable au tableau ; « retirer du tableau » ; le journal avant / après | contrat §12.59 (E4, A105) |
| l'Atelier abonné au chapitre, écrit diapo par diapo | contrat §12.60 (E1, A106) |
| le numéro de chapitre : le rang, pas la clé | `ordDe` dans `ed2Papier` et neuf autres libellés (13 · 89) |
| revenir à la ⑦ | `docs/MJPC6-restauration.md`, point de retour du 28/10 (blob `c18274d14127`) |


## AJOUTS DU 29/10/2026 — PROMOTION `index.html` 8.76.0-⑨ (§12.62, §12.65, §12.66)

| Quoi | Où |
|---|---|
| « Ce que la diapo déclare » ouverte ; « hors activité » ; la réactivation grisée dans les rôles | `droiteAtelier`, `rendreDroiteAtelier` (`dr-socle.js`, `dr-atelier.js`) |
| la diapo vierge (insérer avant / après) | `insererDiapoApres` et son pendant « avant », `menuAtelierDiapo` (`dr-atelier.js`) |
| les quatre diapos d'ouverture, posées par le site, retirables | `DR_INV`, `dr_invPoser`, `dr_estInvariable`, `deroule/retraits` (`dr-socle.js`) |
| la colonne de l'Atelier : renommer, masquer, glisser, sélection, copier-coller | `voletAtelier`, `brancherMenus`, `menuAtelierDiapo` (`dr-socle.js`, `dr-atelier.js`) |
| le tableau distant en mode test | `/site/tableau_test` ; `DR_REP`, `dr_repTest` (`dr-atelier.js`) ; `dr_tabPointeur` (`dr-tableau.js`) |
| la clôture vers l'emploi du temps, « Relire l'heure » | `dr-classe.js` (la bande de confirmation, `DR_CL.closConf`) |
| la clé USB en bas à droite de l'écran d'attente | `dr_tabPoser`, `#ses-tab-cle` (`dr-tableau.js`) |
| les sondes de la ⑨ | sas `LIVRAISONS/INTEGRATION/EX/bancs/sonde-1262.mjs`, `sonde-1266.mjs` ; banc étapes 6 et 7 |
| revenir à la ⑧ | `docs/MJPC6-restauration.md`, point de retour du 29/10 (blob `9c7935a03892`) |

| le tableau distant en plein écran au premier geste (8.76.1-⑨) | `dr_tabPleinEcran`, `dr_tabPoser` (`dr-tableau.js`) ; revenir à la 8.76.0 : `docs/MJPC6-restauration.md` (blob `41ecb48a02b2`) |

## AJOUTS DU 29/10/2026 — PROMOTION `index.html` 8.77.0-⑩

| Quoi | Où |
|---|---|
| projeter une feuille du site au tableau | `dr_docsPanneau`, `dr_recitDocuments`, `dr_docHtmlRef` (`dr-*.js`, ex-dix point 1) |
| l'étiquette d'activité envoyée entière, lisible, corrigeable en répétition | `actHtml`, `.mur .act` (ex-dix point 2) |
| le minuteur unique sous la diapo, couleurs, pause, son ; le flux du tableau distant | `#bchrono`, `dr_minuteur…` ; EventSource du hub dans `dr-tableau.js` (ex-dix point 3) |
| la participation à 0 au tableau distant | `et.qui` (ex-dix point 4) |
| « Annuler cette heure » | ex-dix point 5 (`dr-classe.js`) |
| la sonde de la ⑩ | sas `LIVRAISONS/INTEGRATION/EX/bancs/sonde-10.mjs` ; banc étape 8 |
| revenir à la 8.76.1 | `docs/MJPC6-restauration.md` (blob `5a46178a0fa5`) |
| la correction sur les scans (maquette, C13 tour 399) | sas `MANDATS/REDACTION-UNIVERSELLE/maquette/` : `T399-maquette-redaction-scans-v14.html` (md5 6b98905472853a3911016689bbd6a888, C14 tour 6 : = 1.2.3, le faux hub refuse comme le site un nom avec . # $ / [ ] ; avant : v13, md5 260472fad5dd, tour 416 ; les stickers en maquette seule : `T417-maquette-stickers.html` (la grille remplie par les stickers, couleurs et liens, tour 417 ; T416, étiquettes, md5 7e620651828e), code `stickers.js` (inclus avec `STICKERS=1`, jamais en `PROD=1`), captures `banc/capture-stickers.mjs` → `banc/captures/21-st-*.png` (T417 ; `20-st-*` : T416) ; v12 30de9f48a75d, tour 413 ; v11 16c94831f92a, faux hub fidèle à Firebase ; v10 ce6f2a6bd513, v9 dfa3c3599bf1, v8 1b6f66eb7dba, v7 eb17b05ddaed, v6 886e465b0041, v5 09b730c238bb, v4 9e8daa11591c, v3 8a25514aac73, v2 04afe6b10dc0, v1 adf1e959507d), générateur `gen-maquette.py`, code `scan.js` · `eleve.js` · `scan.css`, grille `grille2.json`, banc `banc/banc.mjs` (48 / 0), infobulles `banc/infobulles.mjs` (355 éléments, 0 sans), la 1.2.1-RU (en ligne depuis le 30/10 12:34, commit `fd6fbc4`) `LIVRAISONS/REDACTION/redaction-1.2.1-RU-candidat.html`, la 1.2.2-RU (en ligne depuis le 30/10 14:53, commit `413d235`) `LIVRAISONS/REDACTION/redaction-1.2.2-RU-candidat.html` (md5 d46ecf46557d) (md5 b0d4584e512a, refaite à l'identique par `PROD=1 VERSION=1.2.1-RU python3 gen-maquette.py <base 1.1.0> …`), captures construites `banc/capture-1409.mjs` (la copie à la largeur), `banc/capture-questions.mjs` (la question et sa case), `banc/capture-alerte.mjs` (l'alerte des lignes), la passation de la n°13 à la n°14 `MANDATS/PASSATION-C13-C14.md` (30/10), les outils `MANDATS/REDACTION-UNIVERSELLE/outils/` (`sas.sh`, `fumee.mjs`), la correction par l'élève à coder `MANDATS/REDACTION-UNIVERSELLE/A-CODER-CORRECTION-ELEVE.md` (drapeau `SC_CORRECTION_ELEVE_CODEE`, lecture seule `scEleveLecture`), paquets inventés `paquet-essai.pdf` · `paquet-reperes.pdf` |
| le fichier d'essai École Directe | sas `MANDATS/REDACTION-UNIVERSELLE/ecoledirecte/essai-ecoledirecte.html` |

## AJOUTS DU 01/11/2026 — CONSCIENCE n°16 : les dettes du déroulé
| quoi | où |
|---|---|
| l'ordre du bloc question (la question, les réponses des élèves, la réponse préparée tout en bas) — **pour la classe**, Paul : « J'affiche la question, les élèves participent et je prends leur participation, PUIS seulement j'affiche la réponse académique » | `rendre`, branche `b.t === 'question'` (`dr-socle.js` ; `index.html` 8.77.1-⑩, `hPrep`, classe `q-prep`) ; le fil : `elements` (inchangé) |
| la passation, les dettes mesurées, le cadrage restant, le mandat du bloc question | sas `MANDATS/PASSATION-C14-C16-DEROULE.md`, `MANDATS/DEROULE-01-11/` |
| la sonde par le geste du bloc question | sas `LIVRAISONS/DEROULE-01-11/QUESTION-ORDRE/sonde-question.mjs` (branche `integration`, étape 9 de `banc.sh`) |
| le transcript de la conscience n°16 | sas `TRANSCRIPTS/C16/TRANSCRIPT-C16.md` |

## AJOUTS DU 02/11/2026 — CONSCIENCE n°16 : 8.78.0-⑪ (les diapos d'ouverture, le fil, les flèches et la molette, le retour sûr)
| quoi | où |
|---|---|
| le fil de la séance (le trait et son point, sur toutes les diapos, au pilote, au tableau, dans l'Atelier) — **pour la classe**, Paul (01/11 23:24) : « ce point indique où on en est dans la séance. Il faudrait qu'il y ait ça sur toutes les diapos et que ça descende au fur et à mesure des diapos » | `dr_filPour`, `dr_filDe`, `dr_filHtml`, `dr_filOrdre` (`dr-fil.js` ; `index.html` 8.78.0-⑪) ; la marge du fil (5,2 % / 2 %) dans `dr.css` |
| les flèches de la colonne (la colonne qui a la main, le trait d'or) et la molette (un cran = une diapo) — « le même comportement que dans diaporama » | `DR_FIL`, `dr_filColonneTouche`, `dr_filPas`, `dr_filMolette`, `dr_filGardeAcceptee`, `dr_filGardeLibre` (`dr-fil.js`) |
| les diapos d'ouverture au canon (présentation du chapitre, compétences, parcours, début de séance, problématique) | `dr_invPoser`, `dr_invContenu` (`dr-socle.js`) ; `dr-ouverture.js` ; contrat sas `MANDATS/INTEGRATION-DEROULE/CONTRAT.md` §12.67, §12.76 ; canons `MANDATS/CANONS-DIAPOS/` |
| la copie de la classe lisible par la 8.77.1-⑩ (le retour sûr) | `dr_copiePourHub`, `dr_copieDuHub`, `dr_ouvLisibleCopie` ; `ouvCanon`, `ouvRetraits`, `deroule/ouvAttente/<eid>` (`dr_invEnAttente`) |
| la reprise après F5 sur le vrai hub (les listes vides que le hub ne range pas) | `dr_etatRempli`, `dr_parDiapoRempli` (`dr-classe.js`) |
| le tableau plus haut qu'une diapo, en pages | `paginer`, `dr_tabPages`, `DR_PAGE_ELS` (`dr-socle.js`) |
| l'image pleine entre la marge du fil et le bord droit | `dr.css` (`.ecran.plein-img .img`), `dr_imageAjuster` |
| les mandats et NOTE de la nuit du 01 au 02/11 | sas `MANDATS/DEROULE-01-11/` ; `LIVRAISONS/DEROULE-01-11/{DIAPOS-OUVERTURE,FIL-NAVIGATION,RETOUR-SUR,QUATRE-DETTES}/NOTE.md` (branche `deroule/diapos-ouverture`) |
| les sondes par le geste (banc étapes 10, 11, 12) | sas `LIVRAISONS/DEROULE-01-11/DIAPOS-OUVERTURE/`, `FIL-NAVIGATION/sonde-fil.mjs`, `RETOUR-SUR/sonde-retour.mjs` ; la sonde des quatre dettes `QUATRE-DETTES/sonde-dettes.mjs` (hors banc) |
| la 8.77.1-⑩ corrigée de la reprise (le point de retour pour une vraie classe) | sas branche `reprise/8771`, `LIVRAISONS/REPRISE-8771/index.html` (md5 `f70b6661243038482c9b0280c379ca71`) et sa NOTE |
| revenir à la 8.77.1-⑩ | `docs/MJPC6-restauration.md` (blob `422011fbb3fd`) |
| **le journal des micros** (les mises en ligne faites par dérogation, avec ou sans banc ; le marqueur « -micro » dans la version) — Paul, 02/11 08:21 : « afin de savoir plus tard si un bug n'a pas été introduit par la dérogation à la règle » | `docs/MJPC6-MICROS.md` |
| en jeu (l'heure lancée, la répétition), ni la molette ni les flèches de la colonne ne changent de diapo — la dette ⑱, micro n°1 (8.78.1-⑪-micro) | `dr_filEnJeu`, `dr_filColonneTouche`, `dr_filMolette` (`dr-fil.js`) ; sas `micro/molette` `044331a` |
| l'ordre des diapos d'ouverture de la première séance (la problématique juste après la présentation du chapitre) et « Notre problématique » — micro n°2 (8.78.2-⑪-micro) | `DR_INV_ORDRE_PREMIERE`, `dr_invPoser` (`dr-socle.js`) ; `dr_ouvContenu`, rôle `problematique` (`dr-ouverture.js`) ; sas `micro/molette` `da11a4c` |
| revenir à la 8.78.0-⑪ ou à la 8.78.1-⑪-micro | `docs/MJPC6-restauration.md` (blobs `01797d0074f0`, `f6ad6e3c7c30`) |

| rien de ce que le site écrit au hub ne porte une clé que le vrai hub refuse (`.` `#` `$` `[` `]` `/`) : la scène, l'image du tableau du mode test, la répétition (la correction en direct, ㉘, 8.79.0-⑫) | `dr_clesVersHub`, `dr_clesDuHub` (index.html l. 20274) ; lus dans `dr_tabSceneRecue` ; écrits par `dr_sceneAuto`, `dr_ttEmettre`, `dr_repEcrire` |
| la photo du prévu de l'emploi du temps et son archive (les cases rangées par libellé, qui peut porter un point) — 8.79.0-⑫ | `edtClesVersHub`, `edtClesDuHub` (l. 23934) |
| aucun mot de l'interface n'entre dans un texte de Paul ; un texte déjà sali, signalé dans « À régler » (㉙) | `dr_texteEcrit` (l. 19450), `dr_motsInterface` (l. 19038) |
| en jeu, → montre chaque page d'un tableau en pages avant la diapo suivante, ← revient page par page (㉜) | `dr_pageEnJeu`, `DR_PAGE_DERNIERE` (l. 18382) |
| « À régler » : un tableau mesuré page par page, le défaut dit avec sa page, sa rangée, sa case et son geste ; « Couper le schéma » pour la tête de chaque forme, jamais un tableau (㉝) | `dr_tabDefauts`, `DR_TETE_FORME` (l. 19051) |
| une rangée plus haute qu'une page continue sur la suivante, coupée entre deux lignes (⑭) | `dr_tabTranches`, `dr_tabTranchePoser` (l. 18162) ; voyagent avec les pages (`et.tranchesP`) |
| les colonnes d'un tableau en pages ne bougent plus d'une page à l'autre (⑮) ; la ligne du titre posée avant la mesure | `dr_tabFiger`, `dr_tabAncrer` (l. 18176), `dr_titrePoser` (l. 19615) |
| la colonne des vignettes redessinée après la fenêtre du tableau (⑯, 80 ms) | `dr_voletApres` (l. 19623) |
| comparer comme le hub range (sans vide, clés triées) : le témoin « déroulé intègre » (⑰) et le faux conflit de l'Atelier (⑲) | `dr_commeLeHub`, `dr_empreinteHub` (l. 20335) |
| revenir à la 8.78.2-⑪-micro | `docs/MJPC6-restauration.md` (blob `e497ef8d5a45`) |
| une session lancée (la vraie heure, l'essai en mode test, la répétition) est annoncée sur tout appareil : le bandeau « Heure en cours avec les … — Reprendre », « Essai en cours (mode test) — … — Reprendre », « Répétition en cours » ; chaque page du prof suit les annonces au hub (㉞, 8.80.0-⑬) | `dr_sesVeilleDemarrer`, `dr_sesBandeau`, `dr_sesTexte` (l. 23152) ; `sesReprisePeindre` (l. 24045) |
| le bandeau ne recouvre rien : le panneau prof, l'Atelier, l'emploi du temps, la visionneuse descendent de sa hauteur (㉞) | la règle `html.ses-reprise-on .tprof-overlay, …` (`dr.css` bloc E2) ; `sesRepriseDecaler` (l. 24064, la veille d'1 s) |
| l'état vivant de la session au hub, écrit après chaque geste et suivi par les autres appareils : l'heure `…/deroule_joue/<classe>/vif`, l'essai `/site/tableau_test/vif`, la répétition `/site/repetition/vif` ; la fusion sur la bonne base (rien ne se perd quand trois appareils agissent dans la même seconde) ; un état reçu qui ne change pas l'image de la classe se pose pendant une frappe (㉞) | `dr_sesEnvoyer`, `dr_sesEnvoyerMaintenant` (l. 22833), `dr_sesRecu` (l. 22883), `dr_sesPoserAutour` (l. 22948), `dr_sesFus` (l. 22983), `dr_sesAppliquer` (l. 22995) ; `dr_sesEcouter` (l. 22775) |
| « qui a la main » : un geste à l'ordinateur prend la main ; la télécommande la reprend par « Reprendre avec la télécommande » ; sans la main, « Télécommande désactivée : l'ordinateur a repris la main » ; à l'ordinateur, « La télécommande a la main » ; le tableau ne suit que l'appareil qui a la main (㉞, Paul 16:19) | `dr_sesMainAfficher` (l. 22932), `dr_tcPrendreMain` (l. 23382) |
| la télécommande par le QR : « 📱 » sur le pilote, la fenêtre du QR qui se ferme au scan, le téléphone `?telecommande=1&qr=<nonce>` qui reprend la séance (◀ ▶, ❄ Geler, qui a parlé, le minuteur) ; le nonce au hub `/site/telecommande/<nonce>` (en essai, sous `/site/tableau_test/`) (㉞, Paul 14:59) | `dr_tcQrOuvrir` (l. 23253), `dr_tcQrFermer`, `dr_tcDemarrer` (l. 23314), `dr_tcMaj` (l. 23338), `dr_tcGeste` (l. 23384), `dr_tcMinut` |
| la répétition déclarée et repilotable, « ■ Arrêter » partout (㉞) | `dr_repEmettre` (l. 19613), `dr_repTableauDebut`, `dr_repTableauFin` |
| reprendre l'essai d'un autre appareil (cet appareil passe en mode test le temps de l'essai) ; jamais deux sessions d'une même séance (« Rejoindre la séance en cours ») (㉞) | `dr_sesReprendreEssai` (l. 23110), `dr_sesDemander` (l. 23143) |
| une version d'avant (8.79.0, 8.77.1-⑩) qui a continué une heure : son état, plus récent, gagne sur l'état vivant périmé (`vifTs` dans l'état de l'heure) — la reprise après une ancienne version (㉞) | `dr_sesRecu` (l. 22883) ; `vifTs` |
| clore n'importe où clôt partout ; le tableau distant revient à l'horloge (㉞, ㊴) | `dr_sesClosAilleurs` (l. 23034) ; la scène « close » |
| un absent coché dans la case pendant l'heure : une ligne de journal par élève, à l'horloge de l'heure ; une ancienne ligne sans élève dit « n absents notés dans la case » (256) | `dr_absentsDeLaCase` (l. 20982) ; le rendu « Ce qui s'est passé » (`dr-recit.js`) |
| le mandat, la NOTE et la sonde de la session partout (㉞) | sas `MANDATS/DEROULE-01-11/MANDAT-SESSION-PARTOUT.md` ; `LIVRAISONS/DEROULE-01-11/SESSION-PARTOUT/{NOTE.md,sonde-session.mjs}` (branche `deroule/session-partout`, `49826c1f0`) |
| revenir à la 8.79.0-⑫ | `docs/MJPC6-restauration.md` (blob `16a89127fc7a`) |
| ouvrir le site en 8.80.0-⑬ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.80.0` |
| l'appel d'abord : la case d'une heure à venir s'ouvre sur l'appel de la classe (un clic marque, un clic défait), puis « ▶ Ouvrir le pilotage et lancer — appel fait : n absents » ; l'appel d'avant l'heure au hub `/site/edt/appel/<année>/<clé>` (㊱, 8.81.0-⑭) | `edtPeindreModale` (l. 27221), `edtAppelCheminAvant` (l. 27526), `edtLancer` (l. 27079) |
| une seule liste d'absents par heure, écrite par élève et par appareil (`H/absentsPar/<élève>/<appareil>` = {a, t}) ; le dernier geste d'un même élève à l'heure du hub ; `H/absents` seulement lu (heures d'avant) ; la case, le clic droit, la télécommande, un autre ordinateur : chacun le voit en moins de 2 s (㊱) | `edtAppelListe` (l. 27553), `edtAppelDerniers` (l. 27532), `edtAppelCleSure` (l. 27524), `edtAppelVeiller` (l. 27589) ; au pilote `dr_absentsDeLaCase` (l. 21105), `dr_apVerser` (l. 21081) |
| un absent vaut depuis le début de l'heure, quelle que soit la montre de l'appareil qui l'a marqué (㊱) | `absentA` (l. 17856) |
| la télécommande : le bouton « Appel » (la liste de la classe), la diapo dessinée par le pilote avec ses grisés (aucun geste dessus), « A− · 32 pt · A+ » (le texte au tableau) (㊱, Paul 22:18-22:22) | `dr_tcMaj` (l. 23509), `dr_tcAppelHtml` (l. 23562), `dr_tcGeste` (l. 23568) |
| « Annuler cette heure » rend à la case l'appel fait avant l'heure (㊱) | `edtLancer` (l. 27079), `edtAppelCheminAvant` (l. 27526) |
| la fin d'heure en diapos non faites : l'activité en cours une diapo par ligne, une activité suivante en une ligne, « Le bilan » sur sa ligne ; « Reporter les n diapos non faites au début de la prochaine heure de cette classe » en haut (`#f-tous`) ; la décision par diapo (`decisionsParEcran`) (㊳, 8.81.0-⑭) | `dr_resteHeure` (l. 19960), `dr_finCompte` (l. 19908), `dr_finResume` (l. 19972), `dr_finQuoi` (l. 19976), `ouvrirFin` (l. 19768), `dr_decCetteHeure` (l. 19956), `decisionDe` (l. 17910), `dr_paquetHeure` (l. 20418) |
| « reporter » glisse comme « à l'heure suivante » ; la suite de la séance (au-delà des heures prévues) : la réactivation, les reportées, le reste du plan jamais joué, sa « Fin d'heure » (㊲) | `DR_GLISSE` (l. 17887), `ordreHeureCalc0` (l. 17888), `glisseeDe` (l. 17896), `dr_suiteContinue` (l. 20942), `dr_ordreOuverture` (l. 20195) |
| l'emploi du temps lit les reports : la case close « Close · n diapos jouées · n reportées — séance pas finie », la case suivante « heure n · suite », les séances suivantes glissent (㊲) | `edtReportees` (l. 26272), `edtSeanceEtat` (l. 26284), `edtSeanceJouee` (l. 26291), `edtFileDAttente` (l. 26357), `edtJoueeTexte` (l. 26622) |
| « À reprendre » dans « Où en sommes-nous ? » lit les reportées ; construite à la clôture d'une dernière heure qui a reporté (㊲) | `DR_REACT_REPRENDRE` (l. 22530), `dr_reactivationConstruire` (l. 22580), `dr_reactApresCloture` (l. 21223) |
| les mandats, NOTE et sondes de l'appel et de la fin d'heure | sas `MANDATS/DEROULE-01-11/MANDAT-APPEL.md`, `MANDAT-FIN-HEURE.md` ; `LIVRAISONS/DEROULE-01-11/APPEL/` (`deroule/appel`, `4163180c9`), `LIVRAISONS/DEROULE-01-11/FIN-HEURE/` (`deroule/fin-heure`, `fcb5004fd`) |
| revenir à la 8.80.0-⑬ | `docs/MJPC6-restauration.md` (blob `9a96d9508a05`) |
| ouvrir le site en 8.81.0-⑭ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.81.0` |
| A+ / A− de la télécommande actionnent le curseur « texte au tableau » du pilote (un cran) ; le téléphone montre le cran du pilote ; les bornes écrites (8.81.1-⑭-micro, Paul 07:19) | `dr_tcGeste` (l. 23606), `dr_tcMaj` (l. 23547) |
| le QR de la télécommande : valable sans montre, une lecture ratée réessayée, « le réseau ne répond pas » dit en clair, le code gardé quand la fenêtre se ferme (8.81.1-⑭-micro, Paul 07:37) | `dr_tcQrOuvrir` (l. 23439), `dr_tcDemarrer` (l. 23514) |
| ㉟ la frappe : une touche dans une réponse n'envoie que la diapo au tableau, sans redessiner le pilote ; les vignettes gardées par leur empreinte (8.81.1-⑭-micro) | `dr_frappeReponse` (l. 19681), `morph` (l. 17926) |
| le micro n°3 (ce qu'il contient, ce qui est prouvé, ce qui n'est pas joué) | `docs/MJPC6-MICROS.md` n°3 |
| revenir à la 8.81.0-⑭ | `docs/MJPC6-restauration.md` (blob `25383d503ecb`) |
| ouvrir le site en 8.81.1-⑭-micro (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.81.1` |
| un paquet de séance sans `classe` ne compte que pour la classe de sa clé ; avec `classe`, pour cette classe (359, 8.82.0-⑮) | `edtPaquetPour` (l. 26372) |
| le mode test ne se quitte pas pendant un essai (la pastille refuse) ; le miroir d'un essai n'est jamais repris comme une heure (359) | `m8EssaiEnCours` (l. 1882), `m8BasculerModeTest` (l. 1885), `dr_coursMiroir` (l. 21398) |
| la fenêtre « … joue déjà sur un autre appareil » : « Rejoindre la séance en cours », « Lancer celle-ci quand même », « Annuler », chacun avec son infobulle (360) | `dr_sesDemander` (l. 23396), `atModaleChoix` (l. 14665) |
| la participation : seules des initiales exactes désignent un élève ; en répétition, la classe répétée puis la classe d'essai, l'en-tête suit le menu (361, ㊸) | `dr_iniExact` (l. 19721), `dr_iniSeul` (l. 19724), `brancherAjout` (l. 19681), `dr_classe` (l. 17326), `dr_hclasseNom` (l. 17457) |
| « Reprendre » (le bandeau, « Rejoindre ») sur un ordinateur est un geste : il prend la main une fois le premier état posé ; la télécommande se désactive et le dit ; rien ne part au tableau pendant qu'il rejoint (la réparation du lot 1) | `dr_sesPrendreRejoint` (l. 23138), `dr_sesAttend` (l. 23093), `dr_sesVeiller` (l. 23298), `sesReprendre` (l. 24400) |
| `vifTs` toujours écrit (une version d'aujourd'hui n'est jamais prise pour une version d'avant) ; la session comparée par sa signature ; les clés triées ; l'espace insécable comptée comme une espace (la réparation) | `dr_sesPremierVerifier` (l. 23144), `dr_sesRange` (l. 23204), `dr_sesFus` (l. 23216) |
| « Lancer celle-ci quand même » sur une vraie heure : l'autre heure close, et l'autre ordinateur prévenu (son écran se ferme et le dit) (391) | `dr_cloreHeureRestee` (l. 20511), `dr_sesClosAilleurs` (l. 23273) |
| les mandats, NOTE et sondes du lot 1 et de sa réparation | sas `MANDATS/DEROULE-01-11/MANDAT-LOT1.md`, `MANDAT-LOT1-COMPLEMENT.md` ; `LIVRAISONS/DEROULE-01-11/LOT1/` (`deroule/lot1`, `dbca73a51`), `LIVRAISONS/DEROULE-01-11/LOT1-COMPLEMENT/` (`deroule/lot1-complement`, `1d6a0166d`) ; le banc à la vraie horloge `banc/vraie-horloge` (`0ff3d8ffd`) |
| revenir à la 8.81.1-⑭-micro | `docs/MJPC6-restauration.md` (blob `3b69aab74938`) |
| ouvrir le site en 8.82.0-⑮ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.82.0` |
| « ▶ Rattraper cette heure » dans une case passée · pas jouée : l'heure lancée comme une vraie heure, rangée à la date et au créneau de sa case (㊷, 8.83.0-⑯) | le bouton `data-rattraper` dans la fenêtre de la case (l. 27418) ; `DR_CL.rat` posé au lancement (l. 20540) ; la clé par `AT_DR_COURS.iso` (`_drCleHeureDe`) |
| une heure rattrapée : aucun horaire dans le récit, le texte pour École Directe, le mot aux absents, le Papier (« au début / au milieu / à la fin », la date de la case) ; la Relecture inchangée (㊷) | `dr_recitRattrapee` (l. 22319) et ses lecteurs (dr-recit) |
| l'horloge d'une heure rattrapée ou reprise un autre jour : à l'horloge de sa case, le temps déjà joué gardé, rien ne part à la reprise ; le chrono repris (㊷) | `dr_horlogeCase` (l. 17376), `dr_ecouleS` (l. 17386), `dr_reprendre` (l. 20639), `dr_reprendreCours` (l. 20920), `dr_edtReprendre` (l. 20944), `dr_coursActif` (l. 20507) |
| « À relire — » du Papier : la première case de la classe après le début de l'heure (le créneau compté) ; une heure rattrapée : la première case à venir (476) | `dr_papierRelire` (l. 22545), `edtProchainesDe` (l. 21037) |
| en répétition, la participation : les élèves de la classe répétée seuls (461) | `dr_classe` (l. 17327) |
| les mandats et sondes du lot 2 (premiers morceaux) | sas `MANDATS/DEROULE-01-11/MANDAT-LOT2A.md`, `MANDAT-LOT2B.md`, `MANDAT-LOT2C.md` ; `LIVRAISONS/DEROULE-01-11/LOT2A/`, `LOT2B/`, `LOT2C/` ; la version réunie `deroule/lot2-promo` (`82255e7a2`) |
| revenir à la 8.82.0-⑮ | `docs/MJPC6-restauration.md` (blob `69a091117e9c`) |
| ouvrir le site en 8.83.0-⑯ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.83.0` |
| une heure rattrapée : « au début / au milieu / à la fin de l'heure » selon le temps prévu du plan (durée de chaque diapo jouée, rapportée aux 50 minutes) (512, 8.84.0-⑰) | `recitHtml0` (l. 22324), `dr_recitRattrapee` (l. 22323) |
| « Ce qu'on n'a pas fait cette heure-ci : … », dans l'ordre du plan (513) ; l'ouverture du bilan sans « En fin d'heure, » (514) | `recitHtml0` (l. 22391, `nonFaites`) ; les connecteurs `bilan` (l. 22134, l. 22145) |
| une heure rattrapée ou reprise un autre jour : l'heure réelle partout (« Enregistré à », « close · », la Relecture, « Ce qui s'est passé ») ; l'horloge de la case pour les seules alertes et le chrono ; la classe d'essai garde ses créneaux fictifs (515) | `now()` (l. 17391), `dr_nowCase` (l. 17390), `dr_horlogeCase` (l. 17376), `dr_ecouleS` (l. 17386) ; le tableau distant `sc.hdec` (l. 21645) |
| les mandats et sondes du récit et de l'heure réelle | sas `MANDATS/DEROULE-01-11/MANDAT-RECIT-RATTRAPE.md`, `MANDAT-HEURE-REELLE.md` ; branches `deroule/recit-rattrape` (`c65974076`), `deroule/heure-reelle` (`46d140ab6`) |
| revenir à la 8.83.0-⑯ | `docs/MJPC6-restauration.md` (blob `423b423ac41d`) |
| ouvrir le site en 8.84.0-⑰ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.84.0` |
| le chrono : un rectangle allongé (l'anneau, le décompte), coloré par crans depuis la durée donnée (vert plus de la moitié, jaune jusqu'au quart, orange jusqu'au dixième, rouge le dernier dixième, qui clignote), posé dans un coin libre, glissé et redimensionné au pilote, le tableau suit (8.85.0-⑱) | `dr_minutPhase` (l. 20796), `dr_minuteurAfficher` (l. 20857), `dr_minuteurEnvoyer` (l. 20852) ; le clignotement `drMinutClig` (l. 16602, l. 21974) |
| le réglage du chrono sous la diapo, au-dessus des notes : chaque chiffre avec + et −, la frappe au clavier, ▶/⏸, ■, « au tableau » en interrupteur ; caché une fois lancé, rouvert par ⏱ | `dr_minuteurPoser` (l. 20803), `dr_minuteurPanneau` (l. 20832), `dr_minutDuree` (l. 20799), `dr_minuteurDepart` (l. 20838) |
| « Ce que voit la classe » : la page du tableau elle-même, dans un cadre de la colonne de droite (`?vue=tableau`, nourrie comme la fenêtre du tableau) | `dr_tabVignette` (l. 21723), `vueDroite` (l. 18377), `#vue-mini iframe.dr-vig` (l. 16610) |
| les maquettes et sondes du chrono | sas `MANDATS/DEROULE-01-11/MAQUETTE-MINUTEUR/` (v1 à v3, générateur, bancs) ; `LIVRAISONS/DEROULE-01-11/CAPTURES-MINUTEUR/` ; la sonde de la ⑩ au v3 `banc/chrono-v3` (`bc38d53fb`) ; K11 dans `AUDITS/CONTROLES-DEROULE/controles.mjs` |
| revenir à la 8.84.0-⑰ | `docs/MJPC6-restauration.md` (blob `7f546851fe8e`) |
| ouvrir le site en 8.85.0-⑱ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.85.0` |
| relire une autre classe par la case du calendrier : ses élèves, ce qu'elle a vu, ses oraux ; plus de menu des classes dans la Relecture (8.86.0-⑲) | `dr_recitEleves` (l. 22862), `dr_corrigerReponse` (l. 22532) |
| la case des initiales : lettres seules en majuscules, la liste numérotée dès la première lettre, le chiffre, le saut à la réponse quand toutes les initiales sont tapées ; « Prénom N. » au tableau ; Entrée sans élève : « Qui a répondu ? » | `dr_iniListe` (l. 17922), `dr_iniExact` (l. 19828) ; la validation : `dit._drKey` (dr-classe) |
| corriger après l'heure : « à corriger » sur chaque réponse, avec la même case ; le résumé de l'heure suit | `dr_corrigerReponse` (l. 22532), `dr_recitPartsCorriger` (l. 22526), `dr_partsHeure` (l. 20566) |
| le récit va chercher dans les diapos les réponses qui manquent au journal (571) | `dr_repsDiapos` (l. 22568) |
| « Le chapitre » : les heures closes, « N activités sur M », la règle des notions dite et ce qui manque à chaque notion | `chapitreHtml` (l. 22476) |
| la Relecture : une diapo de la colonne de gauche en grand ; le bouton « copier la relecture pour analyse IA » | `dr_relGrand` (l. 22994), `dr_relGrandFermer` (l. 22998) ; le bouton : l. 22992 |
| « L'heure se lance… » pendant un lancement lent ; les ▶ pressés pendant l'attente gardés | l. 16768 (la bande), l. 21690 (l'entête du pilote) |
| le chrono à l'heure du hub (㊵) : l'écart de chaque appareil, `/site/horloge` écrit, relu, effacé | `dr_hhEssai` (l. 20861), `dr_hhMaintenant` (l. 20867), `dr_hhVoir` (l. 20859) |
| les mandats, sondes, bancs et captures de la nuit du 04 au 05/11 | sas `MANDATS/DEROULE-01-11/NUIT-04-11/` ; branches `nuit/*`, `mesure/nuit-m`, `banc/nuit` (`da55ba0c2`), `captures/nuit` (`a27a96cfd`) |
| revenir à la 8.85.0-⑱ | `docs/MJPC6-restauration.md` (blob `e8eedf658e6e`) |
| ouvrir le site en 8.86.0-⑲ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.86.0` |

## AJOUTS DU 05/11/2026 — CONSCIENCE n°16 : 8.87.0-⑳ (la mise en commun du bilan)

| je cherche… | c'est là |
| --- | --- |
| la diapo « Mise en commun du bilan » insérée après « Le bilan » (seulement si le bilan n'a pas encore été montré ; part avec le bilan reporté) | `dr_bmcPoser` (l. 16893), `dr_bilanDejaVu` (l. 20513) |
| Alt + B : la liste numérotée des points, le chiffre ou le clic, Échap, 0, « Annuler » | `dr_bOuvrir` (l. 21789), `dr_bMarquer` (l. 21803), `dr_bFait` (l. 21811), `dr_bAnnuler` (l. 21814), `dr_bFermer` (l. 21788) |
| les points du bilan (la liste « À mettre dans le bilan »), leurs coches, le compteur « n / N » | `dr_bIdx` (l. 21779), `dr_bPoints` (l. 21781), `dr_bEtat` (l. 21782), `dr_bCoches` (l. 21783), `dr_bEt` (l. 21785), `dr_bAtteinte` (l. 21787) |
| les marques or et leurs pastilles dans le texte | `dr_bMarques` (l. 18231) |
| 🅱️ (dans « … ») : la diapo des consignes au tableau et au pilotage, et le retour à la ligne | `dr_bBouton` (l. 21819), `dr_bVoir` (l. 21823), `dr_bCurseurLire` / `dr_bCurseur` (l. 21815-21816) |
| la mise en commun dans la Relecture et le récit | `dr_bRelEt` (l. 22675), `dr_bRelue` (l. 22676) |
| les mandats, sondes et captures de la mise en commun | sas `MANDATS/DEROULE-01-11/APRES-8860/` (S à S6) ; branches `deroule/bilan` (`048be4d1f`), `banc/bilan` (`a57d67268`) ; la sonde `LIVRAISONS/DEROULE-01-11/BILAN/sonde-bilan.mjs` |
| revenir à la 8.86.0-⑲ | `docs/MJPC6-restauration.md` (blob `fd0281793b9e`) |
| ouvrir le site en 8.87.0-⑳ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.87.0` |

## AJOUTS DU 05/11/2026 — CONSCIENCE n°16 : 8.88.0-㉑ (le tableau en attendant une heure)

| je cherche… | c'est là |
| --- | --- |
| l'écran d'attente du tableau : « MJPC », « Cours de français - M. Meney », l'heure, la date, la classe attendue, « monsieurjaipascompris » en bas | `dr_tabPoser` (l. 22195), `#ses-tab-att`, le style l. 16803-16830 environ (`#mjpc-bas`, `#anim-calme`) |
| les anneaux qui suivent l'heure (aussi fenêtre redimensionnée), la ligne de la minute | `dr_tabAttenteSuit` (l. 22241) |
| la maquette v3 validée, le mandat, la sonde | sas `MANDATS/DEROULE-01-11/APRES-8860/T-maquette/`, `T-L-ECRAN-D-ATTENTE-DU-TABLEAU.md` ; `LIVRAISONS/DEROULE-01-11/ATTENTE/sonde-attente.mjs` (branche `deroule/attente` `46ce703a1`) |
| revenir à la 8.87.0-⑳ | `docs/MJPC6-restauration.md` (blob `dc244ac63073`) |
| ouvrir le site en 8.88.0-㉑ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.88.0` |

## AJOUTS DU 06/11/2026 — CONSCIENCE n°16 : 8.89.0-㉒ (« ▶ Séance suivante dans cette heure »)

| je cherche… | c'est là |
| --- | --- |
| le bouton : quand il paraît (la séance entièrement faite), la séance suivante de la file | `dr_enchSuivante` (l. 21164) |
| le clic : clore l'heure, marquer la séance faite, lancer la suivante sur le même créneau (absents, tableau, horloge de la case) | `dr_enchainer` (l. 21190) |
| « ▶ Reprendre l'heure » : la dernière trace non close du créneau | `dr_edtReprendre` (l. 21318) |
| la case : les séances d'un créneau, leurs nombres | `edtSeancesDeTrace` (l. 27105), `edtSeanceDeTrace` (l. 27114) |
| les mandats, la sonde, les notes | sas `MANDATS/DEROULE-01-11/APRES-8860/V-*.md` à `V6-*.md` ; `LIVRAISONS/DEROULE-01-11/ENCHAINER/` (`sonde-enchainer.mjs` : `MJPC_MODE=vh|test|rep`, `MJPC_DEUX`, `MJPC_T5`, `MJPC_ROUV` ; NOTE à NOTE-V6), branche `deroule/enchainer` `0d7211bba` |
| revenir à la 8.88.0-㉑ | `docs/MJPC6-restauration.md` (blob `1ac9e85ce718`) |
| ouvrir le site en 8.89.0-㉒ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.89.0` |

## AJOUTS DU 06/11/2026 — CONSCIENCE n°16 : 8.89.1-㉓

| je cherche… | c'est là |
| --- | --- |
| quand le bouton « ▶ Séance suivante dans cette heure » paraît (aussi la fin de l'heure ouverte) | `dr_enchVisible` (l. 21158) |
| revenir à la 8.89.0-㉒ | `docs/MJPC6-restauration.md` (blob `3a2b8eba6042`) |
| ouvrir le site en 8.89.1-㉓ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.89.1` |

## AJOUTS DU 06/11/2026 — CONSCIENCE n°16 : 8.89.2-㉓-micro

| je cherche… | c'est là |
| --- | --- |
| un segment de l'appel compte-t-il pour cette heure | `dr_segDeLHeure` (l. 18008) |
| qui est absent (barré), à cette heure seulement | `absentA` (l. 18009) |
| le mot aux absents : les absents de l'heure | `clotureHtml`, l. 20304 |
| l'étape 5 de la fin d'heure : les absents de l'heure | `controleCahier` (l. 20126) |
| le mandat, la sonde | sas `MANDATS/DEROULE-01-11/APRES-8860/W-*.md` ; `LIVRAISONS/DEROULE-01-11/ABSENTS-HEURE/sonde-absents-heure.mjs` ; branche `deroule/absents-heure` `093e4c5f3` |
| revenir à la 8.89.1-㉓ | `docs/MJPC6-restauration.md` (blob `eae83db7e941`) |
| ouvrir le site en 8.89.2-㉓-micro (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.89.2` |

## AJOUTS DU 08/11/2026 — CONSCIENCE n°16 : 8.90.0-㉔ (le morceau de samedi)

| je cherche… | c'est là |
| --- | --- |
| une seule session à la fois sur le tableau : qui le tient, le refus | `dr_sesTenant` (l. 24229), `dr_sesRefuser` (l. 24246) |
| le récit : les tranches de l'heure (la fin = les dix dernières minutes avant la clôture) | `dr_recitFinMs` (l. 22932), `dr_recitTranches` (l. 22933) |
| le récit : « terminée » lu dans le journal de cette heure-là | `dr_recitFinieA` (l. 22938) |
| la séance enchaînée : l'horloge de la case transmise (sans les jours entiers) | `dr_enchDecalage` (l. 21261) |
| la séance enchaînée après une heure reprise : la date de sa case | `dr_lancer` (l. 20760, 7e argument `dateSeule`) |
| nommer une notion ou une compétence, jamais un code | `dr_estNotion`, `dr_nommer`, `libNotion`, `libNotionEleve` (l. 18620-18623) |
| la fenêtre « Quelle notion ? » (coches, tout déplier, la recherche) | `choixNotion` (l. 19295) |
| les mandats, les sondes | sas `MANDATS/DEROULE-01-11/SAMEDI-07-11/` (Z à AH2) ; `LIVRAISONS/DEROULE-01-11/` : `SAMEDI/`, `RECIT-SAMEDI/`, `HORLOGE-RATTRAPEE/`, `QUELLE-NOTION/`, `NOMS-NOTIONS/` ; branche `samedi/integration` `577fb4082` |
| revenir à la 8.89.2-㉓-micro | `docs/MJPC6-restauration.md` (blob `587543f54181`) |
| ouvrir le site en 8.90.0-㉔ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.90.0` |

## AJOUTS DU 08/11/2026 — CONSCIENCE n°16 : 8.91.0-㉕ (les boutons de mise en forme)

| je cherche… | c'est là |
| --- | --- |
| les barres du pilotage et de l'Atelier (G · S · ab · A · ✍, leurs infobulles, leur allure) | `dr_gabarit` (l. 16840 ; `dr/dr-gabarit.js` au sas) |
| la couleur choisie dans le trait sous ab et A (les deux barres) | `p8TraitCouleur` (l. 19605) |
| les mandats, les sondes | sas `MANDATS/DEROULE-01-11/SAMEDI-07-11/AI-*.md`, `AI2-*.md` ; `LIVRAISONS/DEROULE-01-11/MISE-EN-FORME/` (`sonde-mise-en-forme.mjs`, `sonde-allure.mjs`) ; branche `samedi/integration` `ef8a592fd` |
| revenir à la 8.90.0-㉔ | `docs/MJPC6-restauration.md` (blob `2cf441d3c1c5`) |
| ouvrir le site en 8.91.0-㉕ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.91.0` |

## AJOUTS DU 08/11/2026 — CONSCIENCE n°16 : 8.91.1-㉖ (le compte des heures)

| je cherche… | c'est là |
| --- | --- |
| le découpage d'une séance en heures, partagé par la case et le pilotage | `edtPartagerHeures` (l. 27291), `edtTrameRangee` (l. 27263), `edtLignesVues` (l. 27279) |
| le nombre d'heures d'une classe pour la case ; l'état d'une séance | `edtHeuresClasse` (l. 27309) ; `edtSeanceEtat` (l. 27218) |
| les mandats, la sonde | sas `MANDATS/DEROULE-01-11/SAMEDI-07-11/AJ*.md` ; `LIVRAISONS/DEROULE-01-11/SAMEDI/sonde-samedi.mjs` (H, H3, HA, HB, HC) ; branche `samedi/integration` `86a1c8354` |
| revenir à la 8.91.0-㉕ | `docs/MJPC6-restauration.md` (blob `1584159a86ef`) |
| ouvrir le site en 8.91.1-㉖ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.91.1` |

## AJOUTS DU 08/11/2026 — QCM 8.0.5 (conscience n°14)
| Paul dit | Où c'est | Fonctions |
| --- | --- | --- |
| « la question grisée avec ses coches », « on s'est arrêtés ici » | la correction d'une séance rouverte, sur la tablette du lecteur | `E.lire` (ne réécrit jamais une lecture `par:"prof"`), `finLe` posé par « 🛑 Terminer » — sources `code-qcm`, `src/live/base.js` |
| « non répondue » (le lecteur décoche tout) | la note | `S.note`, `S.trouveeCalculee`, `A.reveler`, `S.LU` ; `resultatLocalV` (`src/c4-seances.js`) |
| « la carte du QCM », « Mettre les fiches à jour » | la déclaration lue par le portail | `MJPC_APP`, `MJPC_MANIFESTE`, `MJPC_PURGE` (`src/live/mjpc-core.js`) ; portail : `fichesExtraireObjet`, `fichesMajUne` (`index.html`) |
| « le mélange des réponses » | l'ordre vu par le second de la tablette | `S.ordreChoix` (aucun choix à sa place, graine séance\|élève\|question) |
| « jamais avec » à l'appel et à l'arrivée | les binômes | `A.appelFini`, `A.marquerPresent`, `placer` ; « Lève la main. » |
| « les tablettes oublient leurs élèves » | 10 min après « 🕙 Fin de l'heure », ou à « 🛑 Terminer » | `ELV.oublier` |
| « la corbeille » à l'import et à « Restaurer » | Données > 💾 Sauvegarde | `mettreACorbeille`, `restaurerDeCorbeille` |
| « l'émoji des binômes » | l'écran « Tu es avec … » | `SCN.sexe` (`classes/<c>/amenagements/<élève>/sexe`) |
| bancs | sas, `code-qcm`, `LIVRAISONS/CODE-QCM/banc/` | `banc-805-mardi.js`, `banc-rouverte-21-10.js`, `banc-arret` ; contrôles fixes `AUDITS/CONTROLES-QCM-APP/` |


## AJOUTS DU 08/11/2026 — CONSCIENCE n°16 : 8.91.2-㉗, dictée 2.6.1, réécriture 2.4.2

| je cherche… | c'est là |
| --- | --- |
| une session à la fois : l'attente du hub, « Lancer quand même », le refus, « n sur N », le premier lancement | `dr_sesTenant` (l. 24237), `dr_sesRefuser` (l. 24255) ; sas `LIVRAISONS/DEROULE-01-11/AK-UNE-SESSION/NOTE.md` |
| la dictée co-évaluée, « Comparaison rapide » après « Continuer » | `dictee_universelle.html`, l'écran `distributionWait` (vers l. 3855) |
| la réécriture, la marque « raté » en correction rapide | `reecriture.html`, `fastMarkOk`, `failedAtRef` ; sas `LIVRAISONS/APPS-PETITS/NOTE-AL.md` |
| revenir en arrière | `docs/MJPC6-restauration.md` (index `0a7ea605f4f9`, dictée `ea4f8a36af53`, réécriture `e63068398f82`) |
| ouvrir le site en 8.91.2-㉗ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.91.2` |

## AJOUTS DU 08/11/2026 — CONSCIENCE n°16 : 8.91.3-㉘ (« Où en est la classe »)

| je cherche… | c'est là |
| --- | --- |
| le nombre d'élèves qui ont parlé ; les diapos montrées | `dr_elevesParole` (l. 20394), `dr_diaposJouees` (l. 20393) |
| le mandat, la sonde | sas `MANDATS/DEROULE-01-11/SAMEDI-07-11/AM-OU-EN-EST-LA-CLASSE.md` ; `LIVRAISONS/DEROULE-01-11/SAMEDI/AM/sonde-am.mjs` |
| revenir à la 8.91.2-㉗ | `docs/MJPC6-restauration.md` (blob `99d27acde120`) |
| ouvrir le site en 8.91.3-㉘ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.91.3` |

## AJOUTS DU 17/11/2026 — QCM 8.0.16 (conscience n°17-QCM)
- **La reconnexion et la tablette rechargée** (C1, C2 : `placer()` qui attend la séance et la présence, la tablette prête seulement quand ses séances sont arrivées, l'écoute des seules séances actives, « 📊 Mes évaluations » écouté séance par séance) : `LIVRAISONS/CODE-QCM/src/live/base.js`, `src/c3-tablettes.js` (branche `code-qcm-8016`).
- **La tablette qui perd la base** (C4 : présence réécrite en entier à chaque reconnexion, heure de la base, écran gardé allumé, texte « 📶 décrochée » de la console) : `src/live/base.js`, `src/c3-pilot.js`.
- **La console en direct** (C3 le 1er tour, C5 la couche du soir écoutée séance par séance, les séances nouvelles par `orderByKey().startAt(…)` + `child_added`) : `src/c3-pilot.js`, `src/c3-soir.js`, `src/c4-seances.js`.
- **La vue 👁** (C6 : fermée seulement au changement de séance) : `src/c3-objets.js`. **La version** : `QCM_VERSION`, carte « ℹ️ Version » des Réglages (`src/c3-evals.js`).
- **Complément, mesures, verdict, bancs** : `MANDATS/COMPLEMENT-QCM-8016-RECONNEXION-ET-TOUR-1.md`, `AUDITS/QCM-8016-RECONNEXION/`, `MANDATS/pieces/8016/` (captures avant/après), `MANDATS/NUIT-16-17-11-PLAN.md` ; `LIVRAISONS/CODE-QCM/VERDICT.md`, `banc/banc-8016.js`, `banc/banc-unique.sh` (compte aussi les échecs écrits d'un banc qui sort à 0).

## AJOUTS DU 16/11/2026 — QCM 8.0.15 (conscience n°17-QCM)
- **La lecture rapide pendant la pause** (plein écran, colonne des noms avec ⚠, carte de la question, ronds Q1–Q11, clavier, turbo, point d'autonomie en étape, fin de copie, aide « ? ») : `LIVRAISONS/CODE-QCM/src/lire-copies.js` (branche de la séance en pause). L'écouteur global d'Échap (`src/live/gestes.js` ~169) est neutralisé sur cet écran.
- **Les choix multiples** écrits chacun entre guillemets, reliés par « et » : `choixTexteV` (`src/c4-seances.js` ~633) ; la feuille du mode test garde son ancien format.
- **L'évaluation en deux séances** (deux parties de 45 min) : `dureeEstimeeV` (`src/c3-evals.js`), `SCN.dureeEstimee`, le contrôle de l'import (`c3-evals.js` ~428), la carte de lancement (`etape2.js`, `texteDuree` de `c3-soir.js`), le prompt `MANDATS/PROMPT-QCM-CREATION/README.md`.
- **Mandat, pièces, verdict** : `MANDATS/MANDAT-QCM-8015-LECTURE-RAPIDE-ET-DEUX-SEANCES.md`, `MANDATS/pieces/8015/` (captures construites R1 à R6 épurées, inventaire 8.0.14) ; `LIVRAISONS/CODE-QCM/VERDICT.md` et `banc/banc-8015.js` (branche `code-qcm-8015`) ; captures avant/après dans `LIVRAISONS/CODE-QCM/sorties/8015/`. Le cadrage est dans le doc « Cadrage QCM 8.0.15 ».

## AJOUTS DU 14/11/2026 — QCM 8.0.14 (conscience n°17-QCM)
- **La case publiée / non publiée** (comme le panneau de correction dictée ; grisée tant que l'évaluation n'est pas « Prête à lancer ») : `LIVRAISONS/CODE-QCM/src/c3-evals.js` (la liste) ; le lancement ne propose que les publiées : `src/etape2.js` ; le mode test lance aussi un brouillon : `src/maquette620.js`. Chemin nouveau : `qcm/evaluations/<id>/publiee` (absent = publiée). Côté MJPC, « Lier » lit le même champ : `index.html` ~4515 (9.4.0-㊶).
- **L'éditeur qui enregistre au fil** (0,8 s après la frappe, et à la fermeture de la page ; fusion champ par champ entre deux onglets, `fusionEval` ; la version ne monte qu'une fois par ouverture) : `src/c3-evals.js` (`enregistrerEval`).
- **Les compétences des séances** quand la fiche du chapitre n'en a pas (`seances/*/competences`, `seances/<s>/deroule/ecrans/<i>/comp`, filtrées par la liste des 28) et les deux messages de l'éditeur : `src/c3-soir.js` (`chapitreVue`, `evalBrute`), `src/c3-evals.js` (le prompt).
- **Mandat et pièces** : `MANDATS/QCM/MANDAT-QCM-8014-PUBLIER-ENREGISTRER-COMPETENCES.md`, `MANDATS/QCM/POUR-LE-DEROULE-QCM-SEULES-LES-PUBLIEES.md` (sas, branche `samedi/integration`) ; verdict et inventaire `LIVRAISONS/CODE-QCM/VERDICT.md` (branche `code-qcm-8014`) ; banc `banc/banc-8014.js`.

## AJOUTS DU 12/11/2026 (soir) — QCM 8.0.13 (conscience n°17-QCM)
- **L'interrupteur « ✅ Oui » / « ✏️ Autre chose » sur une lecture de pause** (défaire = effacer la clé, changer = remplacer) : `LIVRAISONS/CODE-QCM/src/lire-copies.js` (lignes lues de la copie ouverte) ; banc `banc/banc-8013-defaire.js` ; écrans `MANDATS/pieces/8013/`.

## AJOUTS DU 12/11/2026 — QCM 8.0.12 (conscience n°17-QCM)
- **Lire toutes les copies pendant la pause** (la classe à gauche, la copie à droite, initiales) : `LIVRAISONS/CODE-QCM/src/lire-copies.js` (`LireCopiesC`, branche `se.pause`) ; écrans validés `MANDATS/pieces/8012/` ; inventaire 8.0.11 → 8.0.12 dans `LIVRAISONS/CODE-QCM/VERDICT.md` (branche `code-qcm-8012b`).
- **Bancs** : `LIVRAISONS/CODE-QCM/banc/banc-8012-pause.js` (pause, et séance finie comparée à la 8.0.11 avec `AVANT=1`), `banc-8011-pause.js` (T3 porté sur le nouvel écran).

## AJOUTS DU 11/11/2026 (soir) — QCM 8.0.11 (conscience n°17-QCM)
- **La séance en pause** (« 👁️ Voir la séance », « 📄 Lire les copies », `lecturesPause/`) : `LIVRAISONS/CODE-QCM/src/voir-pause.js`, `src/lire-copies.js`.
- **La tablette qui calculait trop** (calculs gardés en mémoire) : `src/live/base.js` (`sanMJPC`, `S.places`, `S.eleves`) ; mesure dans `LIVRAISONS/CODE-QCM/DEFAUTS-OUVERTS.md` points 12 à 18.
- **Réponse hors temps, essais, « Compter cette réponse »** : `src/live/base.js` (`E.repondre` : réponse seule, essai à part ; `horsTempsDe` ; `A.admettre`), bandeau de la console `HorsTempsH`.
- **Tablette décrochée** : `src/live/base.js` (`L.decroche`, connexion suivie, resynchronisation), message élève `src/c3-tablettes.js` (~396), console `decrocheH`.
- **Bancs** : `LIVRAISONS/CODE-QCM/banc/banc-8011c-decroche.js`, `banc-8011c-regles.js`, `banc-8011-oubli.js`, `banc-807-annuler-ancien-instru.js` + `instru-oubli.js` (l'outil d'observation des tablettes).
- **Chemins nouveaux sous `qcm/sessions/<sid>`** (pour les règles) : `essais/`, `lecturesPause/` ; `reponses` inchangé. Liste dans `LIVRAISONS/CODE-QCM/VERDICT.md`.

## AJOUTS DU 11/11/2026 — QCM 8.0.10 (conscience n°17-QCM)
- **Le placement** (plan après l'appel, « 🔓 Ouvrir aux élèves », mauvaise moitié, « appelle ») : `LIVRAISONS/CODE-QCM/src/live/base.js` (`E.entrer`, `placer`), `src/live/pages.js` (écrans d'entrée), `src/etape2.js` (~757, le panneau des binômes) ; détail dans `LIVRAISONS/CODE-QCM/VERDICT.md`. **Bancs** : `banc/banc-8010-turing.js` (la séance des Turing, forme exacte, fictive), `banc/banc-8010-placement.js`. **Vidéo** : `sorties/videos-8010/`. **Sauvegarde de la 8.0.9** : `SAUVEGARDES/evaluation-qcm-8.0.9-avant-8.0.10-2026-11-11.html` (sas).

## AJOUTS DU 10/11/2026 — QCM 8.0.9 (conscience n°17-QCM)
- **Les moitiés interverties à la correction** : `LIVRAISONS/CODE-QCM/src/c3-tablettes.js` (classes `croisee`, `croise-anim-in/out`, l. ~343), `src/c4.css` (l. 53-57), `src/etape3.js` (message et bouton), confirmations sous la séance (`croisee/<cours>/<élève>`). **Banc** : `banc/banc-809-croisee.js`. **Vidéos** : sas `AUDITS/QCM-809-VIDEOS/`. **Contrôles** (K12, K14 : moitié reconnue à son élève) : `AUDITS/CONTROLES-QCM-APP/controles-app.js` (sas, `main`).

## AJOUTS DU 09/11/2026 — QCM 8.0.8 (conscience n°17-QCM)
- **Les vraies durées** : `LIVRAISONS/CODE-QCM/src/c3-evals.js` (Réglages), mesures rangées dans la séance par `src/live/base.js` ; détail dans `LIVRAISONS/CODE-QCM/VERDICT.md`.
- **Le profil de l'élève** : `archiverDansProfilsMJPC` (`src/`), nœud `mjpcProfils/`, effacé par `SCN.ecritParSeance` à l'annulation.
- **La vraie heure** : `estVraieHeure` (`src/live/base.js`). **Banc** : `banc/banc-808.js`. **Sauvegarde de la 8.0.7** : `SAUVEGARDES/evaluation-qcm-8.0.7-avant-8.0.8-2026-11-09.html` (sas).

## AJOUTS DU 09/11/2026 — QCM 8.0.7 (conscience n°17-QCM)
- **« Annuler cette séance »** : `LIVRAISONS/CODE-QCM/src/live/base.js` (`estVraieHeure`, `SCN.ecritParSeance`, `annulable`, `reprise`, `aujourdhuiPossible`, `ecritAujourdhui`, `ACT.annulerSeance`, `annulerCoursDuJour`, copie `avantCours` à « 🔓 Rouvrir »), `c3-objets.js` (bouton, écran « ⚠️ Attention », `demanderAnnulerSeance`), `c3-pilot.js` et `c3-corr.js` (console), `c3-soir.js` et `c4-seances.js` (cartes).
- **Les chronos visibles de la tablette** : `src/c3-tablettes.js`, `src/c4.css`. **L'en-tête de « Lire les copies »** : `src/lire-copies.js`.
- **La vraie heure (à coder plus tard)** : mesure dans `LIVRAISONS/CODE-QCM/VERDICT.md` (séance de chapitre → `deroule_joue/<classe>/heures/<clé>` ; emploi du temps `/site/edt/…`).
- **Bancs** : `banc/banc-807-annuler.js`, `banc/banc-807-chronos.js`. **Sauvegarde de la 8.0.6** : `SAUVEGARDES/evaluation-qcm-8.0.6-avant-8.0.7-2026-11-09.html` (sas).

## AJOUTS DU 08/11/2026 — QCM 8.0.6 (conscience n°14)
- **Le QCM au long cours** (rouvrir, appel et binômes de la reprise, absent d'un cours) : `LIVRAISONS/CODE-QCM/src/live/base.js`, `live/pages.js`, `c4-seances.js` (PDF : « absent le … (Qx à Qy) »), `c3-tablettes.js`, `etape2.js` (mode test : `ecranDeTest`, `SeancesTestV`) ; fonctions `coursSeanceQCM`, `coursDeQuestionQCM`, `absentAuCoursQCM`, `absencesV`, `annulerReouverture`, `limiteFinHeure`. Banc : `banc/banc-806-long-cours.js`. Mandat : `MANDATS/MANDAT-QCM-806-LONG-COURS.md` (sas).
- **Les chapitres de MJPC dans le QCM** : `src/c3-soir.js` (`chapitresBrutsV`, `ordreChapV`, `chapitresDuNiveau`, `trouverChapitreV`, `chapitresConnus`, `chapitreVue`, `chapitresLiesV`, `texteLienMjpc`), `c3-evals.js` (éditeur, ligne du lien de séance, `useListeGelee`), `c4-seances.js` (PDF), `live/base.js`, `maquette620.js`. Lu : `site/<niveau>/chapitres` (`title`, `ordre`, `uid`, compétences, `seances/*/items/*` de `kind:'qcm'`) ; jamais écrit. Banc : `banc/banc-806-chapitres.js`. Mandat : `MANDATS/MANDAT-QCM-806-CHAPITRES-MJPC.md` (sas).
- **Sauvegarde de la 8.0.5** : `SAUVEGARDES/evaluation-qcm-8.0.5-avant-8.0.6-2026-11-08.html` (sas).

## AJOUTS DU 08/11/2026 — CONSCIENCE n°16 : 8.92.0-㉙ (le lot 1)

| je cherche… | c'est là |
| --- | --- |
| « une autre séance… » dans la case ; la file des séances | l. 12556 ; `edtFileDAttente` (l. 27549) ; `dr_adopterIdentites` (l. 21369) |
| « le tableau déborde : réduire » | l. 16850 (menu « … » du pilotage) |
| la fiche : défilement, ouverte en grand | `ficheDefil` (l. 18277), `dr_ficheDevoiler` (l. 18437) ; « Documents de la séance… » : `dr_docFeuilleBrancher` (l. 23325) |
| les mandats, les sondes | sas `MANDATS/DEROULE-01-11/SAMEDI-07-11/AN-…`, `AO-…`, `AP-…`, `AQ-…` ; `LIVRAISONS/DEROULE-01-11/SAMEDI/{AN,AO,AQ}/`, `RECIT-SAMEDI/` |
| revenir à la 8.91.3-㉘ | `docs/MJPC6-restauration.md` (blob `4494235c4976`) |
| ouvrir le site en 8.92.0-㉙ (sans le cache) | `https://siteflow-io.github.io/monsieurjaipascompris/index.html?n=3e&v=8.92.0` |

## AJOUTS DU 10/11/2026 — RÉDACTION 1.4.32.1-micro
- Ajouter une page à une copie : `scAjouterPageCopie` (bouton « ➕ Une page à cette copie », écran des scans) → `avChargerSaCopie` → `scChargerFichiers(fs, { pour })` (une page « blanche » chargée pour un élève lui est donnée : `SC.chargement.blanches`).

## AJOUTS DU 10/11/2026 (bis) — RÉDACTION 1.4.32.2-micro
- La case « + ajouter une page » : `scVuePaquet` (classe `.sc-pq-plus`) → `avChargerSaCopie(k)` ; une page déjà à un autre élève : `avDonnerPages(k, ids)` (`SC.chargement.autresIds`).

## AJOUTS DU 10/11/2026 (ter) — RÉDACTION 1.4.32.3-micro
- Une ancienne photo (remplacée) ajoutée pour un élève : `scPage(cvLu, src, avecPhoto, pour)` lui donne un identifiant neuf (`id0 + "_p…"`) au lieu de la laisser de côté.

## AJOUTS DU 12/11/2026 — DÉROULÉ 8.99.0-㊱
- La fenêtre quand ça sonne : `DR_SON`, `dr_sonneOuvrir` / `dr_sonneFermer` / `dr_sonneCahier` (« Ouvrir le cahier de textes »), « tout est enregistré » lu au registre `dr_enrDebut` / `dr_enrFin` / `dr_sonneEnrTexte` (dr-classe.js, dr-socle.js).
- Le décompte de 10 s : `dr_decompteLancer` / `dr_decompteFin`, le bandeau `dr_dcHtml`, le compte `dr_dcTic` / `dr_dcReste` (champ `decompte` de l'état et de la scène).
- La phrase sous « Aller au cahier de textes ▸ » : `dr_cdtAttend` ; la séance faite qui dit son échec : `dr_enchLancer`.
- L'emploi du temps qui suit ses heures : `edtVif*` (`edtVifSuivre`, `edtVifRecu`, `edtVifRepeindre`) ; les lectures du lancement en un tour : `dr_prelire`, `dr_lancerPrelire`.

## AJOUTS DU 12/11/2026 (bis) — DÉROULÉ 9.0.0-㊲
- La fiche au pilote : rendue entière comme au tableau (`rendre`, `dr-socle.js`, bloc `b.t === 'fiche'`) ; défilement `dr_ficheDefile` / `dr_ficheMolette` (le tableau suit par `et.ficheDefil`) ; « + fiche… » remplace la fiche de la diapo (et la diapo de la copie de classe ouverte, comme « Changer la fiche liée… »).

## AJOUTS DU 12/11/2026 (ter) — DÉROULÉ 9.1.0-㊳
- Le récit (`dr-recit.js`) : titre de diapo (« pour « … », ») et titre de bloc (« sous le titre « … » : ») ; tous les éléments dévoilés (plus de coupe à 4) ; « on a écrit dans le cahier » ; ouvertures et consignes mot pour mot ; liaisons « De plus », « Ensuite », « Puis », « Pour finir ».
- L'Atelier : « ↶ Annuler » (`dr-recyclage.js`) ne réécrit que la diapo et `maj` ; les diapos générées sans bloc (fin-*, bmc-*) ne s'écrivent plus dans la trame ; le témoin « Enregistré » / « ⚠ Pas encore enregistré » (`dr_syncEcrire`, `dr-socle.js`).

## AJOUTS DU 13/11/2026 — DÉROULÉ 9.2.0-㊴
- Les écrans à jour sans recharger (CB) : après « Annuler » une heure, la page revient à l'état propre (`dr_annulPageRemettre`, l. 22678) ; un lancement repart à neuf (`dr_lancerNeuf`, l. 21372) ; le récit est fait avant le retour à la trame après Clore (`dr_recitAuto`, l. 24050).
- La copie de la classe suit l'Atelier pour le non-joué (CC) : la règle diapo par diapo (`dr_copieRegle`, l. 22862), la fusion copie / trame (`dr_fusionCopie`, l. 22186), le suivi au geste dans l'Atelier (`dr_copiesSuivrePlanifier`, l. 22877 ; `dr_copiesSuivre`, l. 22878 ; `dr_classeSuitAtelier`, l. 22903), la copie au lancement (`dr_copieAuto`, l. 21206).

## AJOUTS DU 13/11/2026 (bis) — DÉROULÉ 9.3.0-㊵
- La copie suit pendant l'heure : l'ordre du lancement gardé, seules les diapos pas jouées bougent (`dr_classeSuitOrdre`, l. 22961).
- L'échéance : les 6 prochaines heures et « Autre date… » (`dr_prochainesEch`, l. 22259 ; `dr_echeanceChoisir`, l. 22263 ; `dr_echeanceCalendrier`, l. 22265 ; `dr_echeanceEnClair`, l. 22255 ; `dr_isoDuJour`, l. 22254).
- Un seul compte des diapos à reprendre (case close, case suivante, pilote) et de « séance finie » (`edtReprend`, l. 28683 ; `edtAReprendre`, l. 28688 ; `edtAReprendreSeance`, l. 28695 ; `edtSurClos`, l. 28699).
- Le récit jamais effacé par une écriture automatique (`dr_recitPerd`, l. 24135 ; `versionsDe` répare une liste absente).

## AJOUTS DU 14/11/2026 — DÉROULÉ 9.4.0-㊶
- Les fins d'heure écrites sans heure dans la trame : retirées à la lecture (`dr_normaliserTrame`, `dr-socle.js`) ; une par heure posée par le site (`dr_placerFins`).
- La date dans « Copier le travail » (panneau, Relecture, chapitre) et dans le récit (`dr-recit.js`).
- « Lier » : seules les évaluations QCM publiées (`loadAppList('qcm')`, `publiee !== false`).

## AJOUTS DU 15/11/2026 — DÉROULÉ 9.5.0-㊷
- « À régler » : `ouvrirARegler` et `alertesChapitre` (`dr-atelier.js`) ; le texte pour l'instance, le cadre « Coller la réponse de l'instance », l'aperçu, « Remplir », « ↩ Défaire ce remplissage » (note `LIVRAISONS/DEROULE-01-11/CI/NOTE-CI.md` au sas).
- Le ✍ du pilote : `#becr`, `dr-socle.js` l. 1967-1971 (mesure CH).

## AJOUTS DU 16/11/2026 — 9.6.0-㊸
- Les notes du chantier, avec chaque fonction touchée : sas `LIVRAISONS/DEROULE-01-11/CK/NOTE-CK-A.md` (déroulé : ✍, ↩ H, coupure, retomber, frise, numérotation), `CK/NOTE-CK-B.md` (« ⇄ Tout lier », corbeille et fiches, texte justifié), `CL/NOTE-CL.md` (séance à la corbeille, témoin, copie relue avant la corbeille).

## AJOUTS DU 17/11/2026 — 9.7.0-㊹
- Les chapitres qui suivent seuls : le bloc « CM » d'`index.html` (`chsTemoinLever`, l'abonnement à `/site/structure_maj` par `dr_sesEcouter`) ; note sas `LIVRAISONS/DEROULE-01-11/CM/NOTE-CM.md` (points 1 à 58).
- La file des écritures du déroulé : `dr_ecrire` (`dr-socle.js`).
- (9.8, 17/11) Une feuille qui suit les changements faits ailleurs, la fenêtre « changée ici et ailleurs » (cases à cocher, « Valider », « Plus tard ») : le bloc « CN » d'`index.html` (le témoin `/site/structure_maj/atelier`, les gardes des trois écrivains). L'image à droite avec les réponses, les diapos filles : `dr-socle.js` / `dr-classe.js` / `dr.css` (CO, point 3). « Documents de la séance… » avec les fiches du chapitre et « Toutes mes fiches… » : `dr-recit.js` (CO, point 8). La limite de 15 s par envoi, la clôture gardée sur l'ordinateur, la boîte noire (`…/boite/<heure>`, « POUR CHERCHER UNE PANNE ») : le bloc « CQ » d'`index.html` (`mjpcEcrireRest`). Notes : sas `LIVRAISONS/DEROULE-01-11/{CN,CO,CQ}/`.
- (9.9, 17/11) Une page en retard qui relit le hub avant d'écrire journal, état ou heure (617), l'Atelier sans marques de classe (613/634/643), la fenêtre « Tout est enregistré » (les écritures « en vol » dans `DR_ENR`) : `dr-socle.js` / `dr-atelier.js` / `dr-recit.js` (CR). Mandat : sas `MANDATS/DEROULE-01-11/DIMANCHE-08-11/CR-RESTE-DU-17-11.md`. Passation C17 → C18 : sas `MANDATS/PASSATION-C17-C18.md`.
- (9.10, 18/11) Les listes que le hub rend « à trou » (`[null, …]`) : `dr_repsSures`, `dr_parRangSur` (`dr-socle.js`), `dr_parDiapoRempli` (`dr-classe.js`) — tout `parDiapo` relu du hub y passe. Mandat : sas `MANDATS/DEROULE-01-11/DIMANCHE-08-11/CS-REPONSES-A-TROU.md` ; note et sonde : `LIVRAISONS/DEROULE-01-11/CS/`. Les sessions fuzzing : `docs/fuzzing/`.

## Ajouts de la 9.13.0-㊿ (20/11/2026)
- La photo de la copie d'avant le lancement, pour « Annuler » : `DR_CL.avant`, gardée aussi dans le navigateur (`dr_annulAvantGarder`, clé `mjpc-heure-avant`), oubliée à la clôture ; le message d'annulation n'est écrit qu'après relecture du hub (`dr_annulerHeure`, dr-classe).
- Le gel posé par Paul et le cahier de textes : « Y aller ▸ », « Retour au cours », la carte du cahier, « Expliqué à l'oral » ne le lèvent plus (dr-classe, dr-socle) ; la liste des 12 gestes qui touchent au gel : sas `LIVRAISONS/DEROULE-01-11/DA/NOTE-DA.md`, morceau 2.
- La réactivation à l'ouverture de « Où en est » : en mémoire seulement (`dr_reactOuvertureAssurer`), écrite au lancement.
- Les tests pour toujours : sas `LIVRAISONS/DEROULE-01-11/DA/sonde-da1.mjs` à `sonde-da6.mjs` (+ `lib-da.mjs`), dans `BS-BANC/banc.sh`.

## Ajouts de la 9.12.0-㊾ (19/11/2026)
- « On change de classe », la seule porte : `dr_changerDeClasse(vers)` (dr-recit) — `vers` = 'lancer' (`dr_lancer`), 'relire' (`dr_recitChargerClasse`), 'repetition' (`lancerRepetition`), 'quitter' (`dr_annulPageRemettre` : « Annuler cette heure », « ✕ Fermer »), 'atelier' et 'relecture' (`voir`). Elle ne touche pas à une heure lancée, à un écran d'ouverture ouvert, ni à une répétition.
- La trame de la page sans rien d'une classe (écrans posés par la Relecture, réactivations `react-h<n>-s<clé>`) : `dr_trameSansClasse`.
- Les deux tests pour toujours : sas `LIVRAISONS/DEROULE-01-11/CX/sonde-cx.mjs` (deux classes dans la même page, K1 à K8, K11) et `sonde-cx2.mjs` (rechargement en pleine heure, K9, K10) ; dans `BS-BANC/banc.sh`.
- Les données d'essai du banc (11/11, sans nom réel) : sas `LIVRAISONS/DEROULE-01-11/BS-BANC/donnees/` (`installer.sh`).

## Ajouts de la 9.11.0-㊽ (19/11/2026)
- Une heure déplacée par le glisser sur un créneau hors grille : la case d'arrivée vient de `edtHeuresAjoutees` (décision `epingle` + `venantDe`), posée par `edtProjeter` ; l'écriture reste `edtDeplacerVers`.
- La liste « Déplacer cette heure, ou en ajouter une… » : `edtCreneauxOu` (part du jour de la case) ; un créneau libre choisi dans la liste AJOUTE une heure (`edtChoisirOu` → `edtAjouterHeure`).
- La sélection coupée pendant le glisser : `edtGlisserMarquer` / `edtGlisserNettoyer`.
- Ce que la Relecture verse dans la mémoire de la page (`parDiapo`, `vuMax`) et qui est mis de côté en entrant dans l'Atelier : `dr_recitMemVue` (dr-recit), appelée par `voir`.
- Le jour de la case cliquée pour le titre « Où en est la… » : `DR_CL.caseIso`, `dr_jourDeLaCase`.
- La boîte noire retirée à l'annulation : fin de `dr_annulerHeure` (`mjpc_bn|<chemin de l'heure>`).
- La Relecture : taille des miniatures `dr_voletReluTaille` ; seules diapos jouées `dr_relJouees` + `DR_RELU_SEULES` lu par `volet` ; pages de la diapo ouverte `p85hPages`.

## AJOUTS DU 19/11/2026 — QCM 8.1.0 (conscience n°17-QCM)
- Sources : sas, branche `code-qcm` (`LIVRAISONS/CODE-QCM/src/`). Le nouveau format : `c5-format.js` (étapes, points, note), `c5-tablette.js` et `.css` (la tablette seule, le menu long, la certitude, le jugement du voisin), `c6-correction.js` et `c6.css` (la correction, la note qui se construit, « ⏱ hors temps », « ✓ compter »), `c7-pap.js` (aides par élève), `c3-evals.js` (types d'évaluation, prompt), `live/base.js` et `live/mjpc-core.js` (la séance au hub : `lancee/nf`, `essais/`, `aides/`, `dispenses/`).
- Cadrage : sas `MANDATS/CADRAGE-QCM-NOUVEAU-FORMAT.md` ; mandat `MANDAT-QCM-810-NOUVEAU-FORMAT.md` ; compléments `COMPLEMENT-QCM-810-E-FEUILLE-ET-CLE.md`, `COMPLEMENT-QCM-810-G-DETTES.md`, `COMPLEMENT-QCM-811-H-DETTES-ET-INCONNUES.md`.
- Bancs : `banc/banc-810a.js` à `banc-810e.js`, `banc-810g.js`, `banc/k-vitesse.sh`, `banc/banc-unique.sh` ; preuves et erreurs de la conscience : `VERDICT.md` ; captures `captures-810/`.
- Version en service : carte « ℹ️ Version » des Réglages (« 8.1.0 »).
- **QCM 8.1.1 (19/11/2026, C17-QCM)** : le relecteur des textes (tous les écrans d'une séance au nouveau déroulé, Mode test compris) : `banc/banc-811h.js` partie D ; la séance sur papier par le geste : `banc/banc-811i-papier.js` (K-I) ; la reconnexion d'une tablette après une connexion morte : `banc/b8016/veille.js` (parties C et D) ; mes contrôles fixes réécrits pour la tablette seule : sas `AUDITS/CONTROLES-QCM-APP/controles-app.js`. Le papier n'est jamais au nouveau déroulé : `SCN.nf` (`src/live/base.js`). Preuves : `VERDICT.md` (en tête) et `sorties/811h/`, `sorties/811i/`.
- **QCM 8.2.0 (20/11/2026, C17-QCM)** : le filtre qui fait disparaître une séance d'avant : `seanceDAvant` (`src/live/base.js`, aux deux endroits qui lisent les séances) ; une séance au nouveau déroulé = la marque `lancee/nf` seule (`S.nf`). Le marquage d'une évaluation sans type et le refus de lancement : `src/c3-evals.js` et `ACT.lancerSeance`. La copie typée de « Paris à la barre » pour les bancs : `banc/donnees/paris-a-la-barre-typee.json` (faite par `typer`, `banc/outils.js`) ; le banc de ce mandat : `banc/banc-820-j.js` (K-J). L'inventaire de l'ancien déroulé et ce qui reste : `VERDICT.md`.

- **QCM 8.2.1 (21/11/2026, C17-QCM)** : les questions qu'un élève a eues et la liste d'une compétence : `questionsEues`, `listeCompQ` (`src/c3-base.js`) ; la maîtrise d'une compétence, « — » sans question : `maitriseComp` (`src/c3-base.js`) ; l'élève sans question qui compte, traité comme un absent : `src/live/base.js` (règle unique, lue aussi par `seanceV`) ; la bonne réponse en mots (« A ou B », papier « A et B ») : `bonneEnMotsNF` ; l'en-tête d'une compétence : `EnteteCompCol` ; le titre et la sortie du Mode test : `TitreModeTestV`, `SortirTestV` ; le clavier d'une petite tablette : `DEDANS_NF`. Le détail de chaque morceau (K à O), les bancs `banc/banc-821-k.js` à `banc-821-o.js` et la passe finale `banc/passe-finale-821.sh` : `VERDICT-QCM-821.md` (sas, branche `code-qcm-821`).
- **QCM 8.2.1.1-micro (21/11/2026, C17-QCM)** : « La plus ratée » et le titre « 💡 Questions remarquables » du bilan de la classe : `erreurQ` et les deux bilans (`BilanClasse`, `BilanClasseH`) dans `src/c3-corr.js` ; les bancs : `banc/banc-821-m.js` (parties P1, P1b), `banc/banc-821-o.js` (P1).
- **QCM 8.2.2 (22/11/2026, C17-QCM)** : donner un type à une question d'avant les types, dans l'éditeur : `changerTypeQ`, `etapesDuTypeQ`, `casesDAvant`, `ChoixTypeV`, `TypeAChoisirV`, `troisLettresNF`, `SANS_TYPE` dans `src/c5-format.js` ; l'appel et le champ « 📖 Le texte étudié » dans `src/c3-evals.js` ; « avant » gardé à l'enregistrement dans `src/c3-soir.js` ; les bancs : `banc/banc-822-q.js`, `banc/banc-822-a.js`, `banc/passe-finale-822.sh`.
- **QCM 8.2.2.1-micro (22/11/2026, C17-QCM)** : le plein écran sur la tablette de l'élève : `pleinEcranEleve`, à la fin de `src/live/pages.js` ; le banc : `banc/banc-8221-micro.js` (à part, pas encore dans le banc unique).
- **QCM 8.2.4 (23/11/2026, C17-QCM)** : l'élève parti (`departEnCoursQCM`, la marque du départ dans `ACT.depart`, le voile de la moitié), le retardataire (`arrivee` dans l'entrée par le code, lue par `partiAQCM`), l'élève sans question qui compte : `src/live/base.js`, `src/c3-tablettes.js`, `src/c3-scenes.js` ; « ⏳ » / « ∅ » : `src/c3-pilot.js`, `src/c3-base.js` ; Mode test (tableau, « Finir à une autre heure ») ; légende du PDF : `src/c4-seances.js` ; bancs : `banc/banc-824-r1.js` à `r6`, `banc-824-b1.js`, `banc-824-b3.js`, `banc/passe-finale-824.sh` ; l'entrée des bancs : `banc/donnees/evalsnap.json`.
- **QCM 8.2.8 (05/12/2026, C17-QCM)** : `TERME_MOTS_NF = 5` et le compte des mots à part dans `nbMotsNF` (un mot à traits d’union compte pour un), `src/c5-format.js`.
- **QCM 8.2.9 (05/12/2026, C17-QCM)** : l'accord au sexe des phrases à « tu » se fait par `accF(e)` et `certLibNF(c, e)` dans `src/c5-tablette.js`, par `certMotNF(c, f)` dans `src/c6-correction.js` (avec la console de Paul, la ligne « hors temps » et la fiche du soir) et par `regleCo(e)` dans `src/maquette610.js` ; le banc est `banc/banc-829-accords.js`.
- **QCM 8.2.10 (05/12/2026, C17-QCM)** : `EcrCoeval` et `EcrCoeval3` sont retirés de `src/maquette610.js`. La co-évaluation sur feuille passe par `Coeval`/`Coeval3` de `src/etape3.js`. `EcrPassage` (`src/maquette.js`) sert encore à la séance sur papier.
- **QCM 8.2.11 (05/12/2026, C17-QCM)** : la règle « séance sur papier », c'est `papierH()` (`src/c3-pilot.js`). Elle ferme le bouton du téléphone (`TelClose`, `src/c3-telephone.js`) et ceux de la console (`Pilot`, `src/c3-pilot.js`), et sert de garde dans `ACT.lancerQuestion` (`src/live/base.js`). Le banc est `banc/banc-8211-papier.js`.
- **QCM 8.2.13 (06/12/2026, C17-QCM)** : `TelPapier` (séance sur papier) et `TelPause` (séance finie à une autre heure, `deroule.autreHeure`) sont dans `src/c3-telephone.js`, et c'est `telDuMoment` qui les choisit. L'endroit où reprendre est `deroule.reprise` : `ACT.finirAutreHeure` (`src/live/base.js`) le garde pendant l'installation d'une reprise. Bancs : `banc-8212-tel-papier.js`, `banc-8213-pauses.js`.
- **QCM 8.2.14 (06/12/2026, C17-QCM)** : la reprise est réglée par `repriseAttendH` et `lieuRepriseH` (`src/c3-pilot.js`). Ces règles servent au bouton, à la carte, à la ligne d'état et à la colonne des temps de la console, ainsi qu'au téléphone (`TelClose`, `src/c3-telephone.js`). `rouvert` est gardé dans `ACT.pause`, `ACT.reprendre` et `ACT.finirAutreHeure` (`src/live/base.js`). Banc : `banc-8214-reprise.js`.
- **QCM 8.2.15 (07/12/2026, C17-QCM)** : la liste des évaluations est dans `CarteEvaluationsV` (`src/c3-evals.js`). On y trouve le pliage gardé dans le navigateur, les deux lignes, les couleurs de niveau et « Ch1. ». Le bandeau de la clé est retiré de la console par une veille, et stylé côté élève. Banc : `banc-8215-liste.js`.
- **QCM 8.2.16 (07/12/2026, C17-QCM)** : l'investissement et l'autonomie sont dans `src/c8-s10.js` (`mesureS10`, `etatCycleS10`, `cycleClasseS10`, seuils `seuilsS10`, styles `src/c8-s10.css`). La règle de maîtrise unique est `regleQCM` (`src/live/base.js`, avec `noteEchelleQCM`, `sur20EchelleQCM`) ; le plafond de la bonus et sa compétence à part sont dans le même fichier. Banc : `banc-8216-autonomie.js`.
- **QCM 8.2.17 (08/12/2026, C17-QCM)** : le bouton 🕵️ de la liste est dans `src/c3-evals.js` ; « N à valider » et « 🕵️ Valider » de l'éditeur dans `src/c5-format.js` (ouvre `c-faux-termes` sur la question). Les lettres des sous-questions : tablette, bilan, console, téléphone, correction (`src/c6-correction.js`), prompt ; les clés JSON restent `etapes`. Banc : `banc-8217-lettres.js`.
- **QCM 8.2.7 et MJPC 9.14.0-72 (02/12/2026, C17-QCM)** : les mots du cours — lus à `taxonomie/termes` (un champ par domaine, écrit par MJPC seul, Panneau prof › Taxonomie, fonctions `_taxoMots*`) ; QCM : `motsCoursNF` et `longueListeNF` (`src/c5-format.js`), le cadre au collage dans `FauxTermesVC`, la carte des Réglages et `PHRASES_MANQUE` (`src/c3-evals.js`).
- **QCM 8.2.6-micro (01/12/2026, C17-QCM)** : `minutesV` (les durées de la séance en minutes justes, `src/c3-evals.js`) ; `jetonDureesV` sans les 12 s après la réponse ; la règle des 12 et 20 réponses dans la déclaration `listes` (`src/c5-format.js`).
- **QCM 8.2.6 (29/11/2026, C17-QCM)** : la comparaison unique du menu long (`cleNF`, `chercherNF`, `memeNF`, `nbMotsNF`), la liste à deux couches (la taxonomie écrite et débranchée, `notionsTaxoNF`), le clavier, les phrases sous le champ : `src/c5-format.js`, `src/c5-tablette.js` ; le vérificateur des réponses et les champs `citation` (étape) et `enchainement` (question) : `src/c5-format.js`, `src/c3-evals.js` ; la preuve écrite à part du clic (`sessions/<id>/preuves`, `comptees`), la fenêtre de la preuve, « ✔ Compter juste », la marque « ∅ pas de réponse » cliquable (`SansReponseNF`) : `src/live/base.js`, `src/c6-correction.js` ; l'infobulle périmée retirée : `poserBulles`, `src/c3-bulles.js` ; contrôles fixes : `AUDITS/CONTROLES-QCM-826-TERMES/cas.json` (sas) ; bancs : `banc/banc-826-*.js`, `banc/passe-finale-826.sh` (variables `APP`, `VOIE` ; un banc joué à la main demande `APP_FILE` et `EVAL`).
- **ardoise.html 1.0 (02/12/2026)** : l'ardoise des tablettes, fichier à part (ni base, ni MJPC-CORE, ni portail). Deux toiles : `base` (ce qui est posé) et `surcouche` (le geste en cours, la sélection). Les éléments dans `objs`, types `trait`, `souligner`, `entourer`, `crochets`, `encadrer`, `texte`, `etiquette`, chacun avec `id` et `t` (horodatage). Couleurs permises par outil : `PERMISES`. Sauvegarde : `enregistrer` / `charger` (clé `ardoise-v1`), l'onglet voisin suit par l'événement `storage`. La frappe au clavier : `creerTexte`, `commencerEdition`, `majTexte`, `terminerEdition` (une zone de saisie posée sur l'élément). Les boutons répondent au doigt levé (`appui`), parce que Chrome perd parfois le clic qui suit un tracé.
- **ardoise.html 1.0.1 (02/12/2026)** : la bande vide en haut à droite (sous la croix de l'app des tablettes) = le `padding` droit de `#barre` (72 px) ; le « ? » (`bAide`) est dans le groupe d'Annuler.
- **ardoise.html 1.1 (02/12/2026)** : le retour à la ligne des textes tapés : `largeurMax`, `lignesDe` (le navigateur coupe dans `#miroir`, copie invisible de la zone de saisie), `lignes` (mise en cache, vidée par `dimensionner`), `placerSaisie` (la zone de saisie prend la même largeur quand le texte est coupé) ; les crochets seuls : types `ouvrant` / `fermant` (`SEULS`, `DENT`, `segmentsSeul`, ronds `n` / `s` dans `poignees` et `redim`) ; la barre resserrée sous 1 140 px : le `@media` en fin de style.
- **ardoise.html 1.2 (02/12/2026)** : la garde contre le « clic » qu'Android 8.1 envoie après un toucher = `dernierToucher` dans `appui` (700 ms) ; « Fermer » toujours visible dans l'aide = `.boite .boutons` en `position:sticky`.
- **ardoise.html 1.3 (04/12/2026)** : l'encre au fil du doigt = `encrer` (appelée au `pointerdown` et au `pointermove` d'un trait, sans `planifier`) ; l'historique d'Annuler = listes d'éléments (`memoriser`, `memeListe`), jamais de texte ; la sauvegarde différée = `enregistrer` → `sauverMaintenant` (250 ms, jamais pendant un geste ; `visibilitychange` et `pagehide` forcent).
- **ardoise.html 1.4 (06/12/2026)** : la lecture des mots pour le récit = `lecture()` (bloc « lecture des mots » avant `window.ardoise`), avec `PONCT`, `motsTapes` (chaque mot tapé, sa boîte, sa ligne), `rangeeDe`, `cite` ; exposée en `window.ardoise.lecture`. Une étiquette posée en cliquant sur un trait garde son id dans `sous` (`creerTexte`), effacé quand on la déplace (`translater`). Le geste posé n'est plus pris (`case 'creer'` dans `pointerup` ; les ronds bleus et la croix seulement avec Déplacer).
- **ardoise.html 1.5 (06/12/2026)** : la flèche = type `fleche` (`x1,y1` départ, `x2,y2` arrivée, toujours bleue : `PERMISES.fleche`) ; bloc « la flèche » avant « dessin » : `FL` (réglages), `accrocheFleche` (le bout se pose sur l'ovale, le cadre ou le mot tapé sous le doigt), `cheminFleche` (arc ou chemin par la marge, recalculé à chaque dessin), `pointe`, `dessinerFleche` ; création dans `forme` (arrivées côte à côte), reprise dans `redim`, lecture `de` / `vers` dans `lecture`.
- **ardoise.html 1.6 (06/12/2026)** : l'interligne des textes tapés = `LH_TEXTE` (135 px), gardé dans chaque texte (`il`, absent avant la 1.6) et lu par `interligne` ; le cadre visible pendant la frappe = `placerSaisie` (largeur jusqu'au bord) ; reprendre un texte par son cadre = `cadreTexte` ; jamais collé = `ligneLibre` (dans `creerTexte`, `majTexte`, et au doigt levé de Déplacer) ; un texte ne se touche que par ses mots = `touche`, cas `texte`. Flèche : point de départ (`FL.point`, `geste.depart` dans `pointerdown`, `redessinerSurcouche`), couloirs = `couloir` et `margeGauche` dans `cheminFleche`.
- **ardoise.html 1.7 (06/12/2026)** : plus d'outil « Écrire » (outil de départ : `taper` ; `encrer` et le geste `trait` retirés ; `tracerTrait`, `touche`, `translater`, `valide` gardent les traits d'avant) ; le point de départ au-dessus du mot = `accrocheFleche(x, y, depart)` ; les nuances = `NUANCES`, `nuanceLibre`, `teinte` (champ `nu` de la flèche).
- **ardoise.html 1.8 (06/12/2026)** : l'aimant = `aimanter` (appelé au doigt levé, `case 'creer'` de `pointerup`), `PADC` ; l'écart entre les mots = `ECART`, `ecart`, `largeurTexte`, `ecrireLigne` (dessin, `lignesDe`, `dimTexte`, `placerSaisie`, `motsTapes`) ; l'apostrophe = `motsTapes` (deux mots) et `cite` (recolle) ; les pointillés = `basculerPointilles`, champ `pt` du souligné (dessin `case 'souligner'`, `translater`, `valide`, `lecture` → `pointilles`).
- **ardoise.html 1.9 (06/12/2026)** : la police = `@font-face 'ArdoiseRoboto'` en tête du style, fichier `polices/roboto-latin-400-normal.woff2` (licence `polices/LICENCE-Roboto-OFL.txt`), `POLICE` ; le redessin quand elle arrive = `document.fonts.load(…).then(dimensionner)` après le `ResizeObserver`.
- **ardoise.html 2.0 (08/12/2026)** : l'envoi au tableau = bloc « l'envoi au tableau (2.0) » avant le démarrage : `HUB_DEFAUT` (`mjpc-hub`), `HUB` (`?hub=` accepté seulement pour l'ordinateur même), `RACINE` (`?test`, `?repetition`), `ID_ARDOISE` (`localStorage` `ardoise-id`), `ecouterAppel` (flux `put`/`patch`), `appelValide` (`PERIME` : appel d'une heure passée ignoré), `monGroupe`, `seul`/`T` (« tu » / « vous »), `suivreAppel`, `nouvelAppel` (archive `ardoise-archives`, état `ardoise-envoi`), `montrerGroupes` (`#vGroupes`), `majEtat` (la bande `#bande`/`#bandeMsg`, `#chrono`, `body.fige`, la flèche `#envoi`), `ecrireNoeud`/`mesurerHeure`/`signaler`, `envoyerAuTableau`, `envoiDiffere` (correction en direct, 300 ms), `flecheATirer`, le tableau = `VOIR`, `vue`, l'écoute de `ardoise-montrer`, `demarrerEnvoi` ; consignes des outils en « vous » = `AIDES_VOUS`, `aide` ; la bulle devenue ligne = `toast`, `cacherToast`.
- **ardoise.html 2.1 (14/12/2026)** : la gomme qui épargne la phrase tapée = `gommer` (filtre `o.type === 'texte'`) ; ses consignes = `AIDES.gomme`, `AIDES_VOUS.gomme`, l'aide (`#vAide`), l'infobulle du bouton ; la phrase neuve posée tout en haut = `creerTexte` (`ligneLibre(0, …, -Infinity)`) ; consignes de Taper = `AIDES.taper`, `AIDES_VOUS.taper`, l'aide.


| la bande de la rédaction au canon de la dictée (1.4.33-RU, M1) : arrêts, types sous la carte, case, B/U/R, « Déjà marqué », règle unique de la recopie corrigée | `redaction.html` : `rcBandeOuvrir`, `rcBandeType`, `rcBandeRecopie`, `rcBandeRemettre`, `rcArretsLigne`, `rcMotsSuivre`, `rcCleSuitSesMots`, `rcPhotoPrete`, `stRqEleve`, `stRqARevoir` (index des fonctions, ajout du 08/12) ; mandat et décisions de Paul : sas `MANDATS/REDACTION-UNIVERSELLE/MANDAT-DETTES-RU-05-12.md` (points 1 à 69) ; rapports et captures : sas, branche `c20-dettes-ru-M1`, `MANDATS/REDACTION-UNIVERSELLE/LIVRAISON-C20-M1-*.md`, `CAPTURES-C20-M1-PROMOTION/` |
| les réglages de la recopie (1.4.35-RU, R1) : guillemets, ligne en grand, trait rouge sur une page v7, Entrée, ¶, en-tête stable, page à deux encres | `redaction.html` : `rcGuillemet`, `rcMargePage`, `rcEncreAGauche`, `rcLignesCourtes`, `scEstV7`, `scSeuilEncre` ; rapport et bancs : sas, branche `c20-m5-ronds`, `LIVRAISON-C20-R1.md` |
| l'onglet « Étude de texte » (1.4.36-RU) : sujets prêts, genre, « Préparer le sujet », la Q10 en réécriture, la rangée « Réponse à la question » | `etude-de-texte.js` (à côté de `redaction.html`) ; dans `redaction.html` : `ruEstEtude`, `ruGenreOnglet` ; mandat et rapport : sas, `MANDATS/ETUDE-TEXTE/MANDAT-ETUDE-13-12.md`, branche `c20-etude`, `LIVRAISON-C20-ETUDE-E1.md` ; sujets : sas `MANDATS/ETUDE-TEXTE/sujets/` |
| le rangement des feuilles (1.4.37-RU) : une feuille à un seul élève, l'arrêt, le signalement, le transfert d'une page | `redaction.html` : `scFeuilles`, `scSoeurs`, `scArretFeuille`, `scSignalFeuilles`, `scTransferer` ; mandats et rapport : sas `MANDATS/REDACTION-UNIVERSELLE/MANDAT-P1-PAQUET-13-12.md`, `MANDAT-P1-DETTES-13-12.md`, branche `c20-p1-paquet`, `LIVRAISON-C20-P1.md` |
| la ligne recopiée sous la loupe et la lecture des numéros (1.4.38-RU) | `redaction.html` (Recopier) ; `etude-de-texte.js` : `etRepere`, `etQuestionDuRepere` ; mandat sas `MANDATS/ETUDE-TEXTE/MANDAT-NUIT-13-12.md`, rapport `c20-nuit` `LIVRAISON-C20-NUIT-N1.md` |
| E3 : l'export d'une étude, le chargement, la bande question par question, la Q10, la réponse commune et la suite (1.4.39-RU) | `etude-de-texte.js` ; rapport sas `c20-nuit` `LIVRAISON-C20-NUIT-N2.md` ; mandat `MANDAT-ETUDE-13-12.md` (E3) et `MANDAT-NUIT-13-12.md` |
| la gestion des débuts : « à vérifier », « Pas de réponse », réponse vide, hors de l'ordre, deux fois la même question, « débuts : n/14 » (1.4.40-RU) | `etude-de-texte.js` : `etAnalyse`, `etGarderPropositions`, `etReponsesVides`, `etSansReponseOuvrir`, `etDebutsCarte` ; rapport sas `c20-nuit` `LIVRAISON-C20-NUIT-N3.md` |
| l'étude sans restes de la rédaction ; le fichier élève et le bilan d'une étude (1.4.42-RU) | `etude-de-texte.js`, `redaction.html` ; rapports sas `c20-n4` (`LIVRAISON-C20-N4.md`, `-E4A.md`, `-E4B.md`) ; mandats `MANDAT-N4-14-12.md`, `MANDAT-E4-14-12.md` ; audit `c20-audit-etude` |
| les doutes de l'extension dans « Recopier » ({{mot}}, [?], « N doutes à lever », l'export qui attend, « Recopie de l'extension finie », « Copier le prompt de recopie ») (1.4.45-RU) | `etude-de-texte.js` : fonctions `dt…` ; `redaction.html` (accroches de Recopier) ; sources sas `MANDATS/REDACTION-UNIVERSELLE/maquette/doutes.js` (branche `c20-doutes`) ; mandat `MANDATS/ETUDE-TEXTE/MANDAT-DOUTES-14-12.md` ; rapport `LIVRAISON-C20-DOUTES.md` ; prompts `PROMPTS-RECOPIE-STRICTE.md` |
| le décalage de la recopie, remis en place en quittant la page (1.4.46-RU) | `redaction.html` : `rcDecalageTrouver`, `rcQuitterPage`, `rcRemettrePage`, `rcRemiseAnnuler` (bloc « [C20-étude D2] ») ; sources sas `recopie.js` (branche `c20-d2-sur-dt1`) ; mandat `MANDATS/ETUDE-TEXTE/MANDAT-DECALAGE-14-12.md` et complément `COMPLEMENT-D2-14-12.md` ; rapport `LIVRAISON-C20-DECALAGE.md` ; trace au site `scan/recopie/pages/<pid>/replacements` |
| deux fenêtres sur la même copie : l'écriture par différence (PATCH) et la fusion de ce qui vient d'ailleurs (1.4.47-RU) | `redaction.html` : `ruEcrirePatch`, `ruF2Diff`, `ruF2Fondre`, `rcF2Distant` (bloc « [C20-étude F2] ») ; mandat sas `MANDATS/ETUDE-TEXTE/MANDAT-DEUX-FENETRES-14-12.md` ; rapport `LIVRAISON-C20-DEUX-FENETRES.md` ; banc `banc/deux-fenetres.mjs` (branche `c20-d2-sur-dt1`) |
| l'export d'une étude au fil de la relecture : un envoi dès 8 copies prêtes, les copies au doute attendent (1.4.48-RU) | `etude-de-texte.js` : `etPretes`, `etAvecDoute`, `etRaisonExport`, `etExportIA` ; `redaction.html` : `rcEtatIA` (la ligne d'état, « ↻ Renvoyer ») ; sources sas `etude-e3.js`, `recopie.js` (branche `c20-micro-export`) ; mandat `MANDATS/ETUDE-TEXTE/MANDAT-EXPORT-AU-FIL-14-12.md` ; banc `banc/doutes.mjs` (DT-7) |
| l'écriture grise (crayon, noir pâle) reconnue comme encre ; le cadre de la bande sur le mot (1.4.49-RU) | `redaction.html` : `rcRepere`, `rcEncreRepere`, `rcEncre` ; source sas `recopie.js` (branche `c20-encre-grise`) ; mandat `MANDATS/ETUDE-TEXTE/MANDAT-ENCRE-GRISE-17-12.md` ; sonde `MANDATS/ETUDE-TEXTE/encre-grise-sonde.js` ; banc `banc/encre-grise.mjs` |
| les soulignés qui tombent sur le mot : la queue d'encre isolée, plus de coupe en tête, la bande qui lit le corps de l'écriture (1.4.55-RU) | `redaction.html` : `rcIsoles`, `rcLettre`, `RC_COUPE`, `rcPoidsLettre`, `rcSur`, `rcCorpsDe`, `rcLireBande`, `rcEncrePx` ; source sas `recopie.js` (branche `c20-placement`, `97254f82a`) ; mandat `MANDATS/ETUDE-TEXTE/MANDAT-PLACEMENT-SOULIGNES-21-12.md` et compléments P2, P3, P5 ; rapport `LIVRAISON-C20-PLACEMENT.md` ; la suite : `MANDAT-FILIGRANE-23-12.md` |
| les places des mots et le filigrane, la coupe des noms, les doutes, la consigne de l'IA, l'image du sujet (1.4.59-RU) | `redaction.html`, `etude-de-texte.js`, `sujets/dnb-blanc-12-2026/image-1.jpg` ; sources sas branche `c20-ia-principe` (`2d9b8975f`) : `recopie.js`, `scan.js`, `doutes.js`, `etude-e3.js`, `etude-ia.js`, `avancement.js`, `gen-maquette.py` ; mandats `MANDAT-FILIGRANE-23-12.md`, `COMPLEMENT-FILIGRANE-F2-24-12.md`, `MANDAT-NOMS-DOUTES-F3-24-12.md`, `MANDAT-IA-CONSIGNE-I1-25-12.md` et compléments I1-b à I1-e ; règle des images des sujets `MANDATS/ETUDE-TEXTE/sujets/README.md` |
| le cadre « Maîtrise de la langue » qui dit vrai : la phrase de la note de service du 11/09/2026, le barème du brevet blanc, la virgule (1.4.60-RU) | `etude-de-texte.js` (`buildDiagnosticHtml` : le cadre, `etPts`), `etude_dugain.html` (le cadre et la grille barème), `redaction.html` (version) ; sas : mandat `MANDATS/ETUDE-TEXTE/MANDAT-LANGUE-973-29-12.md` et compléments 1 à 3, branche `c20-langue-973`, `LIVRAISONS/ETUDE-LANGUE-973/` |
| les miniatures d'`index.html` qui ne se font plus glisser (9.14.0-95) | `index.html` (`draggable="false"` sur les images des miniatures) ; mandat sas `MANDATS/MINIATURES/MANDAT-MINIATURES-INDEX-13-12.md`, rapport `c20-miniatures-index` ; sources `samedi/miniatures-1` |
| le découpage des scans A3 en deux pages, l'ordre du livret, la page 1 reconnue à ses cases, le seuil d'encre propre à chaque page (1.4.34-RU, M5-A3) | `redaction.html` : `scA3`, `scA3Debout`, `scDeuxPages`, `scUneMoitie`, `scFormePage`, `scPageUn`, `scMemeSource`, `scSeuilEncre`, `SC_CASES_P1`, `SC_PAGE_UN` (index des fonctions, ajout du 09/12) ; mandat : sas `MANDATS/REDACTION-UNIVERSELLE/MANDAT-DETTES-RU-05-12.md` (points 62, 66, 71) ; rapport et bancs : sas, branche `c20-m5-a3`, `LIVRAISON-C20-M5-A3.md`, `banc/m5-a3.mjs` |

## AJOUTS DU 13/12/2026 — PROMOTION `correction_dictee.html` 6.7.0-L19 (conscience C21)

| Quoi | Où |
|---|---|
| le tableau « Détail de ta note », la phrase à recopier | `correction_dictee.html` : `tableauNote` (appelle `computeNote`), `nErreursARetrouver`, `phraseARecopier` |
| la case « Regagner des points », les réglages d'une dictée | `reglagesDicteeL19` (une seule lecture), `regainFigeL19`, `TEXTES_REGAIN_L19` |
| le lancement en 3 étapes, le verrou pendant l'heure | `ReglagesLancementL19`, `ecrireConfigL19`, `verrouHeureL19` |
| le mandat, l'audit, les captures, le code et les bancs | sas : `MANDATS/MANDAT-DICTEE-L19-LANCEMENT-REGAIN-TABLEAU.md` ; branches `audit-dictee-l19`, `captures-dictee-l19`, `code-dictee-l19` (`LIVRAISONS/DICTEE-CORRECTION/L19-1` à `L19-3`, `L19/VERDICT.md`) |
| ce qui reste à faire | sas : `LIVRAISONS/DICTEE-CORRECTION/L19/RESTE-A-FAIRE-POUR-LA-CONSCIENCE.md` ; registre : « CE QUI RESTE APRÈS L19 » |
| revenir à 6.7.0-L18 | `docs/MJPC6-restauration.md`, point de retour du 13/12 (blob `3b9c4e98719d`) |
| le fichier d'autocorrection de l'élève de l'étude : le parcours par question, les exercices, l'aide de la banque dans la notion de la faute, la note à la fin (1.5.0-RU) | `parcours-moteur.js`, `parcours.css` ; fabriqué par `paFichier` dans `etude-de-texte.js` ; « 📨 Fichiers École Directe » de l'étude |
| le prompt et l'import du parcours pour l'IA, et leur contrôle (1.5.0-RU) | `etude-de-texte.js` : `paPrompt`, `paImporter`, `paControler` ; « 🤖 Parcours : prompt pour l'IA », « 📥 Importer le parcours de l'IA » |
| le corrigé de chaque question d'une étude, sa case, son prompt et son import (1.5.0-RU) | `etude-de-texte.js` : `coPrompt`, `coCharger` ; « Préparer le sujet » |
| la banque de questions en production (1.5.0-RU) | `banque-questions.json` (lue par l'étude seule) ; fabriquée au sas par `MANDATS/BANQUE-QUESTIONS/fabriquer-banque-prod.py` |
| la case du texte d'un exercice « Clique sur un mot » qui s'ouvre à la bonne ligne ; les bandes et le retrait des lignes du texte du fichier de l'élève (1.5.1-RU) | `parcours-moteur.js` l. 306 (`exercice`, forme `cit`) ; `parcours.css`, règles `.pa-texte>div` |
| « oe » = « œ » dans la comparaison de la réécriture d'une étude (1.5.2-RU) | `etude-de-texte.js` : `etReComparer` (par `rcMemeMot` de `redaction.html`) |
| Le mode de correction d'une étude (brevet strict / contrôle continu), 1.6.0-RU | `etude-de-texte.js` : `etMode*` (la barre de « Préparer le sujet ») ; la note : `totalScore` (dans `ETD`) |
| La valorisation d'une étude (1.6.0-RU) | `etude-de-texte.js` : `etValo*` (le cadre « ✦ Valorisation » de la bande), `va*` (prompt et import de l'IA, fenêtre « Fichiers École Directe ») ; au site : `scan.etude.valorisation[Qid] = {ia, pts}` |
| L'entrée du fichier de l'élève : huit coches une à une (1.6.0-RU) | `parcours-moteur.js` : `coches`, `apparaitre` ; `parcours.css` |
| La fin du fichier : note ligne par ligne, deux colonnes en contrôle continu (1.6.0-RU) | `parcours-moteur.js` : `fin`, `tesPoints`, `nrDit`, `plafondDit` |
| L'interrupteur « Filigrane : visible / masqué » de « ✍ Recopier » (1.6.1-RU) | `redaction.html` : `#rcFilVoir`, `rcFilVoirPoser`, `rcFilVoirBrancher` ; la clé du navigateur `mjpc_fil_masque` |
