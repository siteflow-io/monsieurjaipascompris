# INDEX DES FONCTIONS — MJPC 6

> **À quoi il sert.** Répondre en UNE commande à : *« est-ce que ça existe déjà, et où ? »*
> C'est la réponse à la cause des bugs successifs, identifiée par Paul le 25/08 :
> *« vu que la connaissance du site est partielle, l'IA code par-dessus l'existant sans le connaître. »*
>
> **Comment s'en servir.** Ne le lis pas en entier : **cherche dedans.** Avant d'écrire une fonction,
> avant de proposer une fonctionnalité, cherche le mot-clé ici. Si tu trouves, va lire le code.
> Si tu ne trouves pas, cherche un synonyme, puis seulement alors conclus que ça n'existe pas.
>
> **Ce qu'il contient.** Toutes les fonctions du site ET du moteur : nom, arguments, taille,
> ligne, ce qu'elle fait (tiré de son commentaire), qui l'appelle, ce qu'elle appelle.
>
> **Régénérable** : `python3 index_fonctions.py` sur la production courante.


**2949 fonctions** — site : 2949 · moteur : 0


## SOMMAIRE DES FAMILLES

- **ATELIER — feuilles, documents, impression** — 223 fonctions
- **ATELIER — prompts et écrans IA** — 19 fonctions
- **CHAPITRE — injection JSON, inventaire, les quatre voies** — 72 fonctions
- **DIVERS — socle du site** — 621 fonctions
- **DIVERS — utilitaires internes** — 272 fonctions
- **DÉROULÉ INTÉGRÉ (8.75.0) — p8 : notes, mesure lisible, pages, schémas** — 107 fonctions
- **DÉROULÉ INTÉGRÉ (8.75.0) — socle, classe, atelier, tableau, récit, recyclage (dr-*.js inlinés, sas LIVRAISONS/INTEGRATION/dr/)** — 1114 fonctions
- **EMPLOI DU TEMPS — grille, calendrier, créneaux, cases, lancement (8.73.0 → 8.75.0)** — 301 fonctions
- **PONT DÉROULÉ — cadre, adaptateur, trame, identités, trace** — 22 fonctions
- **PONT DÉROULÉ — pilotage, lancement, clôture, reprise** — 3 fonctions
- **SESSION — les trois appareils (pilote, tableau, téléphone)** — 17 fonctions
- **SOCLE — hub, écriture, lecture** — 39 fonctions
- **SÉCURITÉ — coffre, clé, empreintes (M-SÉCU) — corps à ne jamais modifier** — 29 fonctions
- **ÉDITEUR — arborescence, publication, liaisons** — 92 fonctions
- **ÉDITEUR — les quatre onglets (Structure, Déroulé, Relecture, Papier)** — 8 fonctions
- **ÉDITEUR — sommaire natif** — 10 fonctions


## ATELIER — feuilles, documents, impression

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `atAccord` | id,n,defaut | 66 o | (sans commentaire ni indice) | atelierDocumentHTML |
| `atAdresseAffichage` | doc,quoi | 676 o | Le libellé à l'écran se recalcule depuis le hub quand il est chargé (l'écran est à jour) ; sinon le libellé stocké à la sélection fait secours ; | atAdresseVersValeurs, atHtmlChampsUnique, atelierDocumentHTML, ed2PanneauFeuille |
| `atAdresseCles` | r | 340 o | [C5-UID] \u2464 la CL\u00c9 courante d'une adresse : par identit\u00e9 d'abord, par rang ensuite. | — |
| `atAdresseLisible` | r | 1155 o | L'adresse en toutes lettres — « 3e › Chapitre 1 › Séance 8 » (ordres du hub si chargés) | atProposerDepot |
| `atAdresseVersValeurs` | r | 469 o | Les champs d'affichage `chapitre`/`seance` suivent l'adresse (flux Windows). | atRattPoserChapitre, atRattPoserSeance |
| `atAjouterBloc` | id,silencieux | 179 o | (sans commentaire ni indice) | atAppliquerProduit, atHtmlBlocs, atToggleCase |
| `atAjouterCaseFiche` | u,id | 328 o | (sans commentaire ni indice) | atHtmlFiches |
| `atAllerComposante` | comp | 558 o | Le clic dans l'aperçu mène à la section d'éditeur correspondante. | atMessageApercu |
| `atAnnulerEnr` | — | 69 o | (sans commentaire) touche #at-ia-diff | atConfirmerEnr, atEnregistrerAvecDiff |
| `atApPrec` | — | 61 o | (sans commentaire ni indice) | atRendreApercu |
| `atApSuiv` | — | 49 o | (sans commentaire ni indice) | atRendreApercu |
| `atAppliquerProduit` | pid | 391 o | le piston : pré-coche le lot — la main reste entière (on peut tout décocher après) | atRendreEditeur |
| `atArbrePremiereSeance` | — | 676 o | [E2] par dr_lire / dr_ecrire (13 · 25) | atVuesMonter, atVuesPoser |
| `atArchiveDate` | ts | 190 o | (sans commentaire) affiche/emploie : « date inconnue » | atArchiveRelire, atArchiveRestaurer, atArchivesComparer, atArchivesRendre |
| `atArchiveRelire` | i | 294 o | (sans commentaire) affiche/emploie : « <div class= · ><b>Version du  » — touche #at-arch-vue | atArchivesRendre |
| `atArchiveRestaurer` | i | 986 o | ⑤ RESTAURER : archive l'état actuel AVANT de le remplacer — on ne perd jamais l'état d'avant, exactement comme à l'enregistrement. | atArchivesRendre |
| `atArchiverPuisEcrire` | produit,ancien,nouveau,cb | 434 o | ③ ARCHIVE AVANT, ABANDON SI ELLE ÉCHOUE | atArchiveRestaurer, atConfirmerEnr |
| `atArchivesCocher` | i,on | 302 o | (sans commentaire) touche #ar-cmp | atArchivesRendre |
| `atArchivesComparer` | — | 444 o | ⑤ COMPARER deux archives — le MÊME atDiffHtml qu'à l'enregistrement. | atArchivesRendre |
| `atArchivesLire` | produit,cb | 261 o | ⑤ LA LISTE DES ARCHIVES | atArchivesOuvrir |
| `atArchivesOuvrir` | — | 262 o | (sans commentaire) affiche/emploie : « <p class= · >Lecture des archives\u2026</p> » — touche #at-arch-zone | atArchiveRestaurer, atIAModifier |
| `atArchivesRendre` | — | 1458 o | (sans commentaire) affiche/emploie : « <p class= · ;     return;   }   var h= » — touche #at-arch-zone | atArchivesOuvrir |
| `atBlocEdition` | — | 1254 o | ① Le bloc d'édition, UN SEUL, appelé par les TROIS écrans. Trois copies auraient divergé — c'est précisément ce qui a produit « deux versions empilées ». | atIARendre, chRendre |
| `atBlocsDe` | id | 109 o | blocs multiples : la case a activé la ZONE ; « + » ajoute un second bloc, ↑ ↓ réordonnent, ✕ retire (décision de la conscience, Q1) | atHtmlBlocs |
| `atBougerBloc` | i,delta | 155 o | (sans commentaire ni indice) | atHtmlBlocs, atHtmlCaseFiche |
| `atBrouillonCle` | id | 83 o | clés du brouillon local : préfixe distinct en mode test (confinement nommé) | atBrouillonEcrire, atBrouillonEffacer, atBrouillonLire |
| `atBrouillonEcrire` | — | 123 o | (sans commentaire ni indice) | atEcrireDocGarde, atMarquerModifie |
| `atBrouillonEffacer` | id | 61 o | (sans commentaire ni indice) | atEcrireDocGarde, atEnregistrerMaintenant, atFicheRetirer, atOuvrirDoc (+3) |
| `atBrouillonLire` | id | 108 o | (sans commentaire ni indice) | atOuvrirDoc |
| `atBrouillonsTestPurger` | — | 542 o | (sans commentaire ni indice) | atelierOuvrir |
| `atCaseGrisee` | id | 410 o | une case du gabarit — grisage qui CONSEILLE (dépendances, rattachement), jamais un verrou : le clic active quand même, avec l'avertissement | atHtmlCase, atToggleCase |
| `atChExporter` | — | 455 o | (sans commentaire) affiche/emploie : « Ce chapitre n\u2019est plus l\u00e0. · Chapitre export\u00e9 :  » | ed2Papier |
| `atChSlug` | t | 176 o | [PONT-A] P3ter — EXPORT CHAPITRE POUR L'IA DE RELECTURE Le chapitre TEL QU'IL EST (titre, entrée, compétences, séances complètes : | atChExporter, atExporterDoc |
| `atChampChapitre` | champ,val | 566 o | (sans commentaire) affiche/emploie : « le champ \u00ab  ·  \u00bb du chapitre » | atEditerChapitreRendre, dr_ouvEcrire, dr_ouvEcrireTout |
| `atChampItem` | j,k,champ,val | 682 o | (sans commentaire) affiche/emploie : « le champ \u00ab  » | atEditerChapitreRendre |
| `atChampSeance` | j,champ,val | 1399 o | (sans commentaire) affiche/emploie : « \u00e9crivain d · \u00e9craser (atProposerSommaire), et l » | atEditerChapitreRendre, atSeancePour, dr_ouvEcrire, dr_ouvEcrireTout |
| `atChapBlocsFiche` | ch | 383 o | les blocs « fiche » des diapos d'un chapitre (ou d'une séance) : {idFiche: [clés de séance]} | atChapFiches, atFichesServentAilleurs, atFichesServentAilleursSeance, atSeanceFiches |
| `atChapFiches` | ch,level,chnum,docs,parti | 1409 o | les fiches d'un chapitre : | _corbChapInfo, _corbChapRemettre, atSupprimerChapitreListe |
| `atChapPartir` | level,chnum,ch,partent,gardees,docs,gard | 2222 o | le départ : la copie d'abord (son échec abandonne tout), puis le chapitre, puis ses fiches ; la fiche gardée prend l'identité du chapitre | atSupprimerChapitreListe |
| `atChapitreLiaisons` | ch | 300 o | le compteur qui s'apaise : les items sans liaison d'un chapitre | atRendreChapitres, chsSig |
| `atChapitresAssurer` | — | 334 o | (sans commentaire ni indice) | atChapitresRecharger, atRendreListe |
| `atChapitresDe` | niveau | 354 o | Les chapitres d'un niveau, triés par ordre — [{num,titre,ordre}] | atAdresseAffichage, atCtxAffichage, atHtmlRattachement, atIAValiderAdresse (+1) |
| `atChapitresRecharger` | — | 79 o | (sans commentaire ni indice) | atRendreChapitres |
| `atChargerChapitres` | niveau,cb | 1370 o | (sans commentaire) affiche/emploie : « écrit jamais dans l · instant — l » | addChapter, atChapitresAssurer, atEditerChapitre, atHtmlRattachement (+14) |
| `atChargerListe` | — | 237 o | LA LISTE DES FEUILLES — créer · ouvrir · dupliquer · supprimer | atDupliquerDoc, atRetourListe, atSupprimerDoc, atelierOuvrir |
| `atChargerOutils` | — | 50 o | M-PROMPT-4 : la liste des outils vient du hub, où les apps l'ont publiée. | — |
| `atClasseEnCours` | — | 68 o | E1 (§12.28-3a/3b, dette 13 · 41) — L'ÉCRAN « LA CLASSE EN COURS » (P1, validé par Paul le 26/10 11:29) Paul, 26/10 11:20 : « je ne dois pas pouvoir quitter le pilotage. | aideCle, atClasseMarquer, atClasseTient, atRepetitionSiPilotage (+6) |
| `atClasseFermer` | — | 944 o | (sans commentaire) affiche/emploie : « L’heure est en cours : elle se ferme par « Clore l’heure ». · ;   /* la prochaine ouverture de l » — touche #at-zone, #atelier-ecran | atVuesBarreHtml, dr_annulerHeure, dr_apresCloture, dr_ouvrirLaClasse (+1) |
| `atClasseMarquer` | — | 266 o | (sans commentaire) affiche/emploie : « état de l » | atClasseFermer, dr_ouvrirClasse, dr_tout |
| `atClasseSiteAilleurs` | — | 210 o | (sans commentaire ni indice) | atVuesBarreHtml |
| `atClasseTient` | — | 122 o | (sans commentaire ni indice) | atClasseFermer, atClasseMarquer, atelierFermer, dr_ouvrirLaClasse |
| `atCodeDe` | nom | 219 o | (sans commentaire ni indice) | atLotContextes |
| `atColgBrancher` | — | 1212 o | (sans commentaire) affiche/emploie : « ); document.body.style.cursor= · ; });   document.addEventListener( » — touche #at-arbre-poignee | atVuesPoser |
| `atColgGarder` | — | 119 o | (sans commentaire ni indice) | atColgBrancher |
| `atColgLire` | — | 195 o | (sans commentaire) affiche/emploie : « ); if(v&&typeof v.l=== » | — |
| `atColgPoser` | l | 209 o | (sans commentaire) affiche/emploie : « ); r.classList.toggle( · ,!!AT_COLG.rep); try{ window.dispatchEvent(new Event( » | atColgBrancher |
| `atCompterLignes` | t | 91 o | (sans commentaire) affiche/emploie : « ).filter(function(l){ return l.trim()!== » | — |
| `atConfirmerEnr` | — | 1087 o | (sans commentaire) affiche/emploie : « Archivage puis enregistrement\u2026 · ;     }else{       if(f)f.textContent= » — touche #at-ia-copie, #at-ia-tpl-vue | atEnregistrerAvecDiff |
| `atCorbeilleCle` | motif | 232 o | Suppression : dénombrement affiché → archive corbeille (via _sitePut : | atChapPartir, atIARemplacerConfirme, atSeancePartir, atSupprimerDoc (+4) |
| `atCtxAffichage` | ctxVue,quoi | 457 o | (sans commentaire) affiche/emploie : « ;   if(quoi=== · ){     if(!ctxVue.chapitre)return  » | atelierDocumentHTML |
| `atCtxDeChapitre` | ref | 496 o | [PONT-D] L'ANCRAGE CONTEXTUEL — quand une feuille est rendue DEPUIS un contexte (niveau/chapitre/séance de la navigation), l'en-tête se résout DU CONTEXTE ; | dr_docEtat, dr_docEtatFiche, ed2FeuilleHtml, ed2Imprimer (+1) |
| `atDateFr` | v | 133 o | NB : formatage date robuste | atelierDocumentHTML |
| `atDeposerFeuille` | docId,doc,cb | 1733 o | LE DÉPÔT — l'item par l'écrivain unique ; l'ENVOI n'est plus écrit ici : il est encha\u00een\u00e9 par l'appelant, toujours via atEnvoyerVersion (LOT11-\u2461). | atDeposerToutes, atProposerDepot |
| `atDeposerToutes` | niveau,chnum,snum | 757 o | [Les déposer] du rappel — enchaîne les dépôts, garde nominative de 2b réutilisée. | renderSeance |
| `atDiffHtml` | av,ap | 1364 o | (sans commentaire) affiche/emploie : « <div class= · ;   if(z.length){     h+= » | atArchivesComparer, atEnregistrerAvecDiff |
| `atDiffLignes` | av,ap | 639 o | ④ LE DIFFÉRENTIEL — par lignes, sans dépendance | atDiffHtml |
| `atDocNeuf` | — | 434 o | modèle d'un document neuf | atIAInjecterAvecDestination, atIAInjecterNeuve, atNouvelleFeuille, chFeuillesEtLiaisons (+2) |
| `atDocsAssurer` | cb | 309 o | (sans commentaire ni indice) | renderSeance |
| `atDupliquerChapitre` | level,chnum | 970 o | (sans commentaire) affiche/emploie : « original */   copie.title=(copie.title··( · );return;}     chapitresData[level][nk]=copie;     atInfo( » | atRendreChapitres, ctxEntreesChapitre |
| `atDupliquerDoc` | id | 534 o | (sans commentaire) affiche/emploie : «  (copie) · +nid,copie,function(ok){     if(!ok){atInfo( » | atRendreListe |
| `atEcartDetail` | vivant,envoye | 1306 o | SITE-COURS-2d · le cœur de la mesure d'écart, désormais DÉTAILLÉ : il compte ET nomme les zones touchées, au niveau de la SECTION (libellés que la feuille connaît d'elle-même). | atEnvoiChange, atEnvoiEcart, atOuvrirDoc |
| `atEcrireDocGarde` | suite,libere | 3621 o | (sans commentaire) affiche/emploie : « envoi reste un changement d · ancienne version (mesuré : AT.doc est une          COPIE d » | atEnregistrerMaintenant |
| `atEditerChapitre` | level,chnum | 933 o | L'ÉDITEUR DE CHAPITRE, EN PLACE — chaque champ écrit SON chemin précis, jamais un nœud entier, jamais `published`. Le chapitre du site reste l'unique objet : pas de copie parallèle. | atRendreChapitres, ctxEntreesChapitre, dr_adrRetomber, dr_enchRepetition (+6) |
| `atEditerChapitreRendre` | — | 15622 o | (sans commentaire) affiche/emploie : « <div class= · >Ce chapitre n\u2019est plus l\u00e0.</div> » — touche #at-zone, #ed2-charte | _applyLinkEcrire, _edLierEcrire, atEditerChapitre, atRendreListe (+29) |
| `atEditerChapitreSortie` | — | 193 o | (sans commentaire ni indice) | atEditerChapitreRendre |
| `atEnregistrerAvecDiff` | — | 402 o | ③ + ④ : le différentiel s'affiche, l'archive part AVANT, Paul décide. | atBlocEdition |
| `atEnregistrerMaintenant` | suite | 1884 o | l'aperçu suit en direct | atClasseFermer, atEtat, atIAInjecterAvecDestination, atIAInjecterNeuve (+7) |
| `atEnvoiChange` | doc,prec | 64 o | EX (§12.65 (4), Paul 28/10 15:58 : « ce message doit apparaître dans un seul cas : si je modifie quelque chose dans mes documents ») : LE BANDEAU NE DIT QU'UN VRAI CHANGEMENT. | atEnvoyer, atEnvoyerVersion |
| `atEnvoiDefautLire` | cb | 138 o | Le message par défaut vit en /site/atelier/config/messageEnvoiDefaut ; défaut codé sinon. | atEnvoyer, atEnvoyerParDefaut, edEnvoyerManquantes, edPublierItem (+1) |
| `atEnvoiEcart` | vivant,envoye | 45 o | (sans commentaire ni indice) | atEcrireDocGarde |
| `atEnvoyer` | — | 2903 o | (sans commentaire) affiche/emploie : « );     var prerempli=defaut.split( · ).join(dateFr);     var old=document.getElementById( » — touche #at-envoi-defaut, #at-envoi-msg, #at-envoi-non — hub /site/atelier/config/messageEnvoiDefa | atEcrireDocGarde, atEnvoyerClic |
| `atEnvoyerClic` | — | 913 o | L'ENVOI — modale au message éditable (le défaut se conserve, ne s'écrase que sur demande explicite par la case). La date du jour remplace <date>. | atRendreEditeur |
| `atEnvoyerParDefaut` | docId,doc,cb | 216 o | [LOT11-\u2461] L'ENVOI PAR D\u00c9FAUT \u2014 le d\u00e9p\u00f4t envoie sans c\u00e9r\u00e9monie (message par d\u00e9faut), TOUJOURS par l'\u00e9crivain unique atEnvoyerVersion. | atDeposerToutes, atProposerDepot |
| `atEnvoyerVersion` | docId,doc,msg,premier,cb | 1441 o | (sans commentaire) affiche/emploie : « ,premier:!(prec&&prec.doc)};   if(change){meta.message=msg·· · ,doc.envoi,function(){   /* CN (③) : l » | atEnvoyer, atEnvoyerParDefaut, edEnvoyerManquantes, edPublierItem (+1) |
| `atEsc` | s | 163 o | M-MANIFESTE (02/08) — BUG DE PRODUCTION CORRIGÉ. La classe capturait l'apostrophe DROITE (U+0027) mais la table définissait la TYPOGRAPHIQUE (U+2019) : toute apostrophe droite rendait `undefined`. | _produitSelectHTML, _profSectionArchi, atArchiveRelire, atArchiveRestaurer (+74) |
| `atEtat` | mode | 1758 o | (sans commentaire) affiche/emploie : « );   /* CN : seule la ligne « un choix t · ;}   else if(mode=== » — touche #at-etat | atEcrireDocGarde, atEnregistrerMaintenant, atEnvoyer, atMarquerModifie (+3) |
| `atExporterDoc` | id | 2466 o | [PONT-B] EXPORT DE FEUILLE POUR L'IA DE RECR\u00c9ATION Le JSON AU FORMAT D'INJECTION (round-trip) : | atRendreListe |
| `atFeuilleDeposee` | docId,doc | 531 o | [LOT11-\u2460\u24d0] LA SEULE V\u00c9RIT\u00c9 du \u00ab d\u00e9pos\u00e9e \u00bb : un DOCUMENT de la s\u00e9ance pointe la feuille \u2014 c'est lui qui fait foi. | atEnvoyer, atEnvoyerClic |
| `atFeuilleDepotPoser` | docId,level,chnum,snum,itemId,cb | 2573 o | [LOT8-\u2469] L'\u00c9CRIVAIN UNIQUE du champ depot pos\u00e9 par une LIAISON : | _edLierEcrire, atDeposerFeuille, atEnvoyerClic, edIAdepuisTrou (+1) |
| `atFeuilleProduitPoser` | id,prod | 1278 o | [C5-AR] requalifier une feuille existante : les six feuilles de Paul portent toutes `fiche_seance`. UNE écriture fine, le seul champ produit. | atProduitMenu |
| `atFeuillesAdresseesA` | niveau,chnum,snum | 322 o | Les feuilles adressées à une séance et non déposées (②). | atDeposerToutes, renderSeance |
| `atFicheRetirer` | id,cb | 366 o | retirer une fiche de l'atelier (sa version envoyée d'abord, puis la fiche), cb(ok) | _corbChapRangerExec, atChapPartir, atSeancePartir |
| `atFicheUids` | d | 124 o | AZ (C17, conscience 17) : LES FICHES D'UNE FEUILLE DANS STRUCTURE. Une feuille qui porte des fiches (`doc.fiches`, chaque case `fiche: | atHtmlFiches |
| `atFichesCopie` | ids,docs,cb | 187 o | les fiches et leurs versions envoyées, lues pour la corbeille : cb({id:{doc,envoi}}) | _corbChapRangerExec, atChapPartir, atSeancePartir |
| `atFichesGarderIdentite` | ids,level,chnum,uid,docs,cb | 801 o | la fiche gardée prend l'identité du chapitre parti (la dette du rang) — seulement si elle ne la porte pas | _corbChapRangerExec, atChapPartir |
| `atFichesGarderIdentiteSeance` | ids,level,chnum,ch,snum,uid,docs,cb | 708 o | la fiche gardée prend l'identité de la séance partie — seulement si son adresse vise la séance par le rang seul | atSeancePartir |
| `atFichesListe` | o | 2916 o | LA LISTE COCHÉE (suppression et « Ranger ») : o = {entete, fiches, ailleurs, boutons:function(lirePartent)->[{lib,…}], libBouton:function(n)} CL : | _corbChapRanger, atSupprimerChapitreListe, atSupprimerSeanceListe |
| `atFichesServentAilleurs` | level,chnum | 604 o | où une fiche sert dans les AUTRES chapitres vivants (les quatre niveaux chargés) : {id: ['« titre » (4e)']} | _corbChapLigne, _corbChapRanger, atFichesServentAilleursSeance, atSupprimerChapitreListe |
| `atFichesServentAilleursSeance` | level,chnum,snum,ch,docs | 750 o | où une fiche sert AILLEURS que dans cette séance : les autres séances de ce chapitre (document attendu, bloc fiche, ou rangée là), puis les autres chapitres (atFichesServentAilleurs) : {id: | atSupprimerSeanceListe |
| `atFormeAppliquer` | html,forme,p | 1531 o | (sans commentaire) affiche/emploie : « ;}     else{el=doc.createElement( » | atelierRenduComposante |
| `atFormeBarreHtml` | — | 2034 o | (sans commentaire) affiche/emploie : « ;   try{     var g=new DOMParser().parseFromString( · +String(typeof dr_gabarit!== » | atRendreEditeur |
| `atFormeBrancher` | — | 1136 o | (sans commentaire) affiche/emploie : « ,function(ev){ var b=ev.target.closest( · );return;}     if(b.id=== » — touche #at-forme-barre, #atf-leg-in | atRendreEditeur |
| `atFormeCle` | doc,id,vals | 211 o | E4 (§12.37, A86) — LA MISE EN FORME D'UNE FEUILLE, comme celle d'une diapo La donnée : doc.forme = { gras, soul, surl, coulTxt } — chaque marque { p, txt, n, couleur } comme e.forme dans la trame : | atelierRenduComposante |
| `atFormeDire` | t | 51 o | (sans commentaire ni indice) | atFormeGeste |
| `atFormeGeste` | genre,couleur | 768 o | (sans commentaire ni indice) | atFormeBrancher |
| `atFormeLegende` | t | 303 o | (sans commentaire ni indice) | atFormeBarreHtml |
| `atFormeLegendeHtml` | doc | 579 o | Ctrl+B, Ctrl+U, Ctrl+H : comme dans la diapo | atelierDocumentHTML |
| `atFormeLegendeTexte` | — | 138 o | (sans commentaire ni indice) | atFormeBarreHtml |
| `atFormeSel` | — | 814 o | la sélection : le dernier champ de la feuille où Paul a sélectionné ; la zone et le rang de l'occurrence (comme dr_occurrence) | atFormeGeste |
| `atHhmm` | m | 109 o | (sans commentaire ni indice) | — |
| `atHtmlBlocs` | id,c | 1882 o | (sans commentaire) affiche/emploie : « <div class= · <div class= » | atHtmlCase |
| `atHtmlCase` | id | 924 o | (sans commentaire) affiche/emploie : « <div class= ·  data-case-id= » | — |
| `atHtmlCaseFiche` | b,i | 1010 o | (sans commentaire) affiche/emploie : « <div class= · ><div class= » | atHtmlFiches |
| `atHtmlChamp` | id,ch,vals,fn,idx | 951 o | (sans commentaire) affiche/emploie : «  data-forme-z= ·  data-forme-k= » | atHtmlBlocs, atHtmlCaseFiche, atHtmlChampsUnique |
| `atHtmlChampsUnique` | id,c | 1271 o | champs d'une composante unique (structure non multiple) | atHtmlCase |
| `atHtmlFiches` | — | 1904 o | (sans commentaire) affiche/emploie : « ;   if(!AT.sectionsOuvertes)AT.sectionsOuvertes={}; if(!( · <div class= » | atRendreEditeur |
| `atHtmlRattachement` | — | 3758 o | (sans commentaire) affiche/emploie : « état claire      (« Où va cette feuille ? » tant que rien n · <div class= » | atRendreEditeur |
| `atHtmlSection` | cle,titre,corps,extra | 330 o | Une section d'éditeur en accordéon — l'état tient la session d'édition (AT.sectionsOuvertes), remis à zéro par atOuvrirDoc. | atHtmlFiches, atRendreEditeur |
| `atIdsStructurels` | t | 533 o | Les identifiants structurels : ce qui, disparu, casse l'aval. | atZonesCritiques |
| `atImpBarreMaj` | — | 354 o | (sans commentaire) affiche/emploie : « \ud83d\udda8 Imprimer la s\u00e9lection ( · ;b.disabled=!n;}   var t=document.getElementById( » — touche #at-imp-btn, #at-imp-tout | atImpCocher |
| `atImpCocher` | id,val | 39 o | (sans commentaire ni indice) | atRendreListe |
| `atImpToutCocher` | val | 92 o | (sans commentaire ni indice) | atRendreListe |
| `atImprimer` | — | 868 o | Impression : le LOT ENTIER si la feuille est pour toute la classe ; sinon la feuille courante. Même document que l'aperçu (aucune divergence possible). | atRendreEditeur |
| `atImprimerSelection` | — | 782 o | (sans commentaire) affiche/emploie : « ÉTAT DU HUB, PAS CELUI D · ;       else alert( » — touche #at-imp-note | atRendreListe |
| `atImprimerSelection2` | — | 1828 o | (sans commentaire) affiche/emploie : « Fiches MJPC \u2014  · ));   var corps= » — touche #at-imp-note | atImprimerSelection |
| `atInfo` | msg | 69 o | petites modales de l'atelier (pas de prompt/confirm natifs) | _edLierEcrire, addChapter, atChExporter, atChampChapitre (+108) |
| `atInfoComposante` | id | 67 o | bulles d'info : le texte vient du schéma, jamais d'un attribut onclick | atHtmlCase |
| `atInfoGroupe` | i | 49 o | (sans commentaire ni indice) | atRendreEditeur |
| `atInfoInjection` | voie | 942 o | ⓘ des voies d'injection — la substance que les modales de chInjecter disent déjà, mais AVANT le clic. | chAfficherInventaire |
| `atInfoProduits` | — | 190 o | (sans commentaire ni indice) | atRendreEditeur |
| `atInfoRatt` | — | 235 o | (sans commentaire ni indice) | atHtmlRattachement |
| `atItemPointant` | ref,niveau,chnum,snum | 378 o | L'item de la séance qui pointe cette feuille, s'il existe — {itemId,item}·null | atDeposerFeuille, atEcrireDocGarde, atFeuilleDeposee, atFeuillesAdresseesA |
| `atLignes` | s | 42 o | (sans commentaire ni indice) | atListe, atMultiligne |
| `atListe` | v | 210 o | (sans commentaire ni indice) | atelierDocumentHTML |
| `atLotContextes` | — | 330 o | L'APERÇU NAVIGABLE — clone du patron previewIdx de correction_dictee : élève par élève quand la feuille est nominative ; l'iframe srcdoc porte LE document même qui s'imprimera. | atImprimer, atOuvrirOnglet, atRendreApercu |
| `atMarquerModifie` | — | 397 o | PERSISTANCE — patron setMeta : l'écran suit immédiatement, la base suit avec un débounce ; le brouillon local part À CHAQUE frappe. | atAjouterBloc, atAjouterCaseFiche, atAppliquerProduit, atBougerBloc (+10) |
| `atMessageApercu` | e | 242 o | L'écouteur du message d'aperçu — STRICT : seul le type 'at-va' venant de l'iframe d'aperçu est entendu, tout le reste est ignoré ; | — |
| `atMn` | s | 58 o | (sans commentaire ni indice) | — |
| `atModaleChoix` | msg,boutons | 1318 o | (sans commentaire) affiche/emploie : « ;   var bts=boutons.map(function(b,i){return  ·  at-btn-prim » — touche #at-modale | atEcrireDocGarde, atFichesListe, atIAInfo, atIAInjecterAvecDestination (+37) |
| `atMultiligne` | s | 45 o | (sans commentaire ni indice) | — |
| `atNouvelleFeuille` | — | 128 o | (sans commentaire ni indice) | atRendreListe |
| `atNouvelleFeuilleIA` | — | 782 o | (sans commentaire) affiche/emploie : « atelier, pas du chapitre */   /* [8.59.2] LA PORTE IA N · aucun JSON n » | atRendreListe |
| `atOnglet` | o | 143 o | (sans commentaire ni indice) | atRendreListe |
| `atOrdreSeme` | n,seed | 245 o | Mélange déterministe (appariement statique) — pas de hasard : deux impressions identiques | — |
| `atOuvrirDoc` | id | 2191 o | (sans commentaire) affiche/emploie : « ouverture (mesure d · ,function(v){AT.envoiDoc=v··null;});}   /* [PONT-C] l » | atRendreListe, edCreerFeuilleIci, edEditerFeuille |
| `atOuvrirOnglet` | — | 296 o | (sans commentaire) affiche/emploie : « Ouverture impossible :  » | atRendreEditeur |
| `atP2Complete` | ref | 64 o | (sans commentaire ni indice) | atP2ValiderDeroule, chOuvValiderImage |
| `atP2DerouleNormalise` | se,avant | 2760 o | La trame normalisée d'une séance du JSON, telle qu'elle s'écrit au hub (/seances/<j>/deroule) : {ecrans, activites:[{id,num,titre,diapos:[eid]}], travail:{heure:phrase}, maj}. | atP2NormaliserSeances, chCalculerEcritures |
| `atP2EstBilan` | e | 80 o | le bilan tel que le site le lit (dr-socle.js, ordreHeureCalc0 : le rôle, ou le mot « bilan » dans le titre) | atP2ValiderDeroule |
| `atP2Heure` | e | 50 o | (sans commentaire ni indice) | atP2ValiderDeroule |
| `atP2NormaliserBloc` | b | 1924 o | le test de l'éditeur (dr-atelier.js, « Image… ») | — |
| `atP2NormaliserSeances` | chap | 721 o | (sans commentaire) affiche/emploie : « image du chapitre ; la phrase et l » | chCalculerEcritures, chInjecterConfirme |
| `atP2NotesParagraphes` | html | 1350 o | E1 (§12.33-5) : les notes présentateur d'un chapitre importé — HTML simple (<p>, <ul>, <li>, <b>, <i>) → un paragraphe de note par <p> ou <li> (« • » devant un <li>), au format que lit p8NotesDe : | atP2DerouleNormalise |
| `atP2Uid` | — | 51 o | = DR_MEDIAS (dr-socle.js) : le site garde l'adresse complète | atP2DerouleNormalise, atP2NormaliserBloc |
| `atP2ValiderDeroule` | o,V,taxo | 11187 o | (sans commentaire) affiche/emploie : « le chapitre · : « fil » ne vaut que « langue », ou s’omet. » | — |
| `atProduitMenu` | id,prodCourant | 92 o | (sans commentaire ni indice) | atRendreListe |
| `atProduitRayon` | prod | 73 o | (sans commentaire) affiche/emploie : « ];   return (p&&p.rayon)?p.rayon: » | collectRayons |
| `atPromptAncienSeed` | produit,t | 119 o | (sans commentaire ni indice) | atIAChargerPrompt |
| `atPromptComplet` | — | 124 o | Le texte tel qu'il PARTIRA : repères remplis. C'est ce que le champ montre. | atArchiveRestaurer, atBlocEdition, atConfirmerEnr, atEnregistrerAvecDiff (+2) |
| `atPromptComposantes` | — | 1503 o | La liste des composantes, GÉNÉRÉE. Une composante ajoutée au schéma y paraît sans qu'aucune liste soit retouchée (Q1 : toutes les non réservées). | atPromptTexte |
| `atPromptDirectives` | — | 161 o | MICRO 04/08 — les trois pièces du champ visible. | atIATplTouche |
| `atPromptEmpreinte` | t | 141 o | le seed « chapitre » de la 8.77.1-⑩ | atPromptAncienSeed |
| `atPromptPieceAdresse` | — | 784 o | (sans commentaire) affiche/emploie : « ;   var l=[AT_ADRESSE_DEBUT, · ];   l.push( » | atPromptTexte |
| `atPromptSansAdresse` | t | 212 o | (sans commentaire ni indice) | atConfirmerEnr |
| `atPromptTexte` | — | 1181 o | (sans commentaire) affiche/emploie : « état de l · +CH_ENTREES_OUVERTES));   if(t.indexOf( » | atIACopier, atPromptComplet |
| `atProposerDepot` | suite | 1284 o | La proposition de dépôt (①) — jamais automatique, jamais insistante. | atEcrireDocGarde, atEnvoyerClic |
| `atProposerSommaire` | level,chnum,apres | 1241 o | le sommaire PROPOSÉ — jamais automatique | atEditerChapitreSortie, chInjecterConfirme, ctxEntreesChapitre |
| `atRattPoserChapitre` | r,num | 224 o | Poser ou effacer l'adresse : les libellés viennent du HUB, jamais retapés. | atSetRatt |
| `atRattPoserSeance` | r,num | 196 o | (sans commentaire ni indice) | atSetRatt |
| `atRattRecharger` | niveau | 84 o | (sans commentaire ni indice) | atHtmlRattachement |
| `atRattSeance` | r,level,chnum,ch,snum,se | 347 o | une adresse (rattachement ou dépôt) vise-t-elle CETTE séance ? identité d'abord, rang seulement sans identité (se nul : le rang seul) | atFichesGarderIdentiteSeance, atFichesServentAilleursSeance, atSeanceFiches |
| `atRegenererSommaire` | level,chnum,apres | 628 o | (sans commentaire) affiche/emploie : « Feuille sommaire r\u00e9g\u00e9n\u00e9r\u00e9e. » | atProposerSommaire |
| `atRelireFichesEtChapitres` | cb | 780 o | relire les fiches de l'atelier ET les chapitres des quatre niveaux (lecture seule), puis cb(docs) ; cb(null, message) sinon | _corbChapRanger, _corbCharger, atSupprimerChapitre, deleteSeance |
| `atRendreApercu` | — | 1993 o | (sans commentaire) affiche/emploie : « ,function _rsc(){     fr.removeEventListener( · <button class= » — touche #at-ap-nav, #at-apercu | atApPrec, atApSuiv, atRendreEditeur |
| `atRendreChapitres` | — | 2590 o | [LOT11-\u2462] LA ZONE \u00ab \u00c0 CLASSER \u00bb A V\u00c9CU (LOT\u2467\u2192\u2468\u21928.55.1) : | atRendreListe |
| `atRendreEditeur` | — | 3593 o | (sans commentaire) affiche/emploie : « iframe d · <div class= » — touche #at-apercu, #at-zone | atAjouterBloc, atAjouterCaseFiche, atAllerComposante, atAppliquerProduit (+18) |
| `atRendreListe` | — | 6018 o | (sans commentaire) affiche/emploie : « \u00e9diteur de chapitre reste ma\u00eetre jusqu · arriv\u00e9e. */   [ » — touche #at-zone | addChapter, atChapPartir, atChapitresAssurer, atChapitresRecharger (+15) |
| `atRepetitionSiPilotage` | v | 199 o | E1 (§12.28-3a) : L'ATELIER NE LANCE PLUS. Son onglet « Pilotage » joue la répétition (la trame, rien d'écrit) ; une heure avec une classe se lance depuis l'emploi du temps, dans « la classe en cours ». | atVuesAller |
| `atRetirerBloc` | i | 131 o | (sans commentaire ni indice) | atHtmlBlocs, atHtmlCaseFiche |
| `atRetourListe` | — | 83 o | (sans commentaire ni indice) | atRendreEditeur |
| `atRoster` | slug | 154 o | fin [C5-3a-c] | atHtmlRattachement, atLotContextes |
| `atSeanceFiches` | ch,level,chnum,snum,se,docs | 706 o | les fiches d'UNE séance : liées par un de ses documents attendus, par un bloc fiche de ses diapos, ou rangées dans cette séance. | atSupprimerSeanceListe |
| `atSeancePartir` | level,chnum,snum,ch,se,partent,gardees,d | 2422 o | le départ : la copie d'abord (son échec abandonne tout), puis la séance (et le resserrement des rangs), puis ses fiches ; la fiche gardée prend l'identité de la séance | atSupprimerSeanceListe |
| `atSeancePour` | j,cb | 544 o | (sans commentaire) affiche/emploie : « ); var cls=(typeof _lvlClasses=== » | atSeancePourHtml |
| `atSeancePourHtml` | j,se,level | 1145 o | E1 (§12.35-2, 13 · 67) : « Pour : toutes les classes » ou les classes cochées (celles du niveau) — l'emploi du temps ne joue la séance qu'à ces classes ; une seule écriture, `classes` (null = toutes) | atEditerChapitreRendre |
| `atSeances` | ch | 349 o | (sans commentaire) affiche/emploie : « atelier et      l » | _corbChapInfo, atChapBlocsFiche, atChapFiches, atChapPartir (+38) |
| `atSeancesDe` | niveau,chnum | 449 o | Les séances d'un chapitre, triées par ordre — [{num,titre,ordre}] | atAdresseAffichage, atCtxAffichage, atHtmlRattachement, atIAValiderAdresse (+1) |
| `atSeancesRangSuivant` | ch | 257 o | (sans commentaire ni indice) | _corbSeanceRemettre, chCalculerEcritures, chInjecterConfirme |
| `atSectionToggle` | cle | 128 o | (sans commentaire ni indice) | atHtmlSection |
| `atSetBlocReforme` | i,k,v | 144 o | (sans commentaire ni indice) | atHtmlBlocs |
| `atSetBlocValeur` | i,k,v | 145 o | (sans commentaire ni indice) | — |
| `atSetRatt` | k,v | 809 o | (sans commentaire) affiche/emploie : « ){     r.classe= · ;     /* SITE-COURS-2b : l » | atHtmlRattachement |
| `atSetTitre` | v | 75 o | (sans commentaire ni indice) | atRendreEditeur |
| `atSetValeur` | id,k,v | 258 o | (sans commentaire ni indice) | atHtmlChampsUnique |
| `atSignalerModif` | — | 156 o | Le bouton reste gris tant que rien n'a changé : un bouton actif sans rien à enregistrer apprend à cliquer sans regarder. | atBlocEdition, atConfirmerEnr |
| `atSiteDelete` | chemin,cb | 27 o | M-ÉCHECS-1 : le socle vérifie désormais — délégation pure, cb(ok, issue) | atFicheRetirer, atSupprimerDoc |
| `atSiteGetDocs` | cb | 348 o | Le magasin du mode test est PLAT par chemin exact : écrire des documents aux chemins enfants puis lire le parent donnerait null. | _corbChapRemettre, _corbSeanceRemettre, atChargerListe, atDocsAssurer (+8) |
| `atSitePut` | chemin,valeur,cb | 31 o | Durcissement local (complément ② du feu vert) : _sitePut/_siteDelete du socle répondent true dès que fetch se résout — un refus HTTP (500, règles de sécurité) y passe pour un succès. | atArchiverPuisEcrire, atDupliquerDoc, atEcrireDocGarde, atEnvoyer (+6) |
| `atStatutFeuille` | d,ref | 2123 o | Le STATUT d'une feuille (③) — croisé avec la vérité terrain (chapitresData). | atRendreListe, chsSig |
| `atSupprimerChapitre` | level,chnum,origine | 1711 o | SUPPRESSION D'UN CHAPITRE — patron feuille : corbeille D'ABORD (l'échec abandonne tout), ou sans copie ; garde « prévenu, pas bloqué » si publié. CK-B : | atRendreChapitres, ctxEntreesChapitre, deleteChapter |
| `atSupprimerChapitreListe` | level,chnum,ch,docs,origine | 1517 o | (sans commentaire) affiche/emploie : « <b>Tu mets à la corbeille le chapitre «  ·  séance » | atSupprimerChapitre |
| `atSupprimerDoc` | id | 2616 o | (sans commentaire) affiche/emploie : « +id,function(){           atSiteDelete(AT_NOEUD+ · +id,function(ok2){             if(!ok2){atInfo( » — hub site/atelier/documents/ | atRendreListe |
| `atSupprimerSeanceListe` | level,chnum,snum,ch,se,docs,origine | 1246 o | (sans commentaire) affiche/emploie : « <b>Tu mets à la corbeille la séance «  ·  document » | deleteSeance |
| `atTaxoLibelle` | code | 1036 o | [11e adaptation · 支] le libellé d'une notion depuis la même source que la datalist | — |
| `atTbNiveau` | — | 41 o | le niveau des tableaux ②③ — celui de la page, changeable en tête d'onglet | atChapitresAssurer, atChapitresRecharger, atOnglet, atRendreChapitres (+2) |
| `atTbNiveauChange` | v | 32 o | (sans commentaire ni indice) | atTbSelecteur |
| `atTbSelecteur` | — | 258 o | (sans commentaire) affiche/emploie : « <select class= ·  onchange= » | atRendreChapitres |
| `atTexteOuReforme` | vals,refs,cle,reformOn | 108 o | Le texte d'une composante 'reforme' : principal ou reformulation selon la bascule H | — |
| `atToggleCase` | id,val | 843 o | (sans commentaire) affiche/emploie : « ABORD */   if(val&&gris){     var msg=(gris=== » | atHtmlCase |
| `atTrouverChapitre` | chs,t | 462 o | (sans commentaire ni indice) | atIAValiderAdresse |
| `atTrouverSeance` | ss,t | 422 o | (sans commentaire ni indice) | atIAValiderAdresse |
| `atValeurTypee` | composanteId,k,v | 233 o | Q6 (décision de la conscience) : un champ de type liste stocke un TABLEAU de valeurs, jamais un texte à lignes — la Concordance n'aura rien à reparser. | atIAAppliquer, atSetBlocValeur, atSetValeur, ed2SetBlocFeuille (+1) |
| `atVoirFiche` | id,seT | 1108 o | « 🔎 voir la fiche » : la vraie fiche (le rendu de l'impression), par-dessus la liste ; la liste n'est pas touchée | atFichesListe |
| `atVoirPanneau` | level,chnum | 1713 o | passerelle atelier → arborescence : fermer l'atelier (enregistré), ouvrir la page du niveau si on n'y est pas, déplier le chapitre, en haut de l'écran. | atRendreChapitres, chInjecterConfirme, ctxEntreesChapitre |
| `atZoneLignes` | cls,n | 106 o | Zones de travail | — |
| `atZonesCritiques` | av,ap | 1112 o | ④ LES ZONES CRITIQUES — on NOMME ce qui manque. Jamais un refus. | atDiffHtml |
| `atelierCharteCSS` | — | 7992 o | LA CHARTE SOBRE — EN DUR (décision : la charte est une décision de conception). Noir sur blanc, serif pour le texte long, hiérarchie explicite. Patrons : | atImprimerSelection2, atelierPageHTML, ed2CharteScopee, ed2ImprimerChapitre |
| `atelierDocumentHTML` | doc,ctxEleve,options | 6962 o | (sans commentaire) affiche/emploie : « ,     eleveCode:(ctxEleve&&ctxEleve.code)·· · ,     anneeScolaire:(typeof _anneeScolaire=== » | atImprimerSelection2, atelierPageHTML, ed2FeuilleHtml, ed2ImprimerChapitre |
| `atelierFermer` | sansPanneau,puis | 763 o | (sans commentaire) affiche/emploie : « on vient */     if(typeof puis=== » — touche #atelier-ecran | atRendreListe, atVoirPanneau, atVuesBarreHtml |
| `atelierIntitule` | doc,id | 186 o | LA FEUILLE ENTIÈRE — atelierDocumentHTML(doc, ctxEleve) → HTML autonome. Fonction PURE : aucune écriture, aucune lecture réseau (§XIII.1ter). | atelierRenduComposante |
| `atelierOuvrir` | — | 724 o | ouverture / fermeture de l'écran | dr_adrRetomber, dr_ouvrirLaClasse, dr_relireTrace, dr_sesReprendreRepetition (+3) |
| `atelierPageHTML` | doc,listeCtx,options | 1975 o | Le DOCUMENT COMPLET autonome (page HTML avec sa charte sobre et son @media print) — c'est LUI que l'aperçu affiche (srcdoc) et que l'impression imprime. | atImprimer, atOuvrirOnglet, atRendreApercu, atVoirFiche (+4) |
| `atelierRenduComposante` | doc,id,vals,refs,ctx | 336 o | (sans commentaire) affiche/emploie : « ;   var f=ATELIER_FORMES[c.forme];if(!f)return  » | atelierDocumentHTML |


## ATELIER — prompts et écrans IA

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `atIAApercu` | — | 2654 o | L'APERÇU, puis LE CHOIX (deux boutons de même poids, aucun pré-choisi) | atIAVerifier |
| `atIAAppliquer` | doc,o | 3338 o | la recopie contrôlée — le JSON épouse atDocNeuf, aucun traducteur | atIAInjecterAvecDestination, atIAInjecterNeuve, atIARemplacerConfirme |
| `atIAChargerPrompt` | suite | 326 o | (sans commentaire) affiche/emploie : « +AT_IA.produit,function(v){     AT_IA.tpl=(typeof v=== » | atIAOuvrir, atNouvelleFeuilleIA, chOuvrir, edIAdepuisTrou |
| `atIACopier` | — | 1183 o | (sans commentaire) affiche/emploie : « IL VOIT.      Copier autre chose que ce qui est à l · Prompt copi\u00e9. » — touche #at-ia-copie, #at-ia-tpl-vue | atBlocEdition |
| `atIAEnregistrerTpl` | — | 571 o | APRÈS l'écriture du HTML, jamais avant | atIAEnregistrerTplVue, atIAModifier |
| `atIAEnregistrerTplVue` | — | 741 o | (sans commentaire) affiche/emploie : « ;       var b=document.getElementById( · );if(b)b.disabled=true;     }else if(d)d.textContent= » — touche #at-ia-copie, #at-ia-enr, #at-ia-tpl-vue | — |
| `atIAInfo` | — | 454 o | (sans commentaire ni indice) | atIARendre |
| `atIAInjecterAvecDestination` | o | 2588 o | (sans commentaire) affiche/emploie : « <option value= · >S\u00e9ance  » | atIAInjecterNeuve |
| `atIAInjecterNeuve` | — | 1024 o | (sans commentaire) affiche/emploie : « Feuille cr\u00e9\u00e9e — te revoil\u00e0 dans ton chapitre. » | atIAApercu |
| `atIAModifier` | — | 1623 o | (sans commentaire) affiche/emploie : « ;   z.innerHTML= · at-ia-zone at-ia-zone-haute » — touche #at-zone | atBlocEdition, atIACopier |
| `atIAOuvrir` | — | 174 o | L'écran | atRendreEditeur |
| `atIARemplacer` | — | 597 o | (sans commentaire) affiche/emploie : « Remplacer \u00ab  · Sans titre » | atIAApercu |
| `atIARemplacerConfirme` | — | 1413 o | (sans commentaire) affiche/emploie : « +AT.docId;   var payload={_meta:{motif: · ARCHIVE PART AVANT. Si elle échoue : ABANDON, rien n » — touche #at-ia-msg | atIARemplacer |
| `atIARendre` | — | 1793 o | (sans commentaire) affiche/emploie : « <div class= · Retour au chapitre » — touche #at-zone | atIAModifier, atIAOuvrir, atNouvelleFeuilleIA, edIAdepuisTrou |
| `atIARestaurerTpl` | — | 104 o | (sans commentaire) touche #at-ia-tpl | atIAModifier |
| `atIATplTouche` | — | 319 o | (sans commentaire) affiche/emploie : « enregistrement ne s » — touche #at-ia-enr, #at-ia-tpl-vue | — |
| `atIAValider` | o | 4143 o | LA VÉRIFICATION — refus NOMMÉS, et ils s'ACCUMULENT (jamais le premier seul) | atIAVerifier |
| `atIAValiderAdresse` | o,niveau | 1969 o | L'ADRESSE VENUE D'UNE IA SE VALIDE — refus NOMMÉS, libellés du hub Comparaisons STRICTES en codepoints (une apostrophe courbe n'est pas une droite, « XIXème » n'est pas « XIXe ») : | atIAVerifier |
| `atIAVerifier` | — | 1896 o | (sans commentaire) affiche/emploie : « ;   var msg=document.getElementById( · );   if(ap)ap.innerHTML= » — touche #at-ia-apercu, #at-ia-coller, #at-ia-msg | atIARendre |


## CHAPITRE — injection JSON, inventaire, les quatre voies

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `chAfficherInventaire` | — | 7580 o | (sans commentaire) affiche/emploie : « intitulant \u00ab \u2026 (proposition) \u00bb, l · est PAS retir\u00e9 (c » — touche #ch-inv | chApresEcriture, chVerifier |
| `chAlerteGraphies` | — | 919 o | Signalement discret des deux graphies de classes (dette, SANS bouton de correction) | chRendre |
| `chApresEcriture` | puis | 1167 o | [LOT B \u2463d] APR\u00c8S L'\u00c9CRITURE : la liste dit vrai, sans rechargement de page. Le LOT A avait trait\u00e9 `addChapter` (le bouton du panneau prof) ; | chInjecterConfirme |
| `chCalculerEcritures` | voie,chaps | 5248 o | LA GARDE D'ATTERRISSAGE — le calcul des écritures, extrait de chInjecterConfirme, MONTRÉ avant le clic. L'appariement par titre (celui qui a mélangé le chapitre 1 le 05/08) devient VISIBLE. | chInjecter, chInjecterConfirme |
| `chChargerEtatAnnee` | cb | 162 o | SITE-COURS-2e : l'état de l'année, lu pour le niveau visé. | chOuvrir, chRendre |
| `chChargerTaxo` | cb | 112 o | (sans commentaire ni indice) | atRegenererSommaire, chOuvrir, dr_lancerNeuf, dr_sauveMaintenant (+3) |
| `chCompetencesC4` | taxo | 224 o | Les compétences du cycle 4, LUES dans la taxonomie (jamais recopiées). | chEtatAnnee, chSommaire, chValiderDeclaration, chVocabulaireCompetences |
| `chCompteRenduGarder` | t,ok,puis | 631 o | E4 (§12.42) : le compte rendu de l'import survit au redessin — dans « Nouveau chapitre » s'il est encore à l'écran, sinon dans une fenêtre | chInjecterConfirme |
| `chDiaposTropPleines` | o | 650 o | (sans commentaire) affiche/emploie : « Attention : la diapo \u00ab  ·  \u00bb (s\u00e9ance \u00ab  » | chVerifier |
| `chEntreesDuNiveau` | niv | 39 o | (sans commentaire ni indice) | atPromptTexte, chEtatAnnee, chSommaire, chValiderDeclaration (+2) |
| `chEtatAnnee` | chaps,niv,taxo | 1533 o | L'ÉTAT DE L'ANNÉE — GÉNÉRÉ depuis la liste des chapitres du niveau. chInventaire regarde UN chapitre ; ici on lit la LISTE, parce que l'alternance ne se décide qu'en voyant l'année. | chChargerEtatAnnee |
| `chFeuilleId` | niveau,chUid,item | 137 o | AZ : le titre d'une fiche, comparé | chFeuillesEtLiaisons, formulaireObjet |
| `chFeuillesEtLiaisons` | o,niveau,chKey,fin | 11423 o | (sans commentaire) affiche/emploie : « <div class= · ><b>Feuilles et liaisons</b><br> » | chInjecterConfirme |
| `chHtmlEnTexte` | h | 293 o | (sans commentaire) affiche/emploie : « );   try{var t=document.createElement( · );t.innerHTML=s;s=t.value;}catch(e){}   return s.split( » | chFeuillesEtLiaisons |
| `chIdsTaxo` | taxo | 436 o | Les identifiants valides, à plat — pour refuser une notion inventée EN LA NOMMANT. | atP2ValiderDeroule, atTaxoLibelle, chInventaire, chValiderChapitre (+1) |
| `chInfo` | — | 774 o | (sans commentaire ni indice) | chRendre |
| `chInjecter` | voie | 3106 o | LES TROIS VOIES. Écriture PAR INDEX, jamais la liste entière, jamais push. | chAfficherInventaire |
| `chInjecterConfirme` | voie | 8002 o | (sans commentaire) affiche/emploie : « \u00c9criture en cours\u2026 · Chapitre cr\u00e9\u00e9 » — touche #ch-msg, #ch-som-oui | chInjecter |
| `chInventaire` | existant,propose,taxo | 2429 o | L'INVENTAIRE FACE À FACE — l'existant PRÉCIS, pas un compte. | chAfficherInventaire |
| `chNettoyerPublished` | o,garderRacine | 357 o | `published` n'est JAMAIS écrit par l'injection — nettoyage récursif. | atDupliquerChapitre, chCalculerEcritures, chInjecterConfirme |
| `chNormTitre` | x | 137 o | (sans commentaire ni indice) | chFeuillesEtLiaisons |
| `chOuvImageNormale` | img | 177 o | (sans commentaire ni indice) | chCalculerEcritures, chOuvNormaliser |
| `chOuvNormaliser` | x | 247 o | (sans commentaire ni indice) | atP2NormaliserSeances, chCalculerEcritures |
| `chOuvValiderImage` | V,img,ref | 519 o | C16 : une image de chapitre ou de séance, dans un JSON : une adresse relative dans mjpc-medias (jamais complète), comme une image de diapo ; au site : | chValiderChapitre |
| `chOuvrir` | — | 341 o | L'ÉCRAN — accès depuis la zone « Écrire avec une IA » | atRendreListe |
| `chRendre` | — | 1519 o | (sans commentaire) affiche/emploie : « ].map(function(n){     return  · );   z.innerHTML= » — touche #at-zone | chOuvrir |
| `chSommaire` | chapitre,niv,taxo,ecrit | 1838 o | LE SOMMAIRE — CALCULÉ. Séance de rang 0, avec ses items, publiable à part. Il doit SE SUFFIRE À LUI-MÊME : | atRegenererSommaire, chAfficherInventaire, chInjecterConfirme |
| `chSommaireObjet` | som | 126 o | (sans commentaire) affiche/emploie : « Sommaire du chapitre » | atRegenererSommaire, chInjecterConfirme |
| `chSommaireSeance` | som | 1285 o | La séance de rang 0 : une séance ORDINAIRE (elle porte des items comme les autres), publiable séparément. `published` n'est JAMAIS écrit ici. | chAfficherInventaire, chSommaireObjet |
| `chSommaireSuffisant` | som | 314 o | Le sommaire se suffit-il à lui-même pour l'IA du chapitre suivant ? Critère : pouvoir dire ce que le chapitre a travaillé SANS relire les séances. | chAfficherInventaire |
| `chTitreDouble` | t,chaps | 357 o | E1 (§12.34-4, 13 · 70) : le titre d'un double — le titre suffixé « (proposition) », ou « (proposition n) » s'il existe déjà (le patron de _chSouche) | chInjecterConfirme |
| `chValiderChapitre` | o,taxo | 3496 o | LA VALIDATION — motifs ACCUMULÉS, élément CITÉ, message qui dit quoi corriger. | chVerifier |
| `chValiderDeclaration` | o,taxo | 1283 o | LA VALIDATION de la déclaration : motifs ACCUMULÉS, élément CITÉ | chVerifier |
| `chVerifier` | — | 1942 o | (sans commentaire) affiche/emploie : « ;   var msg=document.getElementById( · );   CH.json=null;if(inv)inv.innerHTML= » — touche #ch-coller, #ch-inv, #ch-msg | chRendre |
| `chVocabulaireCompetences` | taxo | 171 o | (sans commentaire ni indice) | atPromptTexte |
| `chVocabulaireEntrees` | niv | 263 o | (sans commentaire ni indice) | atPromptTexte |
| `chVocabulaireTaxo` | taxo | 977 o | Le vocabulaire de la taxonomie, GÉNÉRÉ (mjpcPromptVocabulaire du canon §12). Chaque notion porte ses niveaux entre crochets : l'IA peut signaler elle-même un débordement d'attendus. | atPromptTexte |
| `chVocabulaireTypes` | — | 126 o | (sans commentaire ni indice) | atPromptTexte |
| `chapitreHtml` | — | 8989 o | (sans commentaire) affiche/emploie : « heure jouée (rechargée, l · <h3>1 · Le tracé des travaux à faire</h3> » | relecture |
| `chargerAnnonces` | cb | 90 o | (sans commentaire) hub /site/annonces | _editerAnnonce, ecrireAnnonce, renderConsoleM8, supprimerAnnonce |
| `chargerBrevetDates` | cb | 458 o | (sans commentaire) hub /site/config/brevetDates | ecrireBrevetDate, m8BasculerModeTest, m8EssaiGarde, reinitialiserBrevetDates (+1) |
| `choixNotion` | cb, deja | 6111 o | C16 mandat AH (dette 12 de NOTE-Z, 794) : | brancherDeclare |
| `choixObjet` | type | 1706 o | (sans commentaire) affiche/emploie : « ) return; const ouvSeule = typeof dr_ouvBloc ===  ·  && !!dr_ouvBloc(e); if (ouvSeule && !(type ===  » | dr_tout, menuAtelierMur, ouvrirARegler |
| `chsAbonner` | on | 263 o | (sans commentaire) hub /site/structure_maj | chsTic |
| `chsActif` | — | 237 o | ② l'abonnement | chsTic, cnFeuilleVenue, cnTic |
| `chsCalme` | — | 971 o | (sans commentaire) affiche/emploie : « ).toUpperCase();     if(t=== · )return false;     if(t=== » — touche #at-modale, #at-voir-fiche, #console-modal — ECRIT au hub | chsRelire, chsTic, cnRelire, cnTic |
| `chsCanon` | v | 247 o | (sans commentaire) affiche/emploie : « ; if(v&&typeof v=== · )return  » | chsFondre, chsSig, chsSigNiveau, chsTemoinRecu (+2) |
| `chsChemin` | url | 279 o | ① la porte des écritures | chsEnvelopper, cqEnvoyer, cqFluxSuivre |
| `chsCles` | v | 189 o | (sans commentaire ni indice) | chsRelireArbre |
| `chsClone` | x | 65 o | (sans commentaire ni indice) | atEcrireDocGarde, atEnregistrerMaintenant, chsFondre, chsSuperposer (+9) |
| `chsDrOublier` | n,ch,s | 216 o | une autre séance posée à la clé d'une séance que le déroulé connaissait : il oublie ce qu'il en savait (sa base et le hub lu) | chsFondreNiveau |
| `chsEcranVu` | — | 1158 o | l'écran visible qui dépend des chapitres, et ses niveaux | chsPoser, chsTic |
| `chsEnHeure` | — | 257 o | une heure de classe ou une répétition joue sur cette page : la structure ne se pose pas sous elle (le déroulé joue ce qu'il a) ; elle se pose à la fin | chsCalme, chsTic, cnTic, cqLimite |
| `chsEnvelopper` | — | 2134 o | (sans commentaire) affiche/emploie : « ; }catch(x){} }   /* CN : d · elle a posé d » — ECRIT au hub | — |
| `chsFondre` | L,R,garder | 282 o | la fonte EN PLACE (les objets gardent leur identité) ; garder : les clés locales jamais touchées | chsFondreNiveau, cnEdtFondre |
| `chsFondreNiveau` | n,R,ent | 744 o | (sans commentaire ni indice) | chsPoser |
| `chsLire` | chemin,q | 151 o | la relecture de la structure d'un niveau | chsRelireArbre, cnRelire |
| `chsNiveauxTouches` | c,m,corps | 716 o | les niveaux dont une écriture touche la structure ; PATCH : chaque clé du corps, comme une écriture à son chemin | chsEnvelopper |
| `chsObj` | x | 55 o | (sans commentaire ni indice) | chsCles, chsFondre, chsFondreNiveau, chsNiveauxTouches (+17) |
| `chsPeutEtreStructure` | c | 179 o | la structure ? (le chemin seul — le corps n'est lu que si c'est elle, ou un ancêtre, ou un PATCH) | chsEnvelopper |
| `chsPoser` | n | 1482 o | (sans commentaire) affiche/emploie : « écran tant qu · enregistre) ;      la pose attend qu » | chsRelire, chsTic |
| `chsRedessiner` | E | 1301 o | ④ le redessin de l'écran visible | chsPoser, chsTic |
| `chsRelire` | n | 502 o | (sans commentaire) affiche/emploie : « relire  · relecture manquée  » | chsTic |
| `chsRelireArbre` | n,loc | 1785 o | CN : la relecture de CM, séparée de sa pose — `loc` dit ce que la page a déjà (les chapitres et séances connus, leur identité) ; l'emploi du temps s'en sert aussi | chsRelire, cnEdtRelire |
| `chsSansTrame` | ch | 368 o | ce que l'écran montre de chapitresData (sa signature) — rien n'est redessiné si elle n'a pas changé | chsSig, chsSigNiveau |
| `chsSig` | E | 877 o | (sans commentaire) affiche/emploie : « )return chsSigNiveau(E.niv[0]);     if(E.quoi=== » | chsPoser |
| `chsSigNiveau` | n | 120 o | (sans commentaire ni indice) | chsPoser, chsSig |
| `chsSuperposer` | arbre,n,e | 657 o | poser une écriture de cette page (pas encore acceptée quand la relecture est partie) sur l'arbre relu | chsPoser |
| `chsTemoinLever` | niv,extra | 1112 o | lever le témoin d'un niveau : APRÈS l'écriture acceptée ; une levée en vol à la fois, la suivante repart après elle (la dernière écriture est toujours suivie d'une levée) | cnEcritureAcceptee |
| `chsTemoinRecu` | v | 771 o | (sans commentaire) affiche/emploie : « témoin  » | — |
| `chsTic` | — | 968 o | le tic : l'écran ouvert, les relectures, la pose au calme | — |
| `chsTracer` | quoi | 81 o | (sans commentaire ni indice) | chsAbonner, chsPoser, chsRedessiner, chsRelire (+2) |


## DIVERS — socle du site

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `AC` | fam,nature,zone,lib,extra | 210 o | Constructeur compact d'une composante. fam: A..K · nature: 'donnee'·'structure'·'rendu' · zone: place dans la feuille extra: | — |
| `CH` | k,l,kind | 37 o | Raccourcis de champs | — |
| `activitesDeLHeure` | — | 444 o | (sans commentaire ni indice) | dr_avanceActivites, ouOnEnEst |
| `addChapter` | level | 1569 o | (sans commentaire) affiche/emploie : « Nouveau chapitre · Titre du nouveau chapitre : » — ECRIT au hub | renderChapitres |
| `addItem` | level,chnum,snum | 199 o | (sans commentaire) affiche/emploie : « Nouvel item · Titre du nouvel item : » | renderSeance |
| `addSeance` | level,chnum,apres | 954 o | (sans commentaire) affiche/emploie : « Nouvelle s\u00e9ance · Titre de la nouvelle s\u00e9ance : » — ECRIT au hub | ctxEntreesChapitre, edAjouterSeance, renderChapterCard |
| `adverbeEtape` | k, graine, n | 228 o | (sans commentaire) affiche/emploie : « abord  · et enfin  » | — |
| `aideBasculer` | — | 51 o | contrôle n°63 (a) : le volet prend sa colonne — la page et les écrans pleins se rétrécissent ; le déroulé se redimensionne | aidePoser |
| `aideCle` | — | 1632 o | (sans commentaire) affiche/emploie : « ){     if(document.getElementById( · ))return  » — touche #atelier-ecran, #edt-ecran, #edt-modale | aideRendre, aideSuivre |
| `aideFermer` | — | 161 o | (sans commentaire) touche #aide-volet | aideBasculer, aideRendre, aideSuivre |
| `aideOuvrir` | — | 185 o | (sans commentaire) touche #aide-volet | aideBasculer |
| `aidePoser` | — | 496 o | (sans commentaire) affiche/emploie : « ; b.hidden=true;   b.title= · ; v.className= » — touche #aide-q | aideOuvrir, aideSuivre |
| `aideProf` | — | 359 o | (sans commentaire ni indice) | aideCle |
| `aideRelayer` | — | 63 o | (sans commentaire ni indice) | aideFermer, aideOuvrir |
| `aideRendre` | — | 756 o | (sans commentaire) affiche/emploie : « );   v.innerHTML= · </span><button type= » — touche #aide-volet | aideOuvrir, aideSuivre |
| `aideSuivre` | — | 349 o | (sans commentaire) affiche/emploie : « écran */   aidePoser(); var b=document.getElementById( » — touche #aide-q | — |
| `ajouterBloc` | b, focusT | 788 o | (sans commentaire) affiche/emploie : « ; if (g) { const er = $( · ); if (er) er.textContent =  » | formulaireObjet, p8PoserSchema |
| `alerteFermer` | — | 161 o | (sans commentaire) affiche/emploie : « ; dr_alerteScene(false); if (l) l.style.display =  » | dr_tout, lancerHeure, palier0, preparerCahier (+1) |
| `alerteOuvrir` | — | 3 o | §12.29 (1) S1 : `alerteOuvrir` / `alerteReplier` (la barre du bas, « Préparer », « Aller au cahier », « Plus tard ») tombent ; `alerteFermer` reste (le socle l'appelle). | — |
| `alerteVideo` | — | 2362 o | (sans commentaire) affiche/emploie : « ; a.innerHTML =  · ;   const estV = x => x && x.blocs[0] && x.blocs[0].t ===  » — touche #a-reverif | dr_tout |
| `alertesChapitre` | — | 253 o | E1 (L187, E4 ; cadrage 4 · 6.1 « la liste complète de ce qui peut casser, chapitre par chapitre ») : | arSuivre, droiteAtelier0, ouvrirARegler |
| `alertesForme` | autre | 10641 o | (sans commentaire) affiche/emploie : « , copier: `Dans le chapitre « ${seance().titre} », ${ou} : l · est pas dans le contrat de l » | alertesChapitre, droiteAtelier0 |
| `aller` | i, parLeFil | 718 o | E1 (relecture continue E4, ligne 156) : le rang dans l'heure, comme « Diapo 7 sur 8 » | allerAuCahier, dr_aller, dr_cahierYAller, dr_decompteLancer (+4) |
| `allerAuCahier` | onglet | 455 o | CG (395b) : `sequenceHtml` (l'ancienne fin d'heure en 7 étapes, dont l'étape 1 était l'ancienne liste d'échéance) n'était plus appelée depuis C17 BH (`dr_cahierPanneau`) : retirée. | ouvrirFin |
| `allerSuivante` | — | 569 o | (sans commentaire ni indice) | alerteVideo, devoiler, menuDiapo |
| `allumer` | k | 368 o | (sans commentaire ni indice) | brancherMenus |
| `annulerDerniere` | — | 694 o | (sans commentaire) affiche/emploie : «  && S.notesFil.length) { S.notesFil.pop(); journal( · ); peindreNotes(); } else if (d.type ===  » | dr_bFait |
| `apercuAnnoncesPourApp` | o, appId | 276 o | Aperçu : reproduit EXACTEMENT le filtre et le tri du lecteur de M6, pour montrer ce que lira une app donnée. | _blocAnnonces |
| `apercuFermer` | — | 60 o | (sans commentaire ni indice) | — |
| `apercuOuvrir` | diapos, k | 1099 o | (sans commentaire) affiche/emploie : « )} — ${e.act} (${k + 1}/${diapos.length}${numDe(e) ?  ·  + numDe(e) :  » | — |
| `appliquerPages` | mur, et | 1641 o | (sans commentaire) affiche/emploie : « ); if (!corps ·· !et.pages) { if (page) page.textContent =  · :scope > td > .p8-tr-out, :scope > th > .p8-tr-out » | dr_paginerReference, dr_tabAncrer, dr_tabPages, paginer (+1) |
| `applyLevelTheme` | code | 838 o | (sans commentaire) affiche/emploie : « ;var bgLv=document.getElementById( · );var sunLv=document.getElementById( » — touche #bg-accueil, #bg-level, #horizon-accueil | openLevel |
| `applyLinkChanges` | newSource,newRef,newKind | 1268 o | (sans commentaire) affiche/emploie : « UNE RESSOURCE, ET IL LE DIT : si l · Remplacer la ressource » | linkModalApplyApp, linkModalApplyAtelier, linkModalApplyUrl, linkModalUnlink |
| `applyPublished` | level | 2504 o | (sans commentaire) affiche/emploie : « ;   });   var zA=document.querySelector( · );   var cA=document.getElementById( » — touche #admin-tabs-publish, #count-analyse-logique, #tab-btn- | basculerVue, loadPublished, togglePublishExtra, togglePublishTab |
| `apresTrame` | quoi | 191 o | EX (§12.62 (3)) : les diapos d'ouverture, posées par le site, ne se dupliquent pas et ne glissent pas (elles se retirent) | couperDiapoIci, deplacerDiapo, dr_blocColler, dr_colColler (+13) |
| `arApercu` | z | 1282 o | (sans commentaire) affiche/emploie : « Rien à remplir : colle d’abord la réponse de l’instance. · ;   const hp = `<button class= » | arDessiner, ouvrirARegler |
| `arApercuHtml` | lu | 2502 o | (sans commentaire) affiche/emploie : « <div class= ·  style= » | arApercu |
| `arCadreHtml` | — | 1668 o | (sans commentaire) affiche/emploie : «  style= · ></div><div class= » | ouvrirARegler |
| `arCopierTexte` | t | 497 o | (sans commentaire) affiche/emploie : « ); ta.style.cssText =  » | ouvrirARegler |
| `arDefaireGarder` | o | 150 o | (sans commentaire ni indice) | ouvrirARegler |
| `arDefaireLire` | — | 205 o | (sans commentaire ni indice) | arDessiner, ouvrirARegler |
| `arDessiner` | z, al, sig | 3480 o | le dessin de la fenêtre, avec ce qui est là maintenant ; la réponse collée (son cadre, ce que Paul y a mis) n'est jamais redessinée : seul l'aperçu se relit | arSuivre, ouvrirARegler |
| `arFermerColle` | z | 255 o | le cadre de la réponse en haut de la fenêtre, sous son titre | ouvrirARegler |
| `arLire` | brut, P | 5198 o | LA RÉPONSE DE L'INSTANCE, LIGNE À LIGNE — « Séance N — Objectif : … — Évaluée : oui / non », « Chapitre — Problématique : … » ; rien n'est deviné : | arApercu |
| `arListeHtml` | al | 1848 o | (sans commentaire) affiche/emploie : «  data-k= ·  + dr_esc(a.seance) +  » | arDessiner |
| `arParToi` | a | 273 o | (sans commentaire) affiche/emploie : « le choix d’une image · ce qui se règle dans la taxonomie ou la Structure » | arListeHtml |
| `arPourInstance` | a | 140 o | (sans commentaire ni indice) | arListeHtml |
| `arSeancesDuChapitre` | — | 92 o | (sans commentaire ni indice) | arApercuHtml, arLire, arTexte |
| `arSig` | al | 133 o | (sans commentaire ni indice) | arSuivre, ouvrirARegler |
| `arSuivre` | force | 366 o | la fenêtre suit les données : après chaque rendu de l'Atelier (une écriture ici, la carte, un autre appareil), relue une fois ; redessinée si quelque chose a changé | ouvrirARegler, rendreDroiteAtelier |
| `arTaVersion` | quoi | 418 o | la diapo d'ouverture qui montre ces champs, si elle est « ta version » (son titre) : le remplissage change le chapitre, elle garde le texte de Paul | arLire |
| `arTexte` | al | 3974 o | LE TEXTE POUR L'INSTANCE (modèle : capture 2) — le chapitre, son niveau, sa problématique ; ce qui manque et la forme exacte de la réponse ; pour chaque séance concernée, ses diapos. | arDessiner, arSig |
| `arTitresDiapos` | sk | 660 o | les titres des diapos de Paul dans une séance (sans celles que le site pose : ouverture, bilan, mise en commun, fin d'heure, réactivation) ; « Question 1 » à « Question 4 » qui se suivent : | arTexte |
| `arValeur` | ch, v | 114 o | (sans commentaire) affiche/emploie : «  : v === false ?  · ; return v == null ?  » | arApercuHtml |
| `arVersColle` | z | 206 o | (sans commentaire ni indice) | ouvrirARegler |
| `archiveClass` | slug | 486 o | (sans commentaire) affiche/emploie : « Archiver la classe · Archiver \u00ab <b> » — ECRIT au hub | _profSectionClasses |
| `arreterRepetition` | — | 1639 o | (sans commentaire ni indice) | dr_enchRepetition, dr_onglet, dr_ouvrirClasse, dr_sesClosAilleurs |
| `basculerAffichageCode` | — | 534 o | M8-IDENTITÉ — LES TROIS AXES (doctrine §I) ① QUI JE SUIS : TRACK.eleve (is_prof) — posé à la connexion, jamais par un raccourci. ② CE QUE JE VOIS : | — |
| `basculerChrono` | — | 73 o | (sans commentaire ni indice) | — |
| `basculerNotes` | on | 197 o | (sans commentaire) affiche/emploie : « ) : on; f.classList.toggle( · , ouvrir); if (ouvrir) { peindreNotes(); $( » | — |
| `basculerQui` | par | 205 o | (sans commentaire ni indice) | — |
| `basculerRecit` | h, vers | 478 o | (sans commentaire) affiche/emploie : « ) && document.getElementById( · )) relecture(); }; if (vers ===  » — touche #ecran-relecture | brancherFin, recitHtml0 |
| `basculerVue` | — | 416 o | [LOT7-①] l'ancien circuit de dépôt (initAdminDragDrop_) et le registre getdocs (loadDocsList_) sont retirés — le dépôt vit dans initChapterDragDrop et la modale Lier. | handleBadgeTap |
| `blocDe` | el | 180 o | (sans commentaire) affiche/emploie : « ); return { bi: +bi, ei: ei ===  » | brancherAtelier, dr_tout, ecrireDansDiapo, p85fSuivreFrappe (+1) |
| `brancherAjout` | — | 6015 o | (sans commentaire) affiche/emploie : « ), dit = rep.querySelector( · ); ini.classList.remove( » — touche #dr-case-liste | dr_tout |
| `brancherAtelier` | — | 5830 o | (sans commentaire) affiche/emploie : « ); x.title = p8ReactAvantLancement(e) ?  · est elle qui s\ » | focaliser |
| `brancherChapitre` | — | 835 o | (sans commentaire) affiche/emploie : « (rien à faire) ·  + dr_esc(tt).replace(/\n/g,  » | relecture |
| `brancherDeclare` | da | 5316 o | (sans commentaire) affiche/emploie : « )); da.querySelectorAll( · ) return; if (v ===  » | rendreDroiteAtelier |
| `brancherDocs` | — | 976 o | (sans commentaire) affiche/emploie : « Ce document ( · est pas projetable tel quel : convertis-le en PDF. » | — |
| `brancherFaisceau` | h | 1604 o | (sans commentaire) affiche/emploie : « ); if (!z) return; z.querySelectorAll( · ; f.reps.push(oui); if (f.q === 1) { if (!oui) f.concl =  » | ouvrirOuverture |
| `brancherFin` | — | 3212 o | (sans commentaire) affiche/emploie : « ); return; }   /* CO (556) : dans l » | rendre |
| `brancherMenus` | — | 5274 o | (sans commentaire) affiche/emploie : « ), ev.clientX, ev.clientY, [{ a:  · , l: `Aller à ${r.eleve ? prenomUnique(r.eleve) : r.i}`, t:  » | dr_tout |
| `brancherPapier` | — | 373 o | (sans commentaire) affiche/emploie : « ); let imp = document.getElementById( · ); if (pap) { if (!imp) { imp = document.createElement( » — touche #dr-impression | relecture |
| `candidats` | ...a | 30 o | (sans commentaire ni indice) | — |
| `classeTestId` | — | 32 o | 3. Classes de test (bac à sable) : convention unique "_test_<app>" Préfixe "_" = classe interne : jamais montrée aux élèves, jamais archivée dans les profils, nettoyable sans risque. | — |
| `cleClasse` | nom | 34 o | 2. Identité classe : la clé du hub EST l'identifiant Décision du 14/07/2026 : aucune app ne transforme le nom de classe. La clé de /classes (ex. "4E BANKSY") est l'unique étiquette de rangement. | ecrireClasse |
| `cloneBloc` | b | 76 o | (sans commentaire ni indice) | dr_blocColler, menuAtelierMur |
| `closeCreateClassModal` | — | 278 o | (sans commentaire) affiche/emploie : « + Nouvelle classe » — touche #class-modal, #class-modal-nom, #class-modal-title | submitCreateClass |
| `closeGalleryViewer` | — | 116 o | E4 (§12.50) : openGalleryViewer (les images du Drive) retirée | — |
| `closeIntentSurvey` | skipped | 626 o | (sans commentaire) affiche/emploie : « ;     fetch(FIREBASE_BASE+ · ,{       method: » — touche #intent-overlay — ECRIT au hub | — |
| `closeLinkModal` | — | 99 o | (sans commentaire) touche #link-modal | _applyLinkEcrire |
| `closeProfPanel` | — | 110 o | M-MANIFESTE-2 : l'alerte bloquante | _activerProfilTest, _profSectionArchi, atelierFermer, atelierOuvrir (+1) |
| `closeViewer` | — | 294 o | (sans commentaire) touche #doc-viewer, #doc-viewer-frame, #doc-viewer-newtab | — |
| `clotureHtml` | — | 2248 o | (sans commentaire) affiche/emploie : « > A${a.num} · ${dr_esc(a.titre ··  · )} : ${S.durees[id]} min</label>` :  » | dr_cahierPanneau, ouvrirFin |
| `cnAide` | t | 103 o | (sans commentaire) affiche/emploie : « <div style= » | cnFenetreConflit |
| `cnAncDoc` | — | 214 o | les ancêtres : la copie de l'éditeur, celle de Structure (valables tant que la copie est le même objet), sinon la version connue du hub | atEnregistrerMaintenant, cnPoser |
| `cnAncLink` | id | 200 o | (sans commentaire ni indice) | cnPoser, ed2SauverFeuille |
| `cnC1` | v | 58 o | (sans commentaire ni indice) | cnPareil, cnTrois |
| `cnCarte` | titre,corps | 177 o | (sans commentaire) affiche/emploie : « <div style= · ><div style= » | cnFenetreConflit, cnFenetrePartie |
| `cnCase` | i,cote,coche,lib,bulle | 301 o | (sans commentaire) affiche/emploie : « <label title= ·  style= » | cnFenetreConflit, cnFenetrePartie |
| `cnCoche` | m,i,cote | 107 o | (sans commentaire ni indice) | cnFenetreConflit, cnFenetrePartie |
| `cnCol` | tete,corps | 141 o | (sans commentaire) affiche/emploie : « <div><div style= » | cnFenetreConflit, cnFenetrePartie |
| `cnConnue` | id | 223 o | (sans commentaire ni indice) | cnPoser, cnTemoinRecu |
| `cnCorbeille` | L,id,apres | 548 o | ce qui n'est pas gardé va à la corbeille (T2) — la forme d'« atelier-remplacement » (la feuille entière à son chemin : « Restaurer » la remet) | cnFenetreConflit, cnFenetrePartie |
| `cnDater` | d,ici,cles,t | 504 o | ④ l'heure de chaque partie gardée d'ici ; les autres heures sont celles du hub | cnFenetreConflit, cnFenetrePartie, cnGarde |
| `cnDebut` | s,n | 145 o | (sans commentaire) affiche/emploie : « ); n=n··9; return m.slice(0,n).join( » | cnLieuCase, cnVue |
| `cnDeux` | g,d | 92 o | (sans commentaire) affiche/emploie : « <div style= » | cnFenetreConflit, cnFenetrePartie |
| `cnDocOuvert` | id,base | 150 o | (sans commentaire ni indice) | atOuvrirDoc |
| `cnEcart` | a,b | 501 o | (sans commentaire) affiche/emploie : « ); b=String(b·· » | cnTexteMarque |
| `cnEcran` | — | 440 o | l'écran visible qui montre des feuilles | cnLignesChoix, cnRedessiner |
| `cnEcritureAcceptee` | fe | 1111 o | une écriture acceptée : la version connue du hub suit, puis le témoin de la feuille se lève (`ou` : d'où elle a été mise à la corbeille) | chsEnvelopper |
| `cnEdtFondre` | n,R | 1214 o | (sans commentaire) affiche/emploie : « edt : repeint  » | cnEdtRelire |
| `cnEdtRelire` | n | 681 o | (sans commentaire) affiche/emploie : « edt : relire  · }; });     loc[String(c.__cle)]={uid:c.uid·· » | cnTic |
| `cnEdtTemoin` | n | 158 o | ⑤ l'emploi du temps suit une publication faite ailleurs | chsTemoinRecu |
| `cnEsc` | s | 124 o | (sans commentaire ni indice) | cnCase, cnFenetrePartie, cnLieuCase, cnListeMarque (+3) |
| `cnFenetreConflit` | o,fini | 4573 o | (sans commentaire) affiche/emploie : « ;   m+=cnSection( · ),       cnDeux(cnCol(cnCase(i, » — touche #at-modale | cnGarde |
| `cnFenetrePartie` | o,fini | 3395 o | (sans commentaire) affiche/emploie : « La feuille : «  · Dans la version mise à la corbeille » — touche #at-modale | cnGarde, cnPartieOuverte |
| `cnFermerFeuille` | id | 209 o | (sans commentaire ni indice) | atEnregistrerMaintenant, cnPartieOuverte |
| `cnFeuilleVenue` | id,v | 375 o | une feuille venue par un autre chemin (le suivi de la diapo affichée, AW) : elle se pose comme une relecture | dr_feuilleRecue |
| `cnFeuillesTouchees` | c,m,corps | 481 o | (sans commentaire) affiche/emploie : « ).filter(Boolean);   if(q.length>=4&&q[0]=== · )return [q[3]];   if(m=== » | chsEnvelopper |
| `cnGarde` | o,fini | 2005 o | ③ la garde des écrivains o : {id, lire() → la copie d'ici, anc : son ancêtre, qui : 'editeur' · 'structure', t : l'heure du changement d'ici} fini(r) — r.quoi : | atEnregistrerMaintenant, ed2SauverFeuille |
| `cnHeure` | t | 126 o | (sans commentaire) affiche/emploie : « }); }catch(e){ return  » | atEtat, cnFenetreConflit, cnFenetrePartie |
| `cnHeurePartie` | d,k | 80 o | (sans commentaire ni indice) | cnFenetreConflit, cnFenetrePartie |
| `cnLib` | id | 305 o | ③ les fenêtres : C1 (le conflit), C2a / C2b (mise à la corbeille ailleurs) — le détail précis, chaque carte se coche | cnLieuCase, cnNomPartie, cnVue |
| `cnLieuCase` | d,i | 648 o | l'endroit, dans les mots de Paul : le titre de la partie où l'on est (la ligne courte au-dessus), puis le début de la phrase | cnNomPartie |
| `cnLieuxDepot` | id | 505 o | où la feuille était déposée : les chapitres chargés dans cette page | cnFenetrePartie |
| `cnLignesChoix` | — | 1381 o | le tic : les relectures, la pose au calme, l'ouverture d'une feuille, le retour au premier plan | cnTic |
| `cnListe` | x | 130 o | (sans commentaire ni indice) | cnLieuCase, cnParties, cnPoserPartie, cnSuite (+1) |
| `cnListeLue` | v | 371 o | la liste lue au hub (atSiteGetDocs) : la version connue de chaque feuille ; une copie de Structure restée sur l'ancienne garde son ancêtre | atSiteGetDocs |
| `cnListeMarque` | base,v,cote | 875 o | une liste : les éléments changés et leur voisin ; les autres comptés en une ligne. cote 'avant' : la liste d'avant (retirés barrés) ; 'apres' : ajoutés en vert | cnMontrer |
| `cnListeVue` | — | 58 o | (sans commentaire ni indice) | cnPoser, cnTemoinRecu |
| `cnMontrer` | k,base,v,cote | 272 o | (sans commentaire) affiche/emploie : « );   return cote=== » | cnFenetreConflit, cnFenetrePartie |
| `cnNet` | v | 382 o | la forme de comparaison : celle du hub (ni valeur nulle, ni objet ou liste vides ; une liste = un objet à clés de rang) ; `dates` n'est jamais un changement | cnC1 |
| `cnNomPartie` | k,d | 1001 o | (sans commentaire) affiche/emploie : « )return  · )return  » | cnFenetreConflit, cnFenetrePartie |
| `cnOuvrirFenetre` | id,msg,boutons | 639 o | la fenêtre des feuilles (atModaleChoix), dans sa forme large existante ; un champ quitté d'abord (la frappe ne continue pas derrière la fenêtre) | cnFenetreConflit, cnFenetrePartie |
| `cnPareil` | a,b | 45 o | (sans commentaire ni indice) | atEnregistrerMaintenant, cnFeuilleVenue, cnGarde, cnPoser (+1) |
| `cnPartieOuverte` | id,anc | 380 o | la feuille ouverte ici a été mise à la corbeille ailleurs (le témoin) : C2a / C2b ; « la remettre » passe par l'enregistrement de l'éditeur (une feuille neuve) | cnPoser |
| `cnParties` | d,parCase | 372 o | (sans commentaire) affiche/emploie : « +s]=d[k][s]; }); return; }     if(k=== · ){ if(parCase)cnListe(d.contenu).forEach(function(b,i){ P[ » | cnTrois |
| `cnPeutEtreFeuille` | c | 95 o | ① le témoin : la levée (par la porte de CM) et la réception | chsEnvelopper, cnFeuillesTouchees |
| `cnPoser` | id | 2151 o | le réseau ne répond pas : dans 5 s | cnRelire |
| `cnPoserPartie` | doc,k,v | 364 o | (sans commentaire) affiche/emploie : « );   if(q.length===2&&q[0]=== » | cnReunir |
| `cnRedessiner` | red | 1202 o | (sans commentaire) affiche/emploie : « redessin  · #at-arbre .ed2-som » | cnPoser, cnTic |
| `cnRedessinerAuCalme` | red | 95 o | (sans commentaire ni indice) | atEnregistrerMaintenant, ed2SauverFeuille |
| `cnRelire` | id | 462 o | ② la relecture d'une feuille, la pose dans les quatre copies, le redessin | cnTic |
| `cnReunir` | T,hub,garde | 220 o | la feuille réunie : le hub, puis pour chaque partie le côté gardé (« ici », « ailleurs », « avant ») ; par défaut ici pour ce qui n'a changé qu'ici, le plus récent des deux côtés | cnFenetreConflit, cnFenetrePartie, cnGarde |
| `cnRouvrirChoix` | id | 218 o | la ligne d'état (l'éditeur) ou la ligne de Structure : rouvrir la fenêtre laissée « Plus tard » | atEtat, cnLignesChoix |
| `cnSans` | d | 113 o | (sans commentaire ni indice) | cnPareil |
| `cnSection` | t | 133 o | (sans commentaire) affiche/emploie : « <div style= » | cnFenetreConflit, cnFenetrePartie |
| `cnSuite` | d | 83 o | (sans commentaire ni indice) | cnTrois |
| `cnTemoinRecu` | A | 831 o | (sans commentaire) affiche/emploie : « témoin : tout l’atelier · témoin  » | chsTemoinRecu |
| `cnTexteCase` | b | 251 o | (sans commentaire) affiche/emploie : « ; if(typeof v.texte=== · )return v.texte; var s= » | cnLieuCase, cnVue |
| `cnTexteMarque` | base,v | 213 o | (sans commentaire) affiche/emploie : « <span style= » | cnMontrer |
| `cnTic` | — | 961 o | (sans commentaire) affiche/emploie : « ouvre se relit (sauf lue à l » | — |
| `cnTracer` | q | 78 o | (sans commentaire ni indice) | cnEdtFondre, cnEdtRelire, cnEdtTemoin, cnFenetreConflit (+6) |
| `cnTrois` | anc,ici,hub | 515 o | les trois côtés : l'ancêtre (la version du hub dont la copie d'ici vient), ici, le hub ; chaque partie changée ici seulement, ailleurs seulement, des deux côtés | cnFenetrePartie, cnGarde |
| `cnVue` | k,v | 1240 o | une valeur, pour l'œil : un texte, ou une liste | cnMontrer |
| `collectAutonomieItems` | level | 1135 o | (sans commentaire ni indice) | renderZoneAutonomie |
| `collectChapterItems` | level,kind,avecInvisibles | 2384 o | (sans commentaire ni indice) | _apercuOngletVide, collectRayons, gotoAnalyse, gotoDictee (+4) |
| `collectRayons` | level | 3031 o | [C5-AR] — LES RAYONS : ce qui vit éclaté dans les chapitres se retrouve PAR TYPE. Aucun second moteur : | renderRayons |
| `computeDiff` | target | 498 o | (sans commentaire ni indice) | _renderIntentTimer, updateTimers |
| `connecteur` | type,graine | 143 o | (sans commentaire ni indice) | recitHtml0 |
| `contenuEntier` | e | 463 o | (sans commentaire) affiche/emploie : «  + x).join( · ) return b.txt; if (b.t ===  » | objetDec |
| `controleCahier` | restantes | 2555 o | (sans commentaire) affiche/emploie : « une heure d ·  (proposée :  » | manquesAvantDeClore |
| `copierTexte` | txt, ok | 294 o | (sans commentaire) affiche/emploie : « copie impossible ici · copie impossible ici » | brancherChapitre, ouvrirFin |
| `corrigePart` | ini, id | 872 o | (sans commentaire) affiche/emploie : « ); let h = `<h4>${ini} — corriger</h4><div class= · )}</div>`;   MOTIFS_PART.forEach(m => { h += `<button class= » | ouvrirPart |
| `couperDiapoIci` | i, bi | 669 o | E1 : la modale du site, plus confirm() | menuAtelierMur |
| `cqBnCharger` | H | 133 o | (sans commentaire ni indice) | cqBnCourant |
| `cqBnCourant` | — | 1771 o | l'heure que tient cette page (null : aucune) ; à la fin de l'heure, le relevé est gardé une dernière fois | cqBnDebut, cqBnEvTous, cqBnTic |
| `cqBnDebut` | c,m,o | 531 o | (sans commentaire) affiche/emploie : « )return null; var lu=(m=== · ); var mn=cqBnMinute(cur,b.t0); cqBnPlus(mn,lu? » | cqEnvoyer |
| `cqBnEv` | cur,txt | 120 o | (sans commentaire ni indice) | cqBnCourant, cqBnEvTous, cqBnFin, cqBnSauver (+2) |
| `cqBnEvTous` | txt | 147 o | (sans commentaire ni indice) | cqBnTic, dr_crDire |
| `cqBnFin` | b,status,ok | 947 o | (sans commentaire) affiche/emploie : « la lecture · +b.c.replace(/^lecture /, » | cqEnvoyer |
| `cqBnMinute` | cur,t | 121 o | (sans commentaire ni indice) | cqBnDebut, cqBnFin, cqBnTic |
| `cqBnNom` | c,C | 325 o | le nom d'un chemin, relatif à la classe : journal, scene, vif, etat, ecrans, heures, heures-absentsPar, presence, cours_actif… (une clé permise au hub) | cqBnDebut, cqFluxDire |
| `cqBnPlus` | o,k,n | 26 o | (sans commentaire ni indice) | cqBnDebut, cqBnFin |
| `cqBnSauver` | hub | 1158 o | garder : sur cet ordinateur (localStorage) ; au hub (`hub` : maintenant ; sinon une fois par minute), jamais en mode test, jamais pendant une coupure | cqBnCourant, cqBnTic |
| `cqBnTenu` | — | 88 o | (sans commentaire ni indice) | cqBnCourant, cqClosVerifier, cqFluxDire |
| `cqBnTic` | — | 909 o | (sans commentaire) affiche/emploie : « la page n’a pas tourné pendant  · en attente :  » | — |
| `cqBoiteLignes` | C,h,lance | 2838 o | pour la relecture : les lignes de la boîte noire de l'heure h de la classe C (cet ordinateur, ou le hub chargé avec le site), en mots simples | dr_relIaTexte |
| `cqClosAilleurs` | v,nom | 1708 o | ② l'état vivant dit « close » (dr_sesClosAilleurs) : la phrase vraie, et la clôture terminée au hub si elle ne l'est pas | dr_sesClosAilleurs |
| `cqClosGarder` | H,C,p,jr,et,cours | 437 o | ① à la clôture (dr_cloreFin) : garder ce qu'elle écrit | dr_cloreFin |
| `cqClosLire` | H | 135 o | (sans commentaire ni indice) | cqClosAilleurs, cqClosVerifier, cqClosVerifierTous |
| `cqClosPoser` | H,r | 76 o | (sans commentaire ni indice) | cqClosGarder, cqClosVerifier |
| `cqClosTest` | — | 86 o | (sans commentaire ni indice) | cqClosAilleurs, cqClosGarder, cqClosVerifier |
| `cqClosTous` | — | 164 o | (sans commentaire ni indice) | cqClosVerifierTous |
| `cqClosVerifier` | H | 2068 o | relire le hub, renvoyer ce qui manque ; rend la liste de ce qui a été renvoyé (vide : tout y était) | cqClosGarder, cqClosVerifierTous |
| `cqClosVerifierTous` | dire | 483 o | à l'ouverture d'une page du professeur (une fois), au retour du réseau, toutes les 2 min : chaque clôture gardée qui n'est pas faite ; les faites de plus de 2 jours s'effacent | — |
| `cqEnvoyer` | f0,self,args,u,o,m | 688 o | (sans commentaire ni indice) | chsEnvelopper |
| `cqFluxDire` | c,quoi | 276 o | (sans commentaire) affiche/emploie : «  flux ouvert » | cqFluxSuivre |
| `cqFluxEnvelopper` | — | 294 o | les flux du hub (EventSource) : leur nombre, à chaque changement | — |
| `cqFluxSuivre` | es,u | 450 o | (sans commentaire) affiche/emploie : « ); return cl.apply(es,arguments); };   es.addEventListener( · ,function(){ if(es.readyState===2){ ote(); cqFluxDire(c, » | cqFluxEnvelopper |
| `cqHM` | t | 94 o | (sans commentaire ni indice) | cqClosAilleurs, cqClosVerifierTous |
| `cqHMS` | t | 129 o | la boîte noire | cqBnCourant, cqBnEv, cqBnFin, cqBnTic (+1) |
| `cqHub` | ch,m,v | 575 o | une lecture ou une écriture directe au hub, avec sa limite de temps (hors de la porte : rien au relevé, rien au bandeau) | cqClosAilleurs, cqClosVerifier |
| `cqLimite` | m,o | 216 o | la limite d'un envoi (0 : aucune) — côté professeur seulement ; les lectures, seulement pendant une heure (le chargement du site n'est jamais coupé) | cqEnvoyer |
| `cqProf` | — | 115 o | (sans commentaire ni indice) | cqClosAilleurs, cqClosVerifier, cqLimite, dr_crCompleterClos |
| `cqS` | ms | 63 o | (sans commentaire ni indice) | cqBnFin, cqBoiteLignes |
| `creneauDe` | di | 593 o | (sans commentaire) affiche/emploie : « heure prévue d · ouverture de l » | dr_titrePoser, droiteAtelier0, voletAtelier |
| `ctxEntreesChapitre` | level,chnum | 1716 o | [LOT9-\u2464] LE MENU DU CHAPITRE \u2014 m\u00eame moteur (table + ctxOuvrir), AUCUN geste invent\u00e9 : chaque entr\u00e9e appelle une fonction existante (r\u00e8gle du miroir). | ctxSommaireOuvrir |
| `ctxEntreesItem` | d | 973 o | la TABLE — items : d = la ligne d'ed2Documents (objet réel, jamais un attendu) | ctxSommaireOuvrir |
| `ctxEntreesSeance` | j | 1321 o | (sans commentaire) affiche/emploie : « \u00c9diter dans l\u2019atelier · Ouvrir dans la Structure » | ctxSommaireOuvrir |
| `ctxFermer` | — | 81 o | (sans commentaire ni indice) | ctxOuvrir |
| `ctxOuvrir` | x,y,titre,entrees | 848 o | (sans commentaire) affiche/emploie : « ;   d.innerHTML= » | ctxSommaireOuvrir |
| `ctxSommaireCible` | t | 668 o | le BRANCHEMENT de ce lot : le sommaire de l'éditeur. Délégation (le sommaire se re-rend) ; l'objet se retrouve dans les DONNÉES, jamais déduit du DOM. | — |
| `ctxSommaireOuvrir` | x,y,cible | 691 o | (sans commentaire) affiche/emploie : « Chapitre  · S\u00e9ance  » | — |
| `currentSchoolYear` | — | 144 o | (sans commentaire) affiche/emploie : « +year;   return year+ » | openCreateClassModal |
| `degeler` | — | 291 o | DA (SF3-06, Paul 19/11 : « le gel qui saute ») : seul le gel posé par « ✎ Cahier de textes » se lève ici ; celui que Paul avait posé avant tient | dr_cahierYAller, dr_repTableauFin, dr_tcGeste, gel (+3) |
| `dejaVuAvant` | di | 160 o | (sans commentaire ni indice) | — |
| `dejaVue` | id | 169 o | (sans commentaire ni indice) | ouvrirFin, taxoHtml |
| `deleteChapter` | level,chnum | 217 o | (sans commentaire) affiche/emploie : « atelier partagent le MÊME geste :      corbeille d » | renderChapterCard |
| `deleteClass` | slug | 915 o | (sans commentaire) affiche/emploie : « Supprimer la classe \u00ab  · },function(){     mjpcDeleteJson(FIREBASE_BASE+ » | _profSectionClasses |
| `deleteImageInGallery` | level,chnum,snum,itemId,imgId | 551 o | (sans commentaire) affiche/emploie : « Supprimer cette image · ,function(){   mjpcDeleteJson(FIREBASE_BASE+ » | — |
| `deleteItem` | level,chnum,snum,itemId,apres | 1299 o | (sans commentaire) affiche/emploie : « Supprimer l\u2019item · Supprimer l\u2019item \u00ab <b> » | edSupprimerItem, renderItem |
| `deleteSeance` | level,chnum,snum,origine | 1054 o | CL (16/11/2026, point 1) — SUPPRIMER UNE SÉANCE : la règle du chapitre (CK-B, validée par Paul le 15/11). | edSupprimerSeance, renderSeance |
| `demander` | titre, cb | 391 o | (sans commentaire) affiche/emploie : « ; f.classList.add( · ); f.style.left =  » | menuDiapo |
| `deplacerBloc` | bi, sens | 372 o | (sans commentaire ni indice) | brancherAtelier, menuAtelierMur, poserBarreBloc |
| `deplacerDiapo` | i, sens | 1282 o | (sans commentaire) affiche/emploie : «  ne se déplace pas : elle reste à sa place dans son heure. ·  && sens > 0) return dr_dire( » | menuAtelierDiapo |
| `devoiler` | — | 2469 o | (sans commentaire) affiche/emploie : « ); return; } /* E1 (relance du 21/10, relecteur d\ · arrivée — un ▶ la dit dévoilée d » | dr_lanceJouer, dr_tcGeste |
| `dimensionner` | — | 2096 o | (sans commentaire) affiche/emploie : « écran. */   const titre = (document.querySelector( · elle sera dans l » | dr_reactApercuRendre, dr_tirer, dr_tout, revenirAuCours |
| `doLogin` | — | 3415 o | (sans commentaire) affiche/emploie : « ;   var err=document.getElementById( · );var status=document.getElementById( » — touche #val-btn, #val-code, #val-error | — |
| `docHtml` | d | 817 o | maquette p8-5g, lignes 888-891 | rendre |
| `driveExtraireId` | texte | 248 o | [C5-3ac2] l'extraction d'id Drive, UNE fois pour toute l'application — le cœur de linkModalApplyUrl, partagé avec le dépôt d'image du diaporama. | linkModalApplyUrl |
| `droiteAtelier` | — | 805 o | (sans commentaire) affiche/emploie : « <div class= ·  title= » | dr_toutVide, rendreDroiteAtelier |
| `droiteAtelier0` | e, E | 14739 o | EX (§12.62 (1)) : la carte seule en haut, l'aide dessous | droiteAtelier |
| `dupliquerDiapo` | i | 369 o | (sans commentaire) affiche/emploie : «  ne se duplique pas. ·  (copie) » | menuAtelierDiapo |
| `ecartDate` | ts | 290 o | (sans commentaire) affiche/emploie : « jamais publi\u00e9 · date illisible » | ecartLigne |
| `ecartInfo` | — | 744 o | (sans commentaire ni indice) | ecartRendre |
| `ecartLigne` | id,entree,socleCourant | 442 o | (sans commentaire) affiche/emploie : « jamais publi\u00e9e · \u00e0 jour » | ecartRendre |
| `ecartOuvrir` | — | 281 o | (sans commentaire) affiche/emploie : « <div class= · >Lecture des fiches\u2026</div> » — touche #at-zone | — |
| `ecartRendre` | entrees,socleCourant | 1666 o | (sans commentaire) affiche/emploie : « <div class= ·  onclick= » | ecartOuvrir |
| `ecrireAnnonce` | id, texte, app | 799 o | (sans commentaire) affiche/emploie : « ).trim();   if(!texte){ alert( ·  + Date.now() +  » — hub /site/annonces | _blocAnnonces |
| `ecrireBrevetDate` | niveau, valeurISO | 590 o | (sans commentaire) affiche/emploie : « Date incompréhensible :  · La date n » — hub /site/config/brevetDates | _blocBrevet |
| `ecrireClasse` | db, nomClasse, eleves, meta, cb | 1213 o | 5. Écriture NON destructive d'une classe : ecrireClasse Remplace UNIQUEMENT la liste d'élèves ; préserve toute métadonnée existante (archivee, niveau, couleur, …) ; | — |
| `ecrireDansDiapo` | el | 2527 o | (sans commentaire) affiche/emploie : «  && bloc.t !==  · )) return; const txt = dr_texteEcrit(el); if (b.ei ===  » | brancherAtelier |
| `elements` | e | 1286 o | (sans commentaire) affiche/emploie : « une diapo d ·  && typeof dr_marquesElements ===  » | apercuOuvrir, devoiler, dr_avanceActivites, dr_cahierHorsClasse (+36) |
| `elementsDeLaDiapo` | — | 66 o | (sans commentaire) affiche/emploie : « #mur [data-p] » | brancherAtelier |
| `elementsEditables` | — | 83 o | (p8-4) le tableau suit la frappe ; le texte qui a le focus n'est jamais touché par le redessin | brancherAtelier |
| `eleveDitJe` | t | 641 o | (sans commentaire) affiche/emploie : «  : (AVEC_ETRE.has(pp) ?  · ).replace(dr_rx(/\bmon\b/g),  » | recitEtape |
| `elfAujourdhui` | — | 93 o | (sans commentaire ni indice) | elfEnregistrer, elfRappel |
| `elfCase` | id,v | 149 o | (sans commentaire) affiche/emploie : « .elf-apps b » | elfFicheHtml |
| `elfChargerFleches` | suite | 948 o | qui est fléché (avec la clé) : pour le ◆ de la liste et le rappel nominatif | elfMarquerListe, elfPreparerRappels |
| `elfDateCourte` | iso | 72 o | (sans commentaire) affiche/emploie : « );return p.length===3?p[2]+ » | elfRappelCaseHtml, elfRappelClasseHtml |
| `elfDateLongue` | iso | 81 o | (sans commentaire) affiche/emploie : « );return p.length===3?p[2]+ » | elfEnregistrer, elfFicheHtml, elfMarquerListe |
| `elfDispositif` | v | 317 o | (sans commentaire) affiche/emploie : « ].forEach(function(o){var b=document.getElementById( · )===!!v);});var t=document.querySelector( » — touche #elf-disp- | elfFicheHtml |
| `elfEnregistrer` | — | 2484 o | (sans commentaire) affiche/emploie : « Ta clé est nécessaire · <div class= » | elfFicheHtml |
| `elfEssDuNiveau` | niv | 431 o | (sans commentaire ni indice) | elfRappel |
| `elfFermer` | — | 48 o | (sans commentaire ni indice) | elfFicheHtml |
| `elfFicheHtml` | — | 4291 o | (sans commentaire) affiche/emploie : « <div class= ·  onclick= » | _profSectionEleves |
| `elfJour` | iso | 138 o | (sans commentaire) affiche/emploie : « });}catch(e){return  » | elfRappelClasseHtml |
| `elfLire` | — | 826 o | (sans commentaire ni indice) | — |
| `elfMarquerListe` | slug | 378 o | (sans commentaire) touche #elf-flag- | _profSectionEleves |
| `elfNiveau` | c | 193 o | le rappel des équipes éducatives | elfRappel, elfRappelClasseHtml |
| `elfOuvrir` | slug,i | 202 o | la fiche | _profSectionEleves |
| `elfOuvrirClasse` | slug | 68 o | (sans commentaire ni indice) | elfRappelClasseHtml |
| `elfPlusJours` | iso,n | 139 o | (sans commentaire) affiche/emploie : « ),d=new Date(+p[0],+p[1]-1,+p[2]+n);return d.getFullYear()+ » | elfRappel |
| `elfPremieresCases` | cel,creneaux | 644 o | (sans commentaire) touche #edt-ecran | edtPeindreSemaine |
| `elfPreparerRappels` | — | 480 o | (sans commentaire ni indice) | _profSectionClasses |
| `elfProfil` | — | 79 o | (sans commentaire ni indice) | elfLire, elfSexe |
| `elfRappel` | slug | 769 o | (sans commentaire) affiche/emploie : « ;     else if(auj>ess.date){       r.etat= · ;   } else if(sept)r.etat= » | elfRappelCaseHtml, elfRappelClasseHtml |
| `elfRappelCaseHtml` | slug | 362 o | (sans commentaire) affiche/emploie : « ;   var n=r.fleches?r.fleches.length:r.nb;   return  ·  fléché » | edtPeindreSemaine |
| `elfRappelClasseHtml` | slug | 1905 o | (sans commentaire) affiche/emploie : « );   var marge=r.ess? · ;   if(r.rien)return  » | _profSectionClasses |
| `elfRedessiner` | — | 106 o | (sans commentaire ni indice) | elfEnregistrer, elfLire |
| `elfRemarque` | id,v | 49 o | (sans commentaire ni indice) | elfFicheHtml |
| `elfSexe` | v | 597 o | (sans commentaire) affiche/emploie : « ;   var ops=[_eliPut(racine+ · sexe (pour les apps) » — touche #elf-sexe- | elfFicheHtml |
| `elfSlugCellule` | x | 315 o | la case de la première heure de chaque classe, dans la semaine affichée : un nombre, jamais un nom | elfPremieresCases |
| `elfSynthese` | v | 44 o | (sans commentaire ni indice) | elfFicheHtml |
| `eliAnalyser` | lignes,source | 2458 o | (sans commentaire ni indice) | eliLireFichier, eliSurCollage |
| `eliAnnuler` | — | 28 o | (sans commentaire ni indice) | eliApercuHtml |
| `eliApercuHtml` | E | 7339 o | (sans commentaire) affiche/emploie : « <div class= · ><div class= » | eliRendre, eliSectionHtml |
| `eliApparier` | nomLu | 322 o | (sans commentaire ni indice) | eliAnalyser |
| `eliAttenteHtml` | — | 785 o | (sans commentaire) affiche/emploie : « ;   if(parPage)h+= ·  attend » | eliSectionHtml |
| `eliChargerSheetJS` | — | 495 o | (sans commentaire) affiche/emploie : « lecteur absent · lecteur non chargé » | eliLireFichier |
| `eliChargerSources` | — | 518 o | la suite de l'import après la fenêtre de la classe (création, année) | eliAnalyser |
| `eliChiffrerEnAttente` | — | 1048 o | La clé vient d'être saisie : ce qui attendait en mémoire se chiffre et s'écrit ; les comptes se vérifient. | secuPoserCle |
| `eliChipsEcriture` | E,s,ch | 1336 o | (sans commentaire) affiche/emploie : « ;if(E.modeNoms··!s)return h;   if(!E.sourcesLues)return ch( · );   if(E.sourcesKo)return ch( » | eliApercuHtml |
| `eliChoisirClasse` | v | 78 o | (sans commentaire ni indice) | eliApercuHtml |
| `eliChoisirFichier` | — | 62 o | (sans commentaire) touche #eli-fichier | eliSectionHtml |
| `eliDate` | brut | 591 o | Une date de naissance → « AAAA-MM-JJ », ou '' si elle ne se lit pas. | eliAnalyser |
| `eliDateAff` | iso | 81 o | (sans commentaire) affiche/emploie : « );return p.length===3?p[2]+ » | eliApercuHtml |
| `eliDepot` | ev | 136 o | (sans commentaire ni indice) | eliSectionHtml |
| `eliEcrire` | slug | 3348 o | (sans commentaire) affiche/emploie : « ;   var ops=[_eliPut(racine+ · nombre de dispositifs » | eliModaleClasse, eliValider |
| `eliFichierChoisi` | inp | 68 o | (sans commentaire ni indice) | eliSectionHtml |
| `eliFini` | E,slug,C,rep,nR,nb | 924 o | (sans commentaire) affiche/emploie : « ✔ Écrit dans «  ·  » : la liste ( » | eliEcrire |
| `eliLireFichier` | f | 1007 o | (sans commentaire) affiche/emploie : « Lecture de «  · les eleves » | eliDepot, eliFichierChoisi |
| `eliMemeClasse` | a,b | 46 o | (sans commentaire ni indice) | elfSlugCellule, eliApercuHtml, eliApparier, eliReprise (+1) |
| `eliMessage` | t | 124 o | (sans commentaire) affiche/emploie : « <div class= » — touche #eli-apercu | eliLireFichier |
| `eliModaleClasse` | mode,slug | 753 o | (sans commentaire) affiche/emploie : « ).filter(function(w){return /^[3-6]e$/.test(w);})[0])·· · ;   if(mode=== » — touche #class-modal-niveau, #class-modal-nom, #class-modal-title | eliValider |
| `eliMots` | t | 172 o | La classe : mêmes mots, dans n'importe quel ordre ; « 3 » vaut « 3e » (de même 4, 5, 6). | elfNiveau, eliMemeClasse, eliModaleClasse |
| `eliNom` | t | 50 o | (sans commentaire ni indice) | eliAnalyser |
| `eliNomCible` | E,slug | 98 o | (sans commentaire ni indice) | eliEcrire, eliFini, eliModaleClasse, eliReprise (+1) |
| `eliOpsRetrait` | slug,k | 725 o | Le retrait d'un élève emporte aussi sa fiche et son aménagement ; avec la clé, le compte suit. | _deleteEleveCls |
| `eliPremier` | slug | 78 o | (sans commentaire ni indice) | eliChipsEcriture, eliEcrire, eliReprise |
| `eliRecompterDispositifs` | — | 625 o | Avec la clé, le nombre en clair de chaque classe se recompte sur les fiches (après un retrait fait sans la clé). | eliChiffrerEnAttente |
| `eliRendre` | — | 99 o | (sans commentaire) touche #eli-apercu | eliAnalyser, eliAnnuler, eliChargerSources, eliChoisirClasse (+1) |
| `eliReprise` | E,slug | 773 o | (sans commentaire ni indice) | eliChipsEcriture, eliEcrire |
| `eliRestes` | E,slug | 796 o | Les restes de l'an dernier : les classes du QCM et de la dictée qui ne sont plus aucune de tes classes. | eliChipsEcriture, eliEcrire |
| `eliRestesEnCorbeille` | res,suite | 823 o | (sans commentaire ni indice) | eliEcrire |
| `eliSectionHtml` | — | 1137 o | (sans commentaire) affiche/emploie : « <div class= ·  title= » | _profSectionEleves |
| `eliSurCollage` | ev | 473 o | Le collé : n'importe où sur la page « Élèves & codes », sauf dans un champ (le cadre de secours garde son collage). | — |
| `eliSurvol` | ev,oui | 104 o | (sans commentaire) touche #eli-zone | eliDepot, eliSectionHtml |
| `eliValider` | — | 341 o | (sans commentaire ni indice) | eliApercuHtml |
| `empreinte` | s | 79 o | C16 (514) : « En fin d'heure, » retiré | adverbeEtape, connecteur, dr_temoinIntegre, morph |
| `ensureEleveUuid` | eleve | 1661 o | [EDT] porte n°1 — l'arrivée du professeur, par-dessus l'accueil | _loginEleveFound |
| `envoyerVersSeance` | i, lot | 3520 o | (sans commentaire) affiche/emploie : « Une seule séance dans le chapitre : rien où envoyer. · ); z.className =  » | dr_colMenuLot, menuAtelierDiapo |
| `esc` | s | 21 o | les huit noms de la maquette sont préfixés dr_ (contrat §7). Ils n'étaient pas en collision avec le site (audit E1, F2) ; des modules écrits sur la maquette les appellent encore (E4 : | atP2NotesParagraphes, elfFicheHtml, elfRappelClasseHtml, eliApercuHtml |
| `escapeHtml` | s | 122 o | (sans commentaire) affiche/emploie : « ;return String(s).replace(/&/g, » | _b2Check, _b2Confirm, _b2ExecReel, _b2RenderPick (+106) |
| `estClasseInterne` | nom | 48 o | (sans commentaire ni indice) | estClasseTest |
| `estClasseTest` | nom | 88 o | (sans commentaire) affiche/emploie : « CLASSE TEST » | — |
| `etatActivite` | — | 396 o | (sans commentaire) affiche/emploie : « dans les temps » | dr_cahierActLigne, dr_phraseActivite |
| `etatActiviteAncien` | — | 683 o | (sans commentaire) affiche/emploie : « il te reste peu de temps · dans les temps » | — |
| `etatWorktrack` | a | 1050 o | (sans commentaire) affiche/emploie : «  && x.di === i)); if (toutes && !enCours) return { k:  · , prevu, min }; if (minF > prevu) return { k:  » | etatActivite, ouOnEnEst |
| `extractEleves` | fbClasse, cfgEleves | 993 o | 4. Lecture robuste d'un roster : extractEleves Tolère les 3 formats rencontrés dans les données réelles : | _b2Eleves, _deleteEleveCls, _drPrenomsDeLaClasse, _findEleveByName (+15) |
| `faisceauHtml` | h | 3395 o | (sans commentaire) affiche/emploie : «  + r.di]); if (!liste.length) { S.faisceau = null; return  ·  + dr_esc(src.titre) +  » | ouvrirOuverture |
| `familleDe` | id | 44 o | (sans commentaire ni indice) | proposerRemob |
| `fermerChoix` | — | 70 o | (sans commentaire ni indice) | ajouterBloc, choixNotion, choixObjet, dr_ouvImageChoisir (+3) |
| `fermerFiche` | — | 405 o | CK : le paragraphe de la fiche ouverte se marque par la sélection puis ✍ (dr_ecrireIci), plus par un clic en mode ✍ | — |
| `fermerOral` | — | 158 o | DA (SF3-06) : pendant un gel, ouvrir l'oral ne change pas ce que voit la classe | ouvrirOral, validerOral |
| `fermerPalette` | — | 26 o | (sans commentaire ni indice) | — |
| `fichesAvancement` | n,total,id | 372 o | (sans commentaire) affiche/emploie : « en trouver qu · Lecture des fiches\u2026  » | fichesCliqueMaj, fichesMettreAJour |
| `fichesCharger` | — | 367 o | (sans commentaire) affiche/emploie : « ;   secuLire( · ).then(function(m){     var z=document.getElementById( » — touche #fiches-zone | fichesCliqueMaj, showProfSection |
| `fichesCliqueMaj` | — | 1214 o | (sans commentaire) affiche/emploie : « ;});   fichesAvancement(0,FICHES_APPS.length, · );     var pub=res.filter(function(r){return r.etat=== » — touche #fi-overlay | fichesOverlayMaj, fichesRendre |
| `fichesCompleterNoms` | lignes,cb | 247 o | (sans commentaire ni indice) | fichesCharger, fichesVerifierAlerte |
| `fichesDateFr` | ts | 160 o | (sans commentaire) affiche/emploie : « date illisible · mise \u00e0 jour le  » | fichesLignes |
| `fichesEtat` | entree,socle | 1093 o | ④ le calcul, corrigé : une fiche ABSENTE n'est jamais « à jour » | fichesLignes |
| `fichesExtraireObjet` | src,nom | 400 o | (sans commentaire ni indice) | fichesLireNom, fichesMajUne |
| `fichesInfo` | — | 767 o | (sans commentaire ni indice) | fichesRendre |
| `fichesLignes` | entrees,socle | 330 o | (sans commentaire) affiche/emploie : « jamais publi\u00e9e » | fichesCharger, fichesVerifierAlerte |
| `fichesLireNom` | id,cb | 318 o | (sans commentaire) affiche/emploie : « }).then(function(r){return r.ok?r.text(): » | fichesCompleterNoms |
| `fichesMajUne` | id,socle,cb | 2254 o | (sans commentaire) affiche/emploie : « }).then(function(r){     if(!r.ok)throw new Error( · d\u00e9claration illisible » | fichesMettreAJour |
| `fichesMettreAJour` | cb | 356 o | Un échec sur une app n'arrête pas les autres : chacune est indépendante. | fichesCliqueMaj |
| `fichesMomentFr` | — | 181 o | (sans commentaire ni indice) | fichesRendre |
| `fichesNormaliserJS` | txt | 1029 o | [C5-M16a] — LE NORMALISEUR CONSCIENT DES CHAÎNES. Cause racine du bouton qui amputait les fiches (mesurée sur les fichiers réels des apps, 06/08) : | — |
| `fichesOverlayFermer` | — | 66 o | (sans commentaire) touche #fi-overlay | fichesOverlayMaj |
| `fichesOverlayMaj` | — | 475 o | (sans commentaire) affiche/emploie : « est pas enfermé. */   var h=document.getElementById( · );   if(h&&!document.getElementById( » — touche #fi-ov-fermer, #fi-ov-fermer-hote, #fi-ov-maj | fichesVerifierAlerte |
| `fichesRendre` | lignes,socle | 1634 o | (sans commentaire) affiche/emploie : « <div class= · ><h4>\ud83d\udce1 Fiches des applications</h4> » | fichesCharger |
| `fichesVerifierAlerte` | — | 2231 o | ② L'OVERLAY BLOQUANT, à l'ouverture du panneau prof | openProfPanel |
| `focaliser` | el, fin | 708 o | (sans commentaire) affiche/emploie : « abord */ if (!el.getAttribute( » | ajouterBloc, brancherAtelier, deplacerBloc, dr_tout (+2) |
| `formulaireObjet` | t | 22945 o | (relecture continue d'E4, 14:05) le texte d'attente (« Nouvelle consigne ») est sélectionné : la frappe le remplace ; et le curseur y est dans la même tâche | choixObjet |
| `gardeCopie` | h, faire | 725 o | (sans commentaire) affiche/emploie : « )} — poursuivre quand même ?`; $( · ).onkeydown = ev => { if (ev.key ===  » | basculerRecit, recitHtml0 |
| `gel` | — | 1036 o | (sans commentaire) affiche/emploie : « ).title =  · abord (« Revenir au cours ») » | dr_passePlace, dr_tcGeste |
| `generateSessionId` | — | 83 o | (sans commentaire ni indice) | trackOpen |
| `goHome` | — | 459 o | (sans commentaire) touche #hero-timer, #level-timer, #page-home | — |
| `gotoAnalyse` | — | 1568 o | (sans commentaire) affiche/emploie : « ;var el=document.getElementById( · ;var btn=document.getElementById( » — touche #analyse-dyn, #tab-analyse, #tab-btn-analyse | — |
| `gotoDictee` | — | 121 o | (sans commentaire) affiche/emploie : « ;var dictees=collectChapterItems(level, » | — |
| `gotoEtude` | — | 43 o | [C5-AR] À BRANCHER — ÉTUDE DE TEXTE. Même patron (showDicteeList), collectChapterItems(level,'etude'), ouvreur _openEtudeFromList, porte en dernier. | — |
| `gotoEvalConn` | — | 1386 o | (sans commentaire) affiche/emploie : « ;var qcms=collectChapterItems(level, · );var el=document.getElementById( » — touche #tab-btn-evalconn, #tab-evalconn | — |
| `gotoFiches` | level | 308 o | (sans commentaire) affiche/emploie : « ;   if(typeof atSiteGetDocs=== · &&(typeof LINK_ATELIER_DOCS=== » | switchTab |
| `gotoImage` | — | 46 o | [C5-AR] À BRANCHER — ANALYSE D'IMAGE. Quand l'app existera, remplacer le corps par le patron EXACT de showDicteeList (l. « showDicteeList ») : var level=clickedLevel··currentLevel··''; | — |
| `gotoRedaction` | — | 2289 o | [C5-AR] À BRANCHER — RÉDACTION. Même patron (showDicteeList), collectChapterItems(level,'redaction'), ouvreur _openRedactionFromList, porte en dernier. | — |
| `gotoReecriture` | — | 121 o | (sans commentaire) affiche/emploie : « ;var ree=collectChapterItems(level, » | applyPublished |
| `handleBadgeTap` | — | 203 o | (sans commentaire ni indice) | — |
| `heureDiapo` | di | 95 o | (sans commentaire ni indice) | histoire |
| `heuresJouees` | — | 475 o | (sans commentaire ni indice) | dr_papierPreparer, dr_relIaTexte, recitSeanceHtml, relecture |
| `hideAllTabs` | — | 334 o | (sans commentaire ni indice) | gotoAnalyse, gotoEvalConn, gotoRedaction, showDicteeList (+3) |
| `histoire` | ini | 742 o | (sans commentaire) affiche/emploie : « historique COMPLET d · ).toUpperCase() !== ini)) return; out.push({ genre:  » | ouvrirPart, participation |
| `imparfait` | s | 97 o | (sans commentaire ni indice) | recit |
| `initChapterDragDrop` | — | 2261 o | (sans commentaire) affiche/emploie : « ;     var target=e.target.closest( · )){           target.classList.add( » — touche #chapters-dynamic | renderChapitres |
| `initHome` | — | 1792 o | (sans commentaire) affiche/emploie : « ··TRACK.eleve.is_prof);   var accessible=isAllAccess?[ · ]:(levelAccess[currentLevel]··[currentLevel]);   [ » — touche #user-badge | _activerProfilTest, _atterrirProf, _loginEleveFound, loginAsProf |
| `insererDiapoApres` | i | 752 o | (sans commentaire) affiche/emploie : « Rien ne s\ · elles-mêmes) : ils restent les derniers de la séance. » | menuAtelierDiapo |
| `insererDiapoAvant` | i | 462 o | (sans commentaire) affiche/emploie : « Diapo vierge insérée avant «  · Cahier de textes » | menuAtelierDiapo |
| `isPubFor` | node,cls | 327 o | M8-IDENTITÉ (I1+I5) — publication : UN SEUL lecteur, tolérant. Clés historiques = noms bruts ("4E BANKSY") ; clé canonique = slug ("4e_banksy"). Les deux formes sont lues ; | _dimNode, _isPubAny, _pubCtrl, _pubEtatNiveau (+7) |
| `itemCreer` | level,chnum,snum,title,props,cb | 1214 o | SITE-COURS-2c · le cœur d'addItem devient itemCreer, l'ÉCRIVAIN UNIQUE des items (slug, ordre, écriture, mise à jour locale) — le dépôt d'une feuille de l'atelier passe par LUI, jamais par un second é | addItem, atDeposerFeuille, atIAInjecterAvecDestination, edAjouterItem (+5) |
| `itemProduitMenu` | level,chnum,snum,itemId,prodCourant | 160 o | (sans commentaire ni indice) | atEditerChapitreRendre |
| `itemProduitPoser` | level,chnum,snum,itemId,prod | 695 o | [LOT8c-\u2468] L'\u00c9CRIVAIN UNIQUE du produit d'un ITEM (drive/external) : le champ vit SUR L'ITEM \u2014 jamais de n\u0153ud parall\u00e8le. L'identit\u00e9 du rangement est l'uid de l'item ; | itemProduitMenu |
| `jeInterieur` | t | 626 o | (sans commentaire) affiche/emploie : « ) : null); if (!imp) return _; return  ·  + (pron ?  » | eleveDitJe |
| `lancerHeure` | h | 1729 o | (sans commentaire) affiche/emploie : « heure n repart de l · heure 2 s » | dr_lancerNeuf |
| `lancerRepetition` | — | 2025 o | (p6) la répétition | atRepetitionSiPilotage, dr_enchRepetition, dr_sesReprendreRepetition, dr_tout |
| `leverAlerteRegles` | — | 356 o | (sans commentaire) affiche/emploie : « ); return; }     var o = document.getElementById( » — touche #m8-regles-overlay — hub /site/config/dernierControleRegles | ouvrirOverlayRegles |
| `libDecision` | d | 329 o | (sans commentaire) affiche/emploie : « heure suivante · en réserve » | dr_atRetours, dr_finRangeeHtml, menuDiapo, passeHtml (+1) |
| `libNotion` | id | 33 o | (sans commentaire ni indice) | chapitreHtml, droiteAtelier0, ouvrirOral, passeHtml (+2) |
| `libNotionEleve` | id | 34 o | (sans commentaire ni indice) | — |
| `ligneSuite` | — | 1284 o | (sans commentaire) affiche/emploie : « ; return; } z.style.display =  · ; if (su.genre ===  » | dr_tout |
| `linkItem` | level,chnum,snum,itemId | 45 o | QCM migre sur le hub | renderItem |
| `linkModalApplyApp` | kind | 230 o | (sans commentaire) affiche/emploie : « Choisis un \u00e9l\u00e9ment dans la liste. » — touche #link-modal- | — |
| `linkModalApplyAtelier` | — | 694 o | (sans commentaire) affiche/emploie : « ;   if(!ref){alert( · ){     /* Prévenu, pas bloqué : un objet nominatif ne s » — touche #link-modal-atelier | — |
| `linkModalApplyUrl` | — | 831 o | (sans commentaire) affiche/emploie : « );return;}   var newSource= · );return;}   if(/^https?:\/\//i.test(input)){newSource= » — touche #link-modal-url | — |
| `linkModalUnlink` | — | 213 o | (sans commentaire) affiche/emploie : « ,function(){   applyLinkChanges( » | — |
| `lireSessionMJPC` | ttlMs | 618 o | (sans commentaire ni indice) | — |
| `loadAppList` | kind | 3130 o | (sans commentaire) affiche/emploie : « <option value= · ;   if(kind=== » — touche #link-modal- | openLinkModal |
| `loadAtelierDocList` | — | 1725 o | (sans commentaire) affiche/emploie : « <option value= · <option value= » — touche #link-modal-atelier, #link-modal-current | openLinkModal |
| `loadClasses` | callback | 294 o | (sans commentaire ni indice) | _b2ExecReel, _doImport, _profSectionClasses, _profSectionEleves (+11) |
| `loadCodes` | cb | 225 o | (sans commentaire ni indice) | _b2ExecReel, _doImport, _profSectionEleves, _uniExec (+3) |
| `loadPublished` | level | 1611 o | (sans commentaire) affiche/emploie : « arbre recomposé (« Je publie pour » s · instant — l » | openLevel |
| `loginAsProf` | — | 1568 o | (sans commentaire) affiche/emploie : « ].forEach(function(lvl){var card=document.querySelector( · arrivée du professeur, par-dessus l » — touche #page-home, #page-validation, #proto-badge | _quitterProfilTest, doLogin |
| `loupeSur` | mur, et | 377 o | maquette p8-5g, lignes 916-917 | rendre |
| `m8BasculerModeTest` | — | 462 o | (sans commentaire ni indice) | _blocModeTest, m8EssaiGarde |
| `m8EssaiEnCours` | — | 220 o | C16 (lot 1, 359 ; Paul, 03/11 14:43) : UN ESSAI QUI JOUE GARDE LE MODE TEST — l'heure de classe ouverte ici (`AT_DR_REGIME` 'classe', `AT_DR_COURS` : | m8BasculerModeTest, m8EssaiGarde |
| `m8EssaiGarde` | — | 2818 o | (sans commentaire) affiche/emploie : « <b>Une séance est ouverte en mode test.</b> · Désactiver le mode test » | — |
| `m8LireOuHub` | chemin | 222 o | la lecture d'un chemin du hub pour les lecteurs qui faisaient leur fetch eux-mêmes : en mode test, l'arbre recomposé ; sinon le hub, inchangé | loadPublished, tabLibellesCharger |
| `m8RendreIndicateursTest` | — | 474 o | (sans commentaire) affiche/emploie : « );     pill.innerHTML = on       ?  · ;   }   var dot = document.getElementById( » — touche #tprof-testdot, #tprof-testpill | renderConsoleM8, showProfSection |
| `m8TestOn` | — | 28 o | (sans commentaire ni indice) | _blocModeTest, _corbChapRemettreExec, _corbRestaurerExec, _corbSeanceRemettreExec (+42) |
| `majPastilleVue` | — | 374 o | [C5-3ac2b] ④ la pastille de bascule : visible si l'IDENTITÉ est prof (pas la vue — elle doit rester là en vue élève pour le retour) ; son icône dit la vue. | basculerVue, loginAsProf, restoreSession |
| `manquesAvantDeClore` | restantes | 76 o | (sans commentaire ni indice) | ouvrirFin |
| `marquerModif` | quoi | 285 o | (sans commentaire) affiche/emploie : « at-save dirty · ● modification en cours — pas encore au hub » | ajouterBloc, apresTrame, brancherAtelier, brancherDeclare (+28) |
| `menuA` | m, x, y, items | 502 o | (sans commentaire) affiche/emploie : «  : `<button class= ·  data-a= » | brancherMenus, dr_colMenuLot, menuAtelierDiapo, menuAtelierMur (+4) |
| `menuAtelierDiapo` | i, x, y | 6874 o | (sans commentaire) affiche/emploie : « Cahier de textes (fin d\ · } · H${h}`;   let noteDesc =  » | brancherMenus |
| `menuAtelierMur` | ev | 8027 o | (sans commentaire) affiche/emploie : « #mur .p8-dessin g.p8-n, #mur .p8-dessin .p8-grille tr ·  ? +li.dataset.p.split( » | brancherMenus |
| `menuDiapo` | i, x, y | 2239 o | (sans commentaire) affiche/emploie : «  diapos · 1 diapo » | brancherMenus |
| `miniatures` | v | 2011 o | (sans commentaire) affiche/emploie : « ;     const pgI = m.dataset.pg != null && m.dataset.pg !==  · :scope > .mur » | volet |
| `miseEnFormeLegere` | t | 430 o | (sans commentaire) affiche/emploie : «  + p : p)).replace(/([«])\s*/g,  · ).replace(/\s{2,}/g,  » | validerOral |
| `montrerSuite` | — | 802 o | (sans commentaire) affiche/emploie : «  ·· su.genre ===  · ) return; const E = seance().ecrans; if (su.genre ===  » | — |
| `morph` | a, b | 3338 o | (sans commentaire) affiche/emploie : « image (ou le PDF) de la clé garde l · écrit toujours — mesuré : la diapo d » — ECRIT au hub | poserHtml |
| `moveChapter` | level,chnum,dir | 598 o | (sans commentaire ni indice) | renderChapterCard |
| `moveImageInGallery` | level,chnum,snum,itemId,imgId,dir | 744 o | (sans commentaire ni indice) | — |
| `moveItem` | level,chnum,snum,itemId,dir | 719 o | (sans commentaire ni indice) | renderItem |
| `moveSeance` | level,chnum,snum,dir | 699 o | (sans commentaire ni indice) | renderSeance |
| `narrativiser` | t | 961 o | (E4 · relecteur 1) « et enfin » seulement à la dernière étape (n donné) | recitEtape |
| `nettoyer` | t | 315 o | (sans commentaire) affiche/emploie : « ).replace(/([.!?])\s*\./g,  · ).replace(/\s+([,.])/g,  » | recitHtml0 |
| `notifyConnection` | eleve | 337 o | (sans commentaire) affiche/emploie : « Connexion prof (M. Meney) · Connexion :  » | _loginEleveFound, loginAsProf |
| `notionsTravaillees` | — | 751 o | les diapos d'une activité, par identifiant (a0) | chapitreHtml, ouvrirOral, remobNonTravaillees |
| `nouvelleActivite` | titre | 550 o | (p5) la carte « Ce que la diapo déclare » qui s'écrit | brancherDeclare |
| `now` | — | 87 o | (sans commentaire ni indice) | _applyLinkEcrire, _b2DoSave, _blocBrevet, _corbChapRangerExec (+306) |
| `objetDec` | cle | 627 o | (sans commentaire) affiche/emploie : « Activité  ·  + contenuEntier(E[i])).join( » | dr_travailHeure, ouvrirFin, ouvrirReserve, recitHtml0 (+2) |
| `onInteraction_` | e | 282 o | (sans commentaire) ECRIT au hub | — |
| `onScroll_` | — | 316 o | (sans commentaire ni indice) | startTracking_ |
| `onVisibilityChange_` | — | 192 o | (sans commentaire ni indice) | — |
| `openAdminTool` | tool | 769 o | (sans commentaire) touche #admin-tools-menu | gotoRedaction |
| `openAnalyse` | — | 55 o | (sans commentaire) affiche/emploie : « Analyse logique » | gotoAnalyse |
| `openAtelierItem` | ref,titre,ctxVue | 3982 o | L'OUVERTURE d'un item lié à un document de l'atelier (patron du diaporama). Le rendu est CELUI de l'atelier (atelierPageHTML) : | _openAtelierFromList, openItem |
| `openBB4E` | — | 94 o | (sans commentaire) affiche/emploie : « Brevet Blanc 4e \u2014 R\u00e9\u00e9criture » | showReecritureList |
| `openCreateClassModal` | — | 398 o | (sans commentaire) affiche/emploie : « ;   document.getElementById( · ;   document.getElementById( » — touche #class-modal, #class-modal-annee, #class-modal-niveau | _profSectionClasses, eliModaleClasse |
| `openDicteeById` | id | 90 o | (sans commentaire) affiche/emploie : « Dictée coévaluée » | _openDicteeFromList, openItem |
| `openDoc` | chapitre,docName,typeDoc,url | 435 o | M8-IDENTITÉ (I2) | — |
| `openEvalConn` | — | 83 o | (sans commentaire) affiche/emploie : « \u00c9valuation des connaissances » | gotoEvalConn |
| `openItem` | level,chnum,snum,itemId | 3660 o | (sans commentaire) affiche/emploie : « );return;}   if(item.kind=== · élève, rien de nouveau — l » | dr_recitOuvrirItem, renderItem, renderZoneAutonomie |
| `openLevel` | code,label,color | 1359 o | (sans commentaire) touche #bnav-level, #dictee-link, #hero-timer | _profSectionArchi, atVoirPanneau |
| `openLinkModal` | level,chnum,snum,itemId | 2897 o | (sans commentaire) affiche/emploie : « Lier :  · );   document.getElementById( » — touche #link-modal, #link-modal-, #link-modal-current | atEditerChapitreRendre, ed2Papier, linkItem |
| `openMesDictees` | — | 84 o | porte de l'outil, patron openMesDictees | showDicteeList |
| `openMesReecritures` | — | 61 o | (sans commentaire) affiche/emploie : « Mes réécritures » | showReecritureList |
| `openProfPanel` | — | 244 o | (sans commentaire) touche #tprof-overlay | atelierFermer |
| `openReecriture` | id,title | 98 o | M8-IDENTITÉ (I2) : le site navigue dans le CONTENU — les corrections nominatives s'atteignent par l'identité, dans l'app | _openReecritureFromList, openItem |
| `openViewer` | title,url | 1717 o | [LOT7-①] associateBigFile retirée (code mort, ancien script) — voir rapport. | _openAnalyseFromList, _openAtelierFromList, _openCorrectionDicteeFromList, _openQcmFromList (+11) |
| `ordDe` | o,repli | 124 o | (sans commentaire ni indice) | _corbSeanceRemettre, atAdresseLisible, atDupliquerChapitre, atRendreChapitres (+13) |
| `ordNormaliserNiveau` | level,cb | 619 o | ④ la normalisation SILENCIEUSE d'un niveau : chapitres, puis séances de chaque chapitre, puis items de chaque séance. Aucun bouton (décision de Paul), aucun message : | loadPublished |
| `ordPaires` | coll | 400 o | les paires {k:clé RÉELLE, o:objet} triées par ORDRE ; à égalité (données abîmées), la clé départage — l'affichage reste stable, jamais aléatoire. | _corbSeanceRemettre, atChapFiches, atSeanceFiches, atSeances (+16) |
| `ordResserrer` | coll,basePath,cb | 373 o | ③ le resserrement : 1, 2, 3… sans trou, dans l'ordre OÙ LES CHOSES SONT DÉJÀ. Écritures FINES (un chemin par `ordre`), jamais de nœud entier ; idempotent : | atSeancePartir, deleteItem, edDeplacerVersSeanceFaire, edInsererSeanceAvant (+1) |
| `ordSuivant` | coll | 100 o | (sans commentaire ni indice) | _corbChapRemettreExec, addChapter, addSeance, chCalculerEcritures (+3) |
| `ordreHeure` | h | 195 o | (sans commentaire) affiche/emploie : « ordre d » | activitesDeLHeure, aller, allerAuCahier, allerSuivante (+39) |
| `ordreHeureCalc` | h | 168 o | (sans commentaire) affiche/emploie : « ); return o0.filter(i => E[i].role !==  » | dr_atRang, dr_ordreOuverture, ordreHeure |
| `ordreHeureCalc0` | h | 1783 o | (sans commentaire) affiche/emploie : «  ·· e.role ===  · ) return false; if (e.role ===  » | dr_filDe, ordreHeureCalc |
| `ouOnEnEst` | — | 3041 o | (sans commentaire) affiche/emploie : « heure dépasse de ${debord} min` :  ·  faite » | dr_tout, tick |
| `ouTexte` | di | 269 o | (sans commentaire) affiche/emploie : « ; const q = e.blocs.find(b => b.t ===  · ).trim(); return e.act +  » | histoire, partAjoute |
| `ouvrirARegler` | — | 6114 o | (sans commentaire) affiche/emploie : « ); z.className =  ·  title= » | — |
| `ouvrirComm` | eid | 270 o | commentaires (par classe, sur la diapo) | menuDiapo |
| `ouvrirConsoleM8` | — | 197 o | (sans commentaire) affiche/emploie : « ;   if(el.style.display ===  » — touche #m8-console | — |
| `ouvrirDocs` | — | 1027 o | maquette p8-5g, lignes 1435-1448 | dr_docsPanneau |
| `ouvrirFiche` | bi | 505 o | (sans commentaire) affiche/emploie : « un coup */ journal( · , { si: S.si, di: S.di, bi, titre: String(b.txt ··  » | — |
| `ouvrirFin` | cloture | 12836 o | (sans commentaire) affiche/emploie : « ).parentElement === document.getElementById( · ) && document.getElementById( » — touche #ecran-fin, #fin | brancherFin, dr_cahierBouton, dr_cahierBrancher, dr_cahierGarde (+13) |
| `ouvrirNotion` | eid | 311 o | (sans commentaire) affiche/emploie : « ); f.style.left =  · ; f.style.top =  » | menuDiapo |
| `ouvrirOral` | prerempli | 6803 o | (sans commentaire) affiche/emploie : « Cet oral : ·  name= » | ouOnEnEst |
| `ouvrirOuverture` | — | 7486 o | (sans commentaire) affiche/emploie : « ).parentElement !== $( · ouverture annonce l » | brancherFaisceau, dr_lancerNeuf, dr_ouvRelRetourPoser, dr_reactRetour |
| `ouvrirOverlayRegles` | ts | 1974 o | (sans commentaire) affiche/emploie : « appel. */   if(!document.body.classList.contains( · )) return;   if(document.getElementById( » — touche #m8-regles-overlay | _blocRegles, verifierAlerteRegles |
| `ouvrirPalette` | — | 4734 o | (sans commentaire) affiche/emploie : « <div class= · ><input id= » | — |
| `ouvrirPart` | ini | 3067 o | (sans commentaire) affiche/emploie : « élève de l · )) DR_CL.vifMotif = null; partEleve = ini; const p = $( » | corrigePart, participation |
| `ouvrirReserve` | — | 1287 o | (sans commentaire) affiche/emploie : « ); f.style.left =  · ; f.style.top =  » | — |
| `pad` | n | 30 o | (sans commentaire ni indice) | _renderIntentTimer, updateTimers |
| `pageDeSuivi` | et, els, pages | 2332 o | (sans commentaire ni indice) | dr_paginerReference, paginer |
| `pageMain` | d | 179 o | (p8-5h, 2) la vignette d'une page va à cette page — un « click » sans appui (clavier, script) passe ici | dr_filPas |
| `pagePrecedente` | — | 315 o | E1 (§12.44, 4b.4) : la clé vérifiée pour de vrai, fichier par fichier, sur l'appareil qui projette — avant : S.cle fixé à « portable » | revoiler |
| `paginer` | mur, et | 4802 o | (sans commentaire) affiche/emploie : « ); if (!corps) { if (page) page.textContent =  · ).forEach(l => l.classList.remove( » | rendre |
| `palier0` | k | 808 o | (sans commentaire) affiche/emploie : « autre ne s · ouvre par l » — touche #f-clore | dr_palier |
| `papierHtml` | h | 2232 o | (sans commentaire) affiche/emploie : « h2, p.sous, .ed-suite-t, button, .rv, .dr-pour-paul · .dr-recit-tete p.cadre » | dr_papierPreparer, relecture |
| `parseEleves` | txt | 112 o | clé-élève canonique : fournie par le socle MJPC-CORE | _importEleves |
| `partAjoute` | ini, type, note | 423 o | (sans commentaire ni indice) | dr_tcGeste, ouvrirPalette, posePart |
| `partRetire` | ini, id | 209 o | (sans commentaire ni indice) | corrigePart, dr_tcGeste, ouvrirPalette, ouvrirPart (+1) |
| `participation` | — | 1893 o | (sans commentaire) affiche/emploie : «  + (o.genre ===  ·  + o.texte.slice(0, 50) +  » | annulerDerniere, brancherMenus, corrigePart, dr_absentsDeLaCase (+8) |
| `participeDe` | v | 192 o | (sans commentaire ni indice) | eleveDitJe, recit, recitEtape |
| `passeHtml` | fin, h | 10003 o | (sans commentaire) affiche/emploie : «  && !(x.type ===  ·  && /^rep/.test(String(x.m)) && JH.some(y => y.type ===  » | relecture |
| `passerEnHeure` | h | 918 o | (sans commentaire) affiche/emploie : «  ne change pas d\ · Diapo passée en H » | brancherDeclare |
| `pasteIntoItem` | level,chnum,snum,itemId | 88 o | Paste depuis presse-papier (image capturée) | renderItem |
| `pasteIntoSeance` | level,chnum,snum | 77 o | (sans commentaire ni indice) | renderSeance |
| `peindreComm` | — | 335 o | (sans commentaire) affiche/emploie : « ><div class= · >${new Date(c.t).toLocaleDateString( » | ouvrirComm |
| `peindreNotes` | — | 869 o | (sans commentaire) affiche/emploie : « ligne ${n.versee ?  · ><span class= » | annulerDerniere, basculerNotes |
| `peindreNotion` | q | 1455 o | (sans commentaire) affiche/emploie : « ).toLowerCase().includes(q) ·· (n.eleve ··  · ).toLowerCase().includes(q) ·· (f.prof ··  » | ouvrirNotion |
| `personne` | t | 88 o | (E4 · relecteur neuf du site) « devant vous » → « devant on » : après une préposition, « vous » est la classe, « nous » | dr_seCite, eleveDitJe, eliApercuHtml, recit (+1) |
| `posePart` | type | 139 o | (sans commentaire ni indice) | ouvrirPart |
| `poserBarreBloc` | conteneur, b | 1921 o | (sans commentaire) affiche/emploie : « ); mur.querySelectorAll( · ); barre.className =  » | brancherAtelier, p85fSuivreFrappe |
| `poserColonnes` | — | 253 o | (sans commentaire) affiche/emploie : « ); c.style.setProperty( · , (S.sansGauche ? 0 : S.lg) +  » | dr_tirer, ouvrirFin, revenirAuCours |
| `poserHtml` | el, h | 380 o | (sans commentaire ni indice) | dr_ouvertureLegere, dr_tout, ouOnEnEst, ouvrirFin (+9) |
| `poserVersion` | h, html | 240 o | (sans commentaire ni indice) | basculerRecit, brancherFin, recitHtml0, reprendreSuite |
| `pousser` | et | 4456 o | (sans commentaire) affiche/emploie : « atelier ne pousse rien au tableau, n · écran en clair pour l » | atP2NotesParagraphes, brancherFin, dr_decompteLancer, dr_frappeReponse (+6) |
| `prenom` | ...a | 27 o | (sans commentaire ni indice) | — |
| `preparerCahier` | — | 1090 o | (sans commentaire) affiche/emploie : « ); if (i == null) return; /* E1 (§12.29-3, S3) : l · ); S.gel = etatComplet(); document.body.classList.add( » | dr_cahierBouton |
| `presents` | ...a | 29 o | (sans commentaire ni indice) | — |
| `proposerRemob` | — | 608 o | (sans commentaire) affiche/emploie : « Remobilise, proposition par défaut :  » | — |
| `publierManifeste` | db | 295 o | 8. Manifeste (vue projetée, ADDITIVE) Les constantes en dur dans l'app restent la source de vérité ; le manifeste n'est qu'une photographie publiée pour MJPC. Incapable de diverger : | — |
| `publierManifesteREST` | — | 420 o | (sans commentaire) ECRIT au hub | loginAsProf |
| `publishBB4E` | — | 34 o | (sans commentaire ni indice) | showReecritureList |
| `quiAParticipe` | — | 422 o | (sans commentaire ni indice) | basculerQui, dr_sesPoserAutour, dr_tabVeiller, dr_versMur |
| `recit` | t | 1853 o | (sans commentaire) affiche/emploie : « ); d.innerHTML=String(t·· · );   var s=d.textContent.trim(); if(!s)return  » | dr_corrigerReponse, recitEtape |
| `recitEtape` | t | 745 o | (sans commentaire) affiche/emploie : « ).replace(/\s+\./g,  » | — |
| `recitHtml` | fin, h, bornes | 1128 o | (sans commentaire) affiche/emploie : « .recit >  · entête, le cadre de l » | dr_enchainer, ouvrirFin, papierHtml, recitHtml0 (+3) |
| `recitHtml0` | fin, h, bornes | 33669 o | (sans commentaire) affiche/emploie : « on a fait aujourd · >${[dr_recitClasseNom(), dr_recitChapitre() +  » | dr_rvPlus, papierHtml, recitHtml, recitPourED0 (+1) |
| `recitPourED` | h | 449 o | (sans commentaire) affiche/emploie : « :scope > p · ) && !x.classList.contains( » | dr_cahierMiniRecit, ouvrirFin |
| `recitPourED0` | h | 471 o | (sans commentaire) affiche/emploie : « :scope > p · ) && !x.classList.contains( » | basculerRecit, dr_contenuPrevuHeure |
| `recitSeanceHtml` | — | 4766 o | (sans commentaire) affiche/emploie : « ); d.innerHTML = brut; const rec = d.querySelector( · ); const moi = rec && rec.classList.contains( » | relecture |
| `redactionAdresse` | id,classe | 217 o | l'adresse de l'app (LIVRAISONS/REDACTION/NOTE.md, « Pour E1 ») : mode=prof, id=<sujet>, classe=<clé>, test=1 en mode test | _openRedactionFromList, openAdminTool, openItem |
| `redactionClasseDuCours` | level | 616 o | la classe du cours, quand le site la connaît : l'heure ouverte (si de ce niveau), sinon la lentille « Je publie pour » ; sinon rien (l'app choisit) | _openRedactionFromList, gotoRedaction, openItem |
| `redactionProf` | — | 152 o | (sans commentaire ni indice) | _openRedactionFromList, gotoRedaction, openItem |
| `reindexer` | — | 863 o | (sans commentaire ni indice) | apresTrame, brancherDeclare, dr_annuler, dr_appliquerHeures (+17) |
| `reinitialiserBrevetDates` | — | 316 o | Réversible par nature : on efface la surcharge, le défaut du code revient. | _blocBrevet |
| `relecture` | — | 4696 o | (sans commentaire) affiche/emploie : « ; hs.forEach(h => { f += `<button class= ·  && S.faceH === h ?  » | basculerRecit, dr_corrigerReponse, dr_creneauApres, dr_relireIci (+5) |
| `remobNonTravaillees` | h | 823 o | (sans commentaire) affiche/emploie : « en réserve · non faite » | brancherFaisceau, chapitreHtml, faisceauHtml, ouvrirOral |
| `renameClass` | slug | 397 o | (sans commentaire) affiche/emploie : « Renommer la classe · Nouveau nom complet de la classe : » — ECRIT au hub | _profSectionClasses |
| `renameImageInGallery` | level,chnum,snum,itemId,imgId | 553 o | E4 (§12.50) : previewImage (l'aperçu d'une image du Drive) retirée | — |
| `renderChapitres` | level | 2725 o | M8-IDENTITÉ (I5) : brute — isPubFor normalise, une seule fois | _applyLinkEcrire, _applyPubCascade, _editerTexteSeanceSansDoc, _renderLensBar (+25) |
| `renderChapterCard` | level,num,ch,dispNum,isAdmin | 2849 o | (sans commentaire) affiche/emploie : « ;   var acts= · ;   if(isAdmin){     acts+= » | renderChapitres |
| `renderConsoleM8` | — | 505 o | M8 — ÉCRAN DE CONSOLE PROF (annonces · brevet · règles · mode test) Fonctions de rendu nommées et linéaires, une par bloc (point 20). Écran PROF : le vocabulaire technique y est celui de Paul. | ecrireAnnonce, ecrireBrevetDate, leverAlerteRegles, m8BasculerModeTest (+6) |
| `renderItem` | level,chnum,snum,itemId,it,subNum,isAdmi | 4591 o | (sans commentaire) affiche/emploie : « ;   if(it.kind=== · ;   var icon=it.icon··(isGallery? » | renderSeance |
| `renderItemListByChapter` | items,onclickFn,bgColor,icon | 1040 o | (sans commentaire) affiche/emploie : « <div class= ·  style= » | gotoAnalyse, gotoEvalConn, gotoRedaction, renderRayons (+2) |
| `renderRayons` | level | 1587 o | (sans commentaire) affiche/emploie : « );   _rayonPoser( · );   _rayonPoser( » | atFeuilleProduitPoser, gotoFiches, itemProduitPoser |
| `renderSeance` | level,chnum,snum,sce,dispNum,isAdmin | 4270 o | (sans commentaire) affiche/emploie : « ;   var acts= · ;   if(isAdmin){     acts+= » | renderChapterCard |
| `renderZoneAutonomie` | — | 2153 o | (sans commentaire) affiche/emploie : « <div class= ·  style= » — touche #autonomie-dyn | switchTab |
| `rendre` | mur, et | 27375 o | (sans commentaire) affiche/emploie : « ) + `<div class= · ><div class= » | apercuOuvrir, atDrJouer, dr_pagesImport, dr_paginerReference (+11) |
| `rendreDroiteAtelier` | — | 1008 o | (sans commentaire) affiche/emploie : « :scope > .at-d · #at-aide .x » | dr_tout, ecrireDansDiapo |
| `renumeroter` | — | 320 o | (sans commentaire ni indice) | — |
| `renvoyerVersMJPC` | motif | 270 o | (sans commentaire) affiche/emploie : «          +(motif? · );   if(typeof window!== » | — |
| `reprendreSuite` | h | 291 o | (sans commentaire) touche #ecran-relecture | brancherFin, recitHtml0 |
| `reprisesPrevuesHtml` | — | 464 o | (sans commentaire) affiche/emploie : « Reprise à l · ouverture de l » | ouOnEnEst |
| `repsJ` | h, di, bi | 269 o | sans réponse manquante : le journal tel quel (une heure ordinaire est inchangée) | recitHtml0, recitSeanceHtml |
| `resetChapitres` | level | 487 o | (sans commentaire) affiche/emploie : « Effacer TOUS les chapitres  · ,     function(){   mjpcDeleteJson(FIREBASE_BASE+ » | renderChapitres |
| `resolveEleves` | roster, saisies | 1138 o | 7. Identification nominative : le portail commun (logique) Toute identification produit des élèves SINGULIERS (clé canonique), que le travail soit individuel ou en groupe. | — |
| `restoreSession` | — | 589 o | (sans commentaire) touche #proto-badge | — |
| `revenirAuCours` | — | 575 o | (sans commentaire) affiche/emploie : « ).style.display =  » | dr_cahierYAller, dr_decompteLancer, dr_montrerCahier0 |
| `revoiler` | — | 1289 o | (sans commentaire) affiche/emploie : «  && S.finVue ===  · avant d » | dr_tcGeste |
| `sanMJPC` | s | 144 o | l'app reconnaît l'élève ou le prof déjà connecté au site MJPC et saute son écran de connexion. Sans session : portail natif inchangé. Bloc versionné, IDENTIQUE dans chaque app. | _eleveFootprint, atCodeDe, edtSlugEleve, elfChargerFleches (+7) |
| `sanitizeChapitres` | chapitres | 982 o | (sans commentaire ni indice) | atChargerChapitres, chsPoser, loadPublished |
| `saveIntent` | id,label,levelClicked | 520 o | (sans commentaire) affiche/emploie : « ,{       method: » — ECRIT au hub | showIntentSurvey |
| `sceDupliquer` | j | 1266 o | [LOT6-②] CRÉÉ — le fondamental « Dupliquer » généralisé aux séances (il existait pour les feuilles et les chapitres). | ctxEntreesSeance |
| `seRangDe` | coll,k | 109 o | E1 (§12.39-3, 13 · 80) : le NUMÉRO AFFICHÉ d'une séance est un rang calculé (sa place dans l'`ordre`, 1, 2, 3… sans trou) — jamais la clé, jamais la valeur brute d'`ordre` | atAdresseLisible, atSeanceFiches, atSeancePartir, dr_rangAffiche (+1) |
| `sendToBackend` | data | 452 o | (sans commentaire ni indice) | trackClose, trackOpen |
| `setAdminLens` | sg | 60 o | (sans commentaire ni indice) | _renderLensBar |
| `showAccueilBg` | — | 350 o | (sans commentaire) touche #bg-accueil, #bg-level, #horizon-accueil | goHome, initHome |
| `showDicteeList` | dictees,level | 1781 o | (sans commentaire) affiche/emploie : « ;var btn=document.getElementById( · );var html= » — touche #tab-btn-dictee, #tab-dictee | gotoDictee |
| `showEmptyTab` | tabId,label | 551 o | (sans commentaire) affiche/emploie : « ;var btn=document.getElementById( · padding:40px 20px;text-align:center » — touche #tab-, #tab-btn- | gotoEtude, gotoImage, gotoRedaction |
| `showIntentSurvey` | levelCode,levelLabel | 1303 o | (sans commentaire) affiche/emploie : « ;   var overlay=document.getElementById( · );   overlay.setAttribute( » — touche #intent-buttons, #intent-overlay, #intent-timer-name | openLevel |
| `showLevelBlockedDialog` | code | 1640 o | (sans commentaire) affiche/emploie : « );   overlay.id= · ;   overlay.style.cssText= » — touche #lbd-close, #level-blocked-overlay | openLevel |
| `showProfSection` | id | 629 o | (sans commentaire) touche #tprof-content | _deleteEleveCls, _doImport, _editerTexteSeanceSansDoc, _exportHub (+29) |
| `showReecritureList` | ree,level | 3436 o | (sans commentaire) affiche/emploie : « ;var btn=document.getElementById( · );var html= » — touche #tab-btn-reecriture, #tab-reecriture | gotoReecriture |
| `showUploadToast` | msg,kind | 303 o | (sans commentaire) affiche/emploie : « ;   if(kind=== » — touche #mjpc-upload-toast | _pasteCommon, _routeFileToTarget, openItem, uploadFileForChapterItem (+1) |
| `simulerJ29` | — | 142 o | Accélérateur de test : pose une date ancienne et déclenche l'overlay tout de suite. Réversible d'un clic (le bouton de levée réarme le compteur). | _blocRegles |
| `sortieEcran` | mur | 288 o | (sans commentaire) affiche/emploie : « .corpsd, .img, .video, .doc » | — |
| `startHeartbeat` | — | 641 o | (sans commentaire ni indice) | _loginEleveFound, loginAsProf, restoreSession |
| `startTracking_` | — | 422 o | (sans commentaire ni indice) | trackOpen |
| `stopTracking_` | — | 322 o | (sans commentaire ni indice) | trackClose |
| `submitCreateClass` | — | 1724 o | (sans commentaire) affiche/emploie : « ){   /* [ELEVE-1 ②] la classe existe : on n · L\u2019ann\u00e9e est obligatoire. » — touche #class-modal-annee, #class-modal-niveau, #class-modal-nom — ECRIT au hub | — |
| `suiteDepuis` | h | 744 o | (sans commentaire) affiche/emploie : « ); d.innerHTML = html; const r = d.querySelector( · ); const ps = r ? Array.from(r.querySelectorAll( » | recitHtml0, reprendreSuite, suiteHtml |
| `suiteHtml` | h | 253 o | (sans commentaire) affiche/emploie : « )} (tu la reprendras dans ta version) :</div>${su}</div>` :  » | recitHtml, recitPourED |
| `suitePourLaClasse` | — | 691 o | (sans commentaire) affiche/emploie : « la suite sur leur diapo ·  }; if (E[suiv].role ===  » | ligneSuite, montrerSuite |
| `supprimerAnnonce` | id | 447 o | Geste destructeur → neutralisé : confirmation qui CITE le texte supprimé. | _blocAnnonces |
| `supprimerBloc` | bi | 949 o | (sans commentaire) affiche/emploie : « ); const faire = () => { if (seule && !fiche) { dr_dire( · ); p8NotesBloc(S.di, bi,  » | menuAtelierMur, poserBarreBloc |
| `supprimerDiapo` | i | 554 o | (sans commentaire) affiche/emploie : «  ne se supprime pas. ·  && x.eid === e.eid); dr_confirmer( » | menuAtelierDiapo |
| `surligne` | htmlTexte, p, et | 1186 o | (sans commentaire) affiche/emploie : « background:${COULEURS[x.couleur] ··  ·  data-coul= » | dr_ouvHtml, rendre |
| `surligner` | couleur | 1126 o | repris de l'ancien, moteur L412 | p8Former |
| `switchTab` | btn,tab | 581 o | (sans commentaire) affiche/emploie : « );hideAllTabs();   if(tab=== · &&typeof gotoFiches=== » — touche #tab- | applyPublished |
| `t5` | — | 20 o | (sans commentaire ni indice) | — |
| `tabLibelle` | tabId | 164 o | (sans commentaire ni indice) | — |
| `tabLibellePoser` | tabId,valeur | 357 o | (sans commentaire) affiche/emploie : « ).trim();   _sitePut( · +tabId,v··null,function(ok){     if(!ok){alert( » — hub /site/libelles/onglets/ | _profSectionArchi |
| `tabLibellesAppliquer` | — | 274 o | les boutons d'onglets portent le libellé courant (le texte seul — l'icône reste) | tabLibellePoser |
| `tabLibellesCharger` | cb | 277 o | (sans commentaire) hub /site/libelles/onglets | — |
| `taxoBasculer` | idNotion | 856 o | (sans commentaire) affiche/emploie : « D\u00e9sactiver la notion · D\u00e9sactiver \u00ab <b> » | _taxoLigneNotion |
| `taxoCharger` | cb | 149 o | Lecture : toujours l'état FRAIS. En mode test, le magasin s'amorce une fois par une lecture PURE du hub (GET, aucune écriture) : on édite alors une COPIE réelle qui s'évapore en sortant du mode test. | _taxoGesteBasculer, _taxoGesteCreer, _taxoGesteEditer, _taxoGesteFamille (+3) |
| `taxoCreerAnnuler` | — | 42 o | (sans commentaire ni indice) | _taxoFormCreation |
| `taxoCreerEnregistrer` | idFam | 260 o | (sans commentaire ni indice) | _taxoFormCreation |
| `taxoCreerOuvrir` | idFam | 101 o | (sans commentaire ni indice) | _taxoLigneFamille, taxoNotionOuvrir |
| `taxoEditerAnnuler` | — | 38 o | (sans commentaire ni indice) | _taxoFormEdition |
| `taxoEditerEnregistrer` | idNotion | 260 o | (sans commentaire ni indice) | _taxoFormEdition |
| `taxoEditerOuvrir` | idNotion | 115 o | (sans commentaire ni indice) | _taxoLigneNotion |
| `taxoFamilleCreer` | — | 505 o | (sans commentaire) affiche/emploie : « ; };   _taxoGesteFamille(+di, { libelleProf: lire( · ), libelleEleve: lire( » — touche #m8tx-af-dom | _taxoOutilsHtml |
| `taxoHtml` | set | 1136 o | (sans commentaire) affiche/emploie : « ><label><input type= ·  data-grp= » | ouvrirFin |
| `taxoImporterEcrire` | — | 471 o | (sans commentaire) affiche/emploie : « Refusé, rien n’est écrit : » — touche #m8tx-imp-dom | _taxoOutilsHtml |
| `taxoImporterVerifier` | — | 653 o | (sans commentaire) affiche/emploie : « Le fragment est bon : la famille «  ·  + v.famille.id +  » — touche #m8tx-imp-zone | _taxoOutilsHtml |
| `taxoNotionOuvrir` | — | 311 o | (sans commentaire) touche #m8tx-an-fam | _taxoOutilsHtml |
| `taxoOutil` | quoi | 119 o | l'Atelier relit le référentiel : la notion importée se déclare tout de suite | _taxoOutilsHtml |
| `taxoOuvrirEditeur` | — | 131 o | (sans commentaire ni indice) | _blocTaxonomie |
| `taxoRafraichir` | force | 371 o | (sans commentaire) affiche/emploie : « <p class= · >Chargement du référentiel\u2026</p> » — touche #m8tx-editeur | _blocTaxonomie, taxoBasculer, taxoCreerEnregistrer, taxoEditerEnregistrer (+3) |
| `taxoRender` | — | 135 o | (sans commentaire) touche #m8tx-editeur | taxoCreerAnnuler, taxoCreerOuvrir, taxoEditerAnnuler, taxoImporterVerifier (+4) |
| `taxoToggleDom` | idDom | 98 o | (sans commentaire ni indice) | _taxoLigneDomaine |
| `taxoToggleFam` | idFam | 98 o | (sans commentaire ni indice) | _taxoLigneFamille |
| `temoin` | — | 84 o | (sans commentaire) affiche/emploie : « ❄ tableau gelé » | dr_tout |
| `tempsActivite` | a | 447 o | (c) la durée d'une activité pour cette heure : la trame, ou ce que Paul a changé (la copie de classe) | etatWorktrack, ouvrirOral, troisTemps |
| `tempsActiviteH` | a, h | 398 o | (E4 · relecteur continu B3) x.mur seulement pour un journal sans aucun lancement : une diapo montrée avant de lancer faisait une « heure 1 » fantôme | chapitreHtml |
| `tempsActiviteSec` | a | 354 o | (sans commentaire ni indice) | dr_avanceActivites, etatWorktrack |
| `tempsDe` | ms, h | 179 o | (sans commentaire ni indice) | troisTemps |
| `texteTravail` | — | 1811 o | (sans commentaire) affiche/emploie : « Apprendre :  · );   if (String(S.travail.libre ··  » | controleCahier, dr_relIaTexte, ouvrirFin, recitHtml0 (+1) |
| `texteTravailED` | — | 106 o | (sans commentaire ni indice) | brancherChapitre, chapitreHtml, dr_cahierMini, dr_paquetHeure (+3) |
| `tick` | — | 2639 o | 6.3 : le repère de la fin d'heure = la fin moins les cinq minutes réservées au cahier de textes | ouvrirOral |
| `toast` | msg | 501 o | (p3) l'atelier : les gestes sur la trame, tous par identité | brancherAtelier, couperDiapoIci, deplacerDiapo, devoiler (+30) |
| `toggleAdminTools` | — | 74 o | (sans commentaire) touche #admin-tools-menu | — |
| `toggleAutonomie` | level,chnum,snum,itemId | 372 o | M12 · ZONE AUTONOMIE (S5, périmètre D) — le marqueur se pose côté prof, la vue se lit côté élève. Un item marqué `autonomie:true` est RASSEMBLÉ dans la zone, quel que soit son chapitre d'origine. | renderItem |
| `toggleChapter` | header | 362 o | (sans commentaire) affiche/emploie : « );var card=header.closest( · );if(card){var chId=card.getAttribute( » | renderChapterCard, renderZoneAutonomie |
| `togglePublishChapterAll` | level, num | 109 o | (sans commentaire ni indice) | _pubCtrlToutes |
| `togglePublishChapterCls` | level,num,slug | 113 o | (sans commentaire ni indice) | _pubCtrl |
| `togglePublishExtra` | level,extraId | 335 o | (sans commentaire) affiche/emploie : « Publication des rubriques  » — ECRIT au hub | publishBB4E |
| `togglePublishItemAll` | level, chnum, snum, itemId | 219 o | (sans commentaire ni indice) | _pubCtrlToutes, edPublierItem |
| `togglePublishItemCls` | level,chnum,snum,itemId,slug | 217 o | (sans commentaire ni indice) | _pubCtrl, edPublierClasse |
| `togglePublishSeanceAll` | level, chnum, snum | 158 o | (sans commentaire ni indice) | _pubCtrlToutes |
| `togglePublishSeanceCls` | level,chnum,snum,slug | 160 o | (sans commentaire ni indice) | _pubCtrl |
| `togglePublishTab` | level,tabId | 512 o | (sans commentaire) affiche/emploie : « Publication des onglets  » — ECRIT au hub | applyPublished |
| `toggleSeanceOpen` | h,key | 166 o | (sans commentaire ni indice) | renderSeance |
| `tout` | — | 21 o | (sans commentaire ni indice) | _profSectionEleves, brancherAjout, chsRelireArbre, dr_invRetirerDiapos (+4) |
| `trackClose` | — | 368 o | (sans commentaire ni indice) | closeViewer, goHome, trackOpen |
| `trackLogin` | nom,prenom,niveau | 471 o | (sans commentaire) affiche/emploie : « Erreur réseau. Réessaie. » | — |
| `trackOpen` | chapitre,doc,type_doc | 440 o | (sans commentaire ni indice) | openDoc |
| `trackScore` | s | 24 o | (sans commentaire ni indice) | — |
| `triggerHeartbeat` | el | 147 o | (sans commentaire ni indice) | updateTimers |
| `troisTemps` | html, h, fin, depuis | 8304 o | (sans commentaire) affiche/emploie : « y rattachent */   const d = document.createElement( · ); d.innerHTML = html; const rec = d.querySelector( » | papierHtml, recitHtml, recitPourED0, suiteDepuis |
| `uidMigrerNiveau` | level | 643 o | [C5-UID] ② LA MIGRATION, silencieuse et une seule fois : tout objet sans `uid` en reçoit un. | ordNormaliserNiveau |
| `uidNeuf` | prefixe | 122 o | [C5-UID] — TOUT OBJET RÉFÉRENÇABLE PORTE UNE IDENTITÉ QUI NE CHANGE JAMAIS. Sa place, son nom, son rang et sa date ne sont que des ATTRIBUTS. Défaut mesuré le 08/08 : | _corbChapRangerExec, addChapter, addSeance, atChapPartir (+8) |
| `uidRenouveler` | ch | 369 o | [C5-UID] ① une COPIE n'est pas l'original : elle reçoit des identités NEUVES à tous les étages. Recopier l'uid ferait pointer les références de l'un sur l'autre. | atDupliquerChapitre |
| `uidResoudre` | coll,uid,rang | 525 o | le couple (uid, rang) résolu en UNE lecture : l'uid gagne, le rang est le repli. | atAdresseCles, atAdresseLisible |
| `uidTrouver` | coll,uid | 250 o | la lecture : par IDENTITÉ d'abord, par rang seulement si l'uid manque — les objets anciens (et les feuilles adressées au rang) continuent de fonctionner. | uidResoudre |
| `unarchiveClass` | slug | 240 o | (sans commentaire) affiche/emploie : « D\u00e9sarchivage de la classe \u00ab  » — ECRIT au hub | _profSectionClasses |
| `updatePresence` | — | 900 o | (sans commentaire) affiche/emploie : « ,     classe:TRACK.eleve.classe·· · ,     niveau:TRACK.eleve.niveau·· » — ECRIT au hub | openItem, startHeartbeat |
| `updateTimers` | — | 488 o | (sans commentaire) affiche/emploie : « ].forEach(function(k){var el=document.getElementById( » — touche #cd-, #cd-s, #lc- | ecrireBrevetDate, openLevel, reinitialiserBrevetDates |
| `uploadFileForChapterItem` | file,level,chnum,snum,itemId | 926 o | (sans commentaire) affiche/emploie : « ⚠ Item introuvable · );return;}   if(item.ref){showUploadToast( » | _routeFileToTarget, pasteIntoItem |
| `uploadFileForNewItem` | file,level,chnum,snum | 1402 o | (sans commentaire) affiche/emploie : « ⏳ Dépôt en ligne… · ).toLowerCase();     var newItem={kind: » | _routeFileToTarget, pasteIntoSeance |
| `validerEleveMJPC` | session, classesData | 362 o | (sans commentaire ni indice) | — |
| `validerOral` | — | 2092 o | (sans commentaire) affiche/emploie : « #oral input[name= · #oral input[data-n]:checked » | — |
| `verifierAlerteRegles` | — | 382 o | (sans commentaire) hub /site/config/dernierControleRegles | _atterrirProf, loginAsProf, ouvrirOverlayRegles, simulerJ29 |
| `versionsDe` | h | 1164 o | (sans commentaire ni indice) | brancherFin, poserVersion, recitHtml0 |
| `videoAtteignable` | — | 169 o | (sans commentaire) affiche/emploie : «  && typeof dr_cleVoit ===  » | alerteVideo, videoSuivant |
| `videoHtml` | b, et | 678 o | (sans commentaire) affiche/emploie : « ><div class= · ><span data-p= » | rendre |
| `videoPrecedent` | — | 230 o | (sans commentaire ni indice) | revoiler |
| `videoSuivant` | — | 562 o | (sans commentaire ni indice) | devoiler |
| `vifDernier` | ini, id | 554 o | (sans commentaire) affiche/emploie : « posé : <b> · </b> <span id= » | partAjoute |
| `voir` | v | 1930 o | relecture : le récit, et ce qui s'est passé | arreterRepetition, dr_apresCloture, dr_enchRepetition, dr_imageAdresse (+10) |
| `volet` | — | 5588 o | (sans commentaire) affiche/emploie : « après) */ const v0 = $( · heure relue ; chacune garde son numéro dans l » | dr_enchVoletRendre, dr_voletApres, dr_voletRelu |
| `voletAtelier` | — | 3615 o | (sans commentaire) affiche/emploie : « ; }; let h = `<div class= · , { weekday:  » | dr_tout |
| `vuJ` | h, di | 216 o | (sans commentaire ni indice) | dejaVuAvant, ouvrirOral, passeHtml, recitHtml0 (+2) |
| `vueDroite` | et | 2671 o | (sans commentaire) affiche/emploie : « ; let inner = boite.querySelector( · ); if (!inner) { inner = document.createElement( » | brancherFin, dr_tout |


## DIVERS — utilitaires internes

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `_activerProfilTest` | slug | 1196 o | (sans commentaire) affiche/emploie : « \u00c9l\u00e8ve test · \ud83d\udc41 TEST » — touche #page-home, #page-validation, #proto-badge | _profSectionProfilTest |
| `_allCodesTaken` | — | 614 o | M-SÉCU-3 : les codes pris se lisent en DÉCHIFFRANT (la clé est déjà exigée pour générer). | _resetAllCodesClasse |
| `_analyzeNode` | key,v | 1374 o | (sans commentaire) affiche/emploie : « formes multiples ( · +arr.map(function(f){return f.form+ » | _buildDiagnostic |
| `_anneeScolaire` | — | 89 o | ===== CORBEILLE — 2e ceinture d'archive, dans le hub (Phase 2, lot 1) ===== Doctrine : AUCUNE destruction sans archive. 1re ceinture = fichier local (flux _b2Save, déjà obligatoire) ; | _b2DoSave, _corbeillePut, _purgeDryRun, atSupprimerDoc (+3) |
| `_annoncesTriees` | o | 153 o | (sans commentaire ni indice) | _blocAnnonces |
| `_apercuOngletVide` | level,tabId | 1610 o | PUBLIER UN ONGLET VIDE : PRÉVENU, PAS BLOQUÉ (Paul, 31/07) Constat de Paul à sa recette : un onglet publié sans travaux envoie l'élève sur un écran vide, et rien ne l'en avertit au moment où il publie. | togglePublishTab |
| `_applyLinkEcrire` | ctx,item,newSource,newRef,newKind,tracer | 1482 o | (sans commentaire) affiche/emploie : « });   }   var anc=tracer?{source:item.source·· · trace du remplac\u00e9 » — ECRIT au hub | applyLinkChanges |
| `_applyPubCascade` | level,chnum,snum,itemId,slug,nv | 3119 o | (sans commentaire) affiche/emploie : « +p});});  mjpcLot(lot,(nv? » — ECRIT au hub | _togglePubNiveau, togglePublishChapterCls, togglePublishItemCls, togglePublishSeanceCls |
| `_atterrirProf` | — | 569 o | (sans commentaire) affiche/emploie : « ].forEach(function(lvl){var card=document.querySelector( » — touche #page-home, #page-validation | — |
| `_b2BuildExtract` | list,sansPrive | 742 o | (sans commentaire ni indice) | _b2DoSave, _b2Exec |
| `_b2Check` | — | 1512 o | (sans commentaire) affiche/emploie : « ;}),hasTr=fp.some(function(x){return x.fam=== · ;});     var tags=(hasNc? » | _b2RenderPick, _b2Save |
| `_b2ClassRebuild` | node,removeSet | 429 o | (sans commentaire ni indice) | _b2ExecReel |
| `_b2Confirm` | savedName | 1214 o | (sans commentaire) affiche/emploie : « <div class= · >✓ Enregistré :  » — touche #b2cf, #b2cferr | _b2DoSave |
| `_b2DoSave` | — | 996 o | (sans commentaire) affiche/emploie : « );   }else{obj=_b2.hub;name=_tsName( · Enregistrement annulé » | _b2Save |
| `_b2Eleves` | slug | 67 o | (sans commentaire ni indice) | _b2RenderPick |
| `_b2Exec` | — | 197 o | (sans commentaire ni indice) | _b2Confirm |
| `_b2ExecReel` | list,_cheminCorbeille | 2364 o | (sans commentaire) affiche/emploie : « <div class= · >Effacement en cours sur  » | _b2Exec |
| `_b2GetPath` | root,path | 113 o | (sans commentaire ni indice) | _b2BuildExtract, _b2ExecReel, _purgeExpand, _purgePlan (+2) |
| `_b2Label` | node | 568 o | (sans commentaire) affiche/emploie : « Codes élèves · Corrections de dictées » | _b2Check |
| `_b2Legend` | — | 272 o | (sans commentaire) affiche/emploie : « <div class= · ><span class= » | _b2Check, _b2RenderPick |
| `_b2Open` | — | 380 o | (sans commentaire) affiche/emploie : « <div class= · >Lecture du hub en cours…</div> » | _profSectionConfig |
| `_b2Refresh` | — | 138 o | (sans commentaire) affiche/emploie : «  élève ·  sélectionné » — touche #b2selc | _b2ToggleClass, _b2ToggleIdx |
| `_b2RenderPick` | — | 1308 o | (sans commentaire) affiche/emploie : « <div class= · <div class= » | _b2Check, _b2Open |
| `_b2Save` | — | 755 o | (sans commentaire) affiche/emploie : « <div class= · +(arch     ? » | _b2Check, _b2Confirm, _b2DoSave |
| `_b2SelList` | — | 84 o | (sans commentaire ni indice) | _b2Check, _b2Confirm, _b2DoSave, _b2Exec (+2) |
| `_b2SetPath` | root,path,val | 119 o | (sans commentaire ni indice) | _b2BuildExtract, _purgeSauvegarde |
| `_b2ToggleClass` | cb,ci | 189 o | (sans commentaire) touche #b2e_ | _b2RenderPick |
| `_b2ToggleIdx` | cb,i | 68 o | (sans commentaire ni indice) | _b2RenderPick |
| `_b2Url` | path | 67 o | (sans commentaire ni indice) | _fbDeletePath, _fbPutPath |
| `_blocAnnonces` | o | 2320 o | (sans commentaire) affiche/emploie : « <div class= · ><div class= » | renderConsoleM8 |
| `_blocBrevet` | — | 1164 o | (sans commentaire) affiche/emploie : « <div class= · ><div class= » | renderConsoleM8 |
| `_blocModeTest` | — | 608 o | (sans commentaire) affiche/emploie : « <div class= · Passer en mode test » | — |
| `_blocRegles` | ctrl | 687 o | (sans commentaire) affiche/emploie : « dernier contr\u00f4le le  ·  jours » | renderConsoleM8 |
| `_blocTaxonomie` | — | 604 o | (sans commentaire) affiche/emploie : « <div class= · ><div class= » | renderConsoleM8 |
| `_buildDiagnostic` | data, diff, mode, current | 465 o | (sans commentaire ni indice) | _exportDiagnostic |
| `_chSouche` | t | 154 o | [LOT B \u2463a] LA SOUCHE D'UN TITRE \u2014 le titre normalis\u00e9, priv\u00e9 de ses suffixes de jumeau successifs (\u00ab (proposition) \u00bb, \u00ab (proposition 2) \u00bb\u2026). | chAfficherInventaire |
| `_chargerTextesSite` | cb | 142 o | (sans commentaire) hub /site/textes/seanceSansDoc | — |
| `_classTag` | nom | 72 o | (sans commentaire ni indice) | _pubCtrl |
| `_closeConsoleModal` | — | 80 o | (sans commentaire) touche #console-modal | _exportHub, _importPreview, _modalePrompt, _showConsoleModal |
| `_collapseDescendants` | d | 95 o | (sans commentaire ni indice) | _showConsoleModal |
| `_corbChapInfo` | item | 792 o | (sans commentaire ni indice) | _corbChapLigne, _corbChapRanger, _corbChapRemettre |
| `_corbChapLigne` | id,item,quand | 2540 o | la ligne d'un chapitre dans la corbeille (captures CJ 7-apres-4) | _corbRender |
| `_corbChapOrigine` | I | 347 o | (sans commentaire) affiche/emploie : « )return  · ;   if(I.origine=== » | _corbChapLigne |
| `_corbChapRanger` | id | 1371 o | RANGER : un chapitre parti avant (ses fiches restées dans l'atelier) — la liste cochée, puis ses fiches le rejoignent dans la corbeille | _corbChapLigne |
| `_corbChapRangerExec` | id,item,I,partent,gardees,docs | 1737 o | (sans commentaire) affiche/emploie : « Ranger les fiches · <div class= » | _corbChapRanger |
| `_corbChapRemettre` | id | 3716 o | REMETTRE : le chapitre à sa place (la première place libre si elle est prise), ses fiches dans l'atelier ; rien n'est écrasé | _corbChapLigne |
| `_corbChapRemettreExec` | id,I,item,cle,prise,aPoser,garde,chs | 3412 o | (sans commentaire) affiche/emploie : « <div class= · );       _corbeilleRestaure( » | _corbChapRemettre |
| `_corbCharger` | — | 650 o | (sans commentaire ni indice) | _corbChapRangerExec, _corbChapRemettreExec, _corbRestaurerExec, _corbSeanceRemettreExec |
| `_corbChemin` | c | 49 o | un chemin de la corbeille, sans « / » de tête : l'adresse se forme toujours avec UNE barre (NOTE-CJ 15) | _corbChapInfo, _corbChapRangerExec, _corbChapRemettreExec, _corbPlanRestauration (+2) |
| `_corbExport` | id | 132 o | (sans commentaire ni indice) | _corbChapLigne, _corbRender, _corbSeanceLigne |
| `_corbItem` | id | 326 o | (sans commentaire ni indice) | _corbChapRanger, _corbChapRemettre, _corbExport, _corbRestaurer (+2) |
| `_corbMotifLisible` | m | 653 o | (sans commentaire) affiche/emploie : « Retrait d\u2019un \u00e9l\u00e8ve · Archivage d\u2019\u00e9l\u00e8ves » | _corbRender, _corbVoir |
| `_corbPlanRestauration` | item | 1297 o | Plan de restauration : liste de {chemin, valeur, libelle} — nœuds ENTIERS seulement, sinon null. | _corbRender, _corbRestaurer, _corbVoir |
| `_corbPourquoiPasAuto` | motif | 834 o | retrait-eleve (fragment partiel), archive/suppression-eleves, purge-rentree, legacy : consultation seule | _corbVoir |
| `_corbRender` | — | 3287 o | (sans commentaire) affiche/emploie : « <div class= · >La corbeille est vide.</div> » — touche #corb-zone | _corbChapRanger, _corbCharger |
| `_corbRestaurer` | id | 532 o | (sans commentaire ni indice) | _corbRender |
| `_corbRestaurerConfirme` | id,plan,occupees | 738 o | (sans commentaire) affiche/emploie : « La restauration va \u00e9crire :<br> · \u2022 <code> » | _corbRestaurer |
| `_corbRestaurerExec` | id,plan | 905 o | (sans commentaire) affiche/emploie : « <div class= · >\u00c9chec sur :  » | _corbRestaurerConfirme |
| `_corbSeanceAdresse` | o,I,chK,cleS | 318 o | une adresse de fiche qui visait l'ancienne place (chapitre, clé de séance) suit la nouvelle — le type d'origine gardé (nombre ou texte) | _corbSeanceRemettreExec |
| `_corbSeanceInfo` | item | 968 o | CL (point 1) — LA CORBEILLE DES SÉANCES : la séance et ses fiches ensemble, sous son titre et celui de son chapitre ; | _corbSeanceLigne, _corbSeanceRemettre |
| `_corbSeanceLigne` | id,item,quand | 1772 o | (sans commentaire) affiche/emploie : « Séance «  ·  fiches » | _corbRender |
| `_corbSeanceOrigine` | I | 189 o | (sans commentaire) affiche/emploie : « ✕, dans Structure · ✕, dans l’arborescence » | _corbSeanceLigne |
| `_corbSeanceRemettre` | id | 4011 o | (sans commentaire) affiche/emploie : « <div class= · }]);};   if(!I.niveau··I.cle=== » | _corbSeanceLigne |
| `_corbSeanceRemettreExec` | id,I,item,chK,C,cleS,rang,decale,aPoser, | 3260 o | (sans commentaire) affiche/emploie : « +cleS,val,function(ok){     if(!ok){_showConsoleModal( · <div class= » | _corbSeanceRemettre |
| `_corbVoir` | id | 855 o | (sans commentaire) affiche/emploie : « ;   if(item.__brut)body+= · ;   body+= » | _corbChapLigne, _corbChapRemettre, _corbRender, _corbRestaurer (+2) |
| `_corbeillePuis` | motif,extract,meta,suite | 682 o | Corbeille puis destruction : si la corbeille échoue, l'utilisateur tranche explicitement (le fichier local, lui, est déjà enregistré quand ce chemin est atteint). | _b2Exec, _deleteEleveCls, _orphDelete, _purgeSauvegarde (+2) |
| `_corbeillePut` | motif,extract,meta | 504 o | (sans commentaire) affiche/emploie : « },meta··{}),data:extract··{}};   return _fbPutPath( · +cle,payload).then(function(){return  » | _corbeillePuis |
| `_corbeilleRestaure` | chemin,valeur,cb | 178 o | M12 · CORBEILLE — canal de restauration UNIQUE, respecte le mode test M8 | _corbChapRemettreExec, _corbRestaurerExec, _corbSeanceRemettreExec |
| `_cpArchive` | fiches | 132 o | (sans commentaire ni indice) | secuCpAjouter, secuCpRemplacer, secuCpRetirer |
| `_cpConcordance` | code | 352 o | relit le nœud et confirme qu'une fiche relue concorde avec le code saisi | secuCpAjouter, secuCpRemplacer |
| `_cpDate` | ts | 162 o | (sans commentaire) affiche/emploie : « pos\u00e9 avant ce jour · );}catch(e){return  » | secuCpRafraichir |
| `_cpDouble` | — | 326 o | (sans commentaire) affiche/emploie : « ;   var b=(document.getElementById( · ;   if(!a){_cpMsg( » — touche #cp-c1, #cp-c2 | secuCpAjouter, secuCpRemplacer |
| `_cpFiche` | code | 142 o | (sans commentaire ni indice) | secuCpAjouter, secuCpRemplacer |
| `_cpLireFiches` | — | 81 o | (sans commentaire ni indice) | _cpConcordance, secuCpAjouter, secuCpRafraichir, secuCpRemplacer (+1) |
| `_cpMsg` | t,ok | 106 o | (sans commentaire) touche #cp-msg | _cpDouble, secuCpAjouter, secuCpRemplacer, secuCpRetirer |
| `_deleteEleveCls` | slug,i | 1683 o | (sans commentaire) affiche/emploie : « Retirer un \u00e9l\u00e8ve · Retirer <b> » — ECRIT au hub | _profSectionEleves |
| `_describeHub` | data | 124 o | (sans commentaire ni indice) | _exportHub, _hubDetailHtml, _importPreview |
| `_diffHub` | fileData,current | 275 o | (sans commentaire ni indice) | _importPreview |
| `_dimNode` | node,level | 88 o | (sans commentaire ni indice) | renderChapterCard, renderItem, renderSeance |
| `_doImport` | fileData,current,mode,fname | 985 o | (sans commentaire) affiche/emploie : « Import terminé ( · remplacement total » — ECRIT au hub | _importPreview |
| `_downloadBlob` | text,filename | 263 o | --- Téléchargement : "Enregistrer sous" si dispo (mémorise le dossier), sinon repli --- | _saveJSON |
| `_edCh` | — | 124 o | (sans commentaire ni indice) | ctxEntreesItem, ctxEntreesSeance, ctxSommaireOuvrir, edAjouterItem (+19) |
| `_edLierEcrire` | level,chnum,lignes,apres,silencieux | 1921 o | (sans commentaire) affiche/emploie : « ,l.doc),                 secuEcrire(chemin+ ·  liaison » | chFeuillesEtLiaisons, edLierConfirme |
| `_editerAnnonce` | id | 353 o | (sans commentaire) affiche/emploie : « ;     var s = document.getElementById( · ); if(s) s.value = a.app ··  » — touche #m8-annonce-app, #m8-annonce-id, #m8-annonce-texte | _blocAnnonces |
| `_editerTexteSeanceSansDoc` | — | 699 o | (sans commentaire) affiche/emploie : « Texte des s\u00e9ances sans document » — hub /site/textes/seanceSansDoc | _profSectionAnnonces |
| `_eleveAUnCode` | nom | 70 o | M-SÉCU-5 : après le retrait du clair, deux questions distinctes. _eleveAUnCode : « cet élève a-t-il un code ? » — clair OU chiffré (répare le compteur, la colonne et le bouton « Générer N manquants »). | _profSectionEleves |
| `_eleveClasse` | — | 65 o | (sans commentaire ni indice) | _visiblePourSession, openItem |
| `_eleveCode` | nom | 205 o | (sans commentaire) affiche/emploie : « ;   if(e.code!==undefined&&e.code!==null&&e.code!== » | _findEleveByName, _printCodesClasse |
| `_eleveFootprint` | hub,nom,slug | 4240 o | (sans commentaire) affiche/emploie : « aménagement : supprimés avec l » | _b2BuildExtract, _b2Check, _b2Confirm, _b2ExecReel |
| `_elfChif` | v | 50 o | (sans commentaire ni indice) | elfEnregistrer |
| `_elfDech` | p | 179 o | (sans commentaire ni indice) | elfChargerFleches, elfLire |
| `_elfP2` | n | 25 o | (sans commentaire ni indice) | elfAujourdhui, elfPlusJours, elfPremieresCases |
| `_eliPut` | chemin,v,quoi | 148 o | (sans commentaire) ECRIT au hub | elfEnregistrer, elfSexe, eliChiffrerEnAttente, eliEcrire (+3) |
| `_entryEffectif` | val | 448 o | (sans commentaire) affiche/emploie : «  \u00e9l\u00e9ments » | _pvRow |
| `_entryLabel` | key,val | 377 o | (sans commentaire ni indice) | _pvRow |
| `_estClasseInterne` | slug | 42 o | Classe interne (test d'une app) : slug prefixe par "_" -> jamais comptee comme classe reelle | _profSectionClasses, _profSectionEleves, _profSectionProfilTest, _uniNoms (+6) |
| `_estCodeProf` | c | 455 o | (sans commentaire ni indice) | _genCode4 |
| `_estPublieItem` | it | 137 o | (sans commentaire ni indice) | atEditerChapitreRendre |
| `_exportDiagnostic` | data, diff, mode, current | 358 o | (sans commentaire ni indice) | _importPreview |
| `_exportHub` | — | 875 o | --- EXPORT : aperçu -> Enregistrer sous -> journal --- | _profSectionArchives |
| `_fbDeletePath` | path | 110 o | Suppression Firebase ciblée d'un chemin (REST). Inerte tant que l'écran ne l'appelle pas. | _b2ExecReel, _orphDelete, _purgeExec, eliRestesEnCorbeille |
| `_fbPutPath` | path,data | 177 o | (sans commentaire) ECRIT au hub | _b2ExecReel, _corbeillePut, _corbeilleRestaure |
| `_fbReadAll` | — | 108 o | --- Lecture intégrale du hub (REST) --- | _b2Open, _exportHub, _importHubStart, _orphOpen (+2) |
| `_fbWriteRoot` | data,method | 200 o | (sans commentaire ni indice) | _doImport, _uniExec |
| `_findEleveByName` | full | 375 o | (sans commentaire ni indice) | doLogin |
| `_formSig` | v | 203 o | (sans commentaire) affiche/emploie : « ;   if(Array.isArray(v))return  · +(v.length?typeof v[0]: » | _analyzeNode |
| `_fpScan` | hub,node,subs,nom,fp | 310 o | (sans commentaire ni indice) | _eleveFootprint |
| `_fpScanChamp` | bag,champ,nom,basePath,node,fp | 266 o | Scan par CHAMP : l'élève est porté par une valeur (ex : historiqueLectures/<p_id>.lecteur, journal/<entry>.nom) — la clé, elle, est un identifiant technique. | _eleveFootprint |
| `_genCode4` | taken | 321 o | (sans commentaire ni indice) | _resetAllCodesClasse |
| `_hideTestBanner` | — | 75 o | (sans commentaire) touche #test-banner | _quitterProfilTest |
| `_hubDetailHtml` | data | 507 o | (sans commentaire) affiche/emploie : « <div class= · >Hub vide.</div> » | _corbVoir, _exportHub, _importPreview |
| `_hubNodeInfo` | key,v | 555 o | --- Aperçu détaillé d'un hub (par nœud) --- | _describeHub |
| `_humanSize` | b | 124 o | (sans commentaire) affiche/emploie : « ;if(b<1048576)return Math.round(b/1024)+ · ;return (b/1048576).toFixed(1).replace( » | _b2DoSave, _corbRender, _doImport, _exportDiagnostic (+5) |
| `_idBlocks` | x | 121 o | ===== BRIQUE 2 — détection d'identité élève (matching tolérant multi-formes) ===== Le même élève est écrit différemment selon les nœuds (NOM Prénom / nom_prenom / NOM_Prénom / Prénom_NOM / {classe}__s | _idSkeleton |
| `_idIsTimestampKey` | k | 41 o | (sans commentaire ni indice) | _idMatch |
| `_idMatch` | key,nom | 218 o | (sans commentaire ni indice) | _eleveFootprint, _fpScan, _fpScanChamp |
| `_idSkeleton` | x | 46 o | (sans commentaire ni indice) | _idMatch |
| `_idStripClassPrefix` | k | 76 o | clé horodatée (snapshot) -> pas un élève | _idMatch |
| `_idVariants` | nom | 500 o | "4e_banksy__NOM_Prénom" -> "NOM_Prénom" | _idMatch |
| `_importEleves` | slug | 745 o | (sans commentaire) affiche/emploie : « Colle au moins un nom. · Ces \u00e9l\u00e8ves sont d\u00e9j\u00e0 pr\u00e9sents. » — touche #el-import-ta — ECRIT au hub | _profSectionEleves |
| `_importHubStart` | — | 680 o | --- IMPORT : choix fichier -> aperçu/diff -> archive auto -> écriture --- | _profSectionConfig |
| `_importPreview` | fileData,current,fname | 1918 o | (sans commentaire) affiche/emploie : « <div class= · <div class= » | _importHubStart |
| `_initOutilsProf` | — | 221 o | (sans commentaire ni indice) | _atterrirProf, basculerVue, loginAsProf |
| `_intentClearAnim` | — | 116 o | (sans commentaire ni indice) | _intentTeardown, showIntentSurvey |
| `_intentTeardown` | — | 195 o | (sans commentaire) affiche/emploie : « );var v=document.getElementById( » — touche #intent-overlay, #intent-timer-val | closeIntentSurvey, saveIntent |
| `_isImage` | file | 189 o | (sans commentaire ni indice) | — |
| `_isPubAny` | node,level | 158 o | (sans commentaire ni indice) | _dimNode, _visiblePourSession |
| `_isoJour` | d | 120 o | (sans commentaire) affiche/emploie : « )+n; };   return d.getFullYear()+ » | _blocBrevet |
| `_itemDeposeEcrire` | level,chnum,snum,itemId,obj | 355 o | (sans commentaire ni indice) | uploadFileForChapterItem |
| `_joursDepuis` | ts | 52 o | (sans commentaire ni indice) | _blocRegles, ouvrirOverlayRegles, verifierAlerteRegles |
| `_kindLabel` | k | 115 o | (sans commentaire) affiche/emploie : « Archive (avant import) » | _profSectionArchives |
| `_leafStr` | v | 53 o | (sans commentaire ni indice) | _pvChildrenHtml, _pvRow |
| `_ligneDriveExiste` | ref | 393 o | EX (13·88) : vrai si une ligne source:'drive' de ce ref existe déjà dans les chapitres chargés (lecture seule, aucune écriture) | _openAtelierFromList |
| `_lireVueEnvers` | — | 106 o | (sans commentaire ni indice) | loginAsProf, restoreSession |
| `_logBackup` | entry | 156 o | (sans commentaire ni indice) | _b2DoSave, _doImport, _exportDiagnostic, _exportHub (+1) |
| `_loginEleveFound` | found,status | 1116 o | (sans commentaire) affiche/emploie : « Bienvenue,  · );if(typeof initHome=== » — touche #page-home, #page-validation | doLogin |
| `_lvlClasses` | level | 269 o | (sans commentaire ni indice) | _isPubAny, _pubCtrl, _pubCtrlToutes, _pubEtatNiveau (+8) |
| `_m8Superposer` | racine,val | 978 o | [ELEVE-1 ① — complément : dette préexistante rencontrée au banc] EN MODE TEST, CE QUI A ÉTÉ ÉCRIT AU MAGASIN SE SUPERPOSE À LA LECTURE DU VRAI HUB. Mesuré le 01/10 : | eliChargerSources, loadClasses, loadCodes |
| `_markPub` | node,cls,nv | 288 o | (sans commentaire ni indice) | _applyPubCascade, uploadFileForChapterItem |
| `_memoriserBrevetDefaut` | — | 159 o | (sans commentaire ni indice) | chargerBrevetDates |
| `_memoriserVueEnvers` | — | 78 o | (sans commentaire ni indice) | basculerVue |
| `_mjpcB64` | buf | 104 o | (sans commentaire ni indice) | mjpcChiffrer |
| `_mjpcDeB64` | s | 100 o | (sans commentaire ni indice) | mjpcDechiffrer |
| `_mjpcHex` | buf | 106 o | (sans commentaire) affiche/emploie : « ;for(var i=0;i<a.length;i++)h+=( » | mjpcEmpreinte, mjpcSelAleatoire |
| `_mjpcTxt` | s | 45 o | (sans commentaire ni indice) | mjpcChiffrer, mjpcDeriverCle, mjpcEmpreinte |
| `_modaleConfirme` | titre,corpsHtml,cbOui,motConfirmation | 1012 o | (sans commentaire) affiche/emploie : « <div class= · ;   if(motConfirmation){     body+= » — touche #cm-confirm-input | _corbRestaurerConfirme, _deleteEleveCls, _resetAllCodesClasse, applyLinkChanges (+15) |
| `_modalePrompt` | titre,label,valeur,cb | 814 o | M12 · MODALES DE SAISIE ET DE CONFIRMATION (charte cm-box, remplaçants des boîtes natives) | _editerTexteSeanceSansDoc, addChapter, addItem, addSeance (+7) |
| `_nextImageId` | images | 374 o | (sans commentaire) affiche/emploie : « +newOrdre;   while(images&&images[imgId])imgId= » | — |
| `_niveauOutils` | level | 168 o | ÉTANCHÉITÉ DES OUTILS ENTRE NIVEAUX (constat Paul 31/07, recette élève réelle). Les CHAPITRES et SÉANCES étaient déjà étanches : `_visiblePourSession` filtre un élève sur SA CLASSE. | applyPublished, showReecritureList |
| `_nodeLabel` | k | 31 o | (sans commentaire ni indice) | _hubNodeInfo, _uniConfirm, _uniRender |
| `_normName` | s | 110 o | (sans commentaire ni indice) | _findEleveByName, _importEleves |
| `_nowStr` | — | 141 o | (sans commentaire ni indice) | _b2DoSave, _corbeillePut, _doImport, _exportDiagnostic (+5) |
| `_openAnalyseFromList` | ref | 167 o | (sans commentaire) affiche/emploie : « Analyse logique » | — |
| `_openAtelierFromList` | ref | 1167 o | (sans commentaire) affiche/emploie : « est pas une feuille :      elle s · issue \u00ab Ouvrir dans un onglet \u00bb      s » | — |
| `_openCorrectionDicteeFromList` | ref,titre | 387 o | E1 (§12.34-6, 13 · 73) : une dictée de la Correction de dictée liée à une séance — l'élève, sa dictée corrigée (dans la visionneuse, comme « Mes dictées corrigées ») ; | openItem |
| `_openDicteeFromList` | ref | 60 o | (sans commentaire ni indice) | — |
| `_openQcmFromList` | ref | 99 o | [C5-AR] | — |
| `_openRedactionFromList` | ref | 148 o | (sans commentaire ni indice) | — |
| `_openReecritureFromList` | ref | 63 o | (sans commentaire ni indice) | — |
| `_orphDelete` | noeud | 1435 o | (sans commentaire) affiche/emploie : « },function(chemin){       var body= · >✓ Archivé » — touche #orcf, #orcferr | _orphRender |
| `_orphOpen` | — | 318 o | (sans commentaire) affiche/emploie : « <div class= · >Lecture du hub…</div> » | _profSectionConfig |
| `_orphRender` | hub | 995 o | (sans commentaire) affiche/emploie : « <div class= · <div class= » | _orphDelete, _orphOpen |
| `_orphelins` | hub | 306 o | partagé volontaire / infrastructure | _orphRender |
| `_pad2` | n | 25 o | (sans commentaire ni indice) | _nowStr, _tsName |
| `_pasteCommon` | then | 838 o | (sans commentaire) affiche/emploie : « \u26a0 Navigateur sans presse-papier · );             var fileName= » | pasteIntoItem, pasteIntoSeance |
| `_pickClassColor` | col | 43 o | (sans commentaire ni indice) | _renderClassPalette |
| `_printCodesClasse` | slug | 1623 o | (sans commentaire) affiche/emploie : « impression suit l · abord, la page s » | _profSectionEleves |
| `_produitSelectHTML` | onchange,prodCourant | 986 o | [LOT8c-\u2468] UNE SEULE SOURCE D'OPTIONS pour la requalification : | atProduitMenu, itemProduitMenu |
| `_profPlaceholder` | title,desc,note | 162 o | (sans commentaire ni indice) | — |
| `_profSectionAnnonces` | — | 621 o | (sans commentaire) affiche/emploie : « <h2>\ud83d\udce2 Annonces aux \u00e9l\u00e8ves</h2><div id= · <div class= » | _renderProfSection |
| `_profSectionArchi` | — | 2123 o | (sans commentaire) affiche/emploie : « <div class= ·  onclick= » | _renderProfSection |
| `_profSectionArchives` | — | 1293 o | (sans commentaire) affiche/emploie : « </td><td class= · </td><td class= » | _renderProfSection |
| `_profSectionBrevet` | — | 81 o | (sans commentaire) affiche/emploie : « <h2>\ud83c\udf93 Dates de l’année</h2><div id= » | _renderProfSection |
| `_profSectionClasses` | — | 3666 o | (sans commentaire) affiche/emploie : « <h2>Classes</h2><div class= · );});    var html= » | _renderProfSection |
| `_profSectionCodeProf` | — | 1467 o | (sans commentaire) affiche/emploie : « <h2>\ud83d\udd11 Code professeur</h2> · <div class= » | _renderProfSection |
| `_profSectionConfig` | — | 2628 o | (sans commentaire) affiche/emploie : « \u2705 actif (<code> · \u26a0 placeholder (notifs d\u00e9sactiv\u00e9es) » | _renderProfSection |
| `_profSectionCorbeille` | — | 369 o | (sans commentaire) affiche/emploie : « <div class= · >\ud83d\uddd1 Corbeille <span class= » | _renderProfSection |
| `_profSectionDashboard` | — | 1268 o | (sans commentaire) affiche/emploie : « <div class= · ><span class= » | _renderProfSection |
| `_profSectionEleves` | — | 4332 o | (sans commentaire) affiche/emploie : « <h2>\u00c9l\u00e8ves &amp; codes</h2><div class= · >\u23f3 Chargement\u2026</div> » | _renderProfSection |
| `_profSectionFiches` | — | 101 o | l'écran, dans le TABLEAU DE BORD | _renderProfSection |
| `_profSectionPresence` | — | 548 o | (sans commentaire) affiche/emploie : « <h2>Pr\u00e9sence live</h2> · <div class= » | _renderProfSection |
| `_profSectionProfilTest` | — | 2242 o | (sans commentaire) affiche/emploie : « <h2>Profil test</h2><div class= · >\u23f3 Chargement\u2026</div> » | _renderProfSection |
| `_profSectionTaxo` | — | 118 o | (sans commentaire ni indice) | _renderProfSection |
| `_pubCtrl` | node,kind,level,chnum,snum,itemId | 1576 o | (sans commentaire) affiche/emploie : « <span class= · >+ classe ?</span> » | renderChapterCard, renderItem, renderSeance |
| `_pubCtrlToutes` | node, level, kind, chnum, snum, itemId | 1051 o | Emplacement : à côté des points de classe, en Vue d'ensemble. Le geste appartient à la même famille (publier un élément), pas à la loupe (qui choisit un point de vue). | _pubCtrl |
| `_pubEtatNiveau` | node, level | 251 o | M8 ① — PUBLIER POUR TOUTES LES CLASSES DU NIVEAU (arbitrage Paul, 19/07) Construit SUR le mécanisme par classe existant : aucune donnée nouvelle, aucun chemin d'écriture parallèle. | _pubCtrlToutes, _togglePubNiveau |
| `_purgeConfirm` | cheminCorbeille | 1064 o | (sans commentaire) affiche/emploie : « <div class= · >✓ Sauvegardes faites » — touche #prcf, #prcferr | _purgeSauvegarde |
| `_purgeDryRun` | — | 1442 o | (sans commentaire) affiche/emploie : « <div class= ·  emplacement » | _purgeOpen, _purgeSauvegarde |
| `_purgeExec` | — | 989 o | (sans commentaire) affiche/emploie : « Purge en cours… · <div class= » | _purgeConfirm |
| `_purgeExpand` | hub,path,preservers | 495 o | Expansion d'un chemin purgé face aux branches préservées : rend la liste des DELETE concrets. | _purgePlan |
| `_purgeOpen` | — | 375 o | (sans commentaire) affiche/emploie : « Purge de rentrée · <div class= » | _profSectionConfig |
| `_purgePlan` | hub | 1109 o | (sans commentaire ni indice) | _purgeOpen |
| `_purgeResoudreMotif` | hub,motif | 452 o | ===== PURGE DE RENTRÉE — exécuteur des contrats de purge (Phase 2, lot 3) ===== Lit les manifestes publiés par les apps (manifestes/<id>.purge), résout les motifs (wildcard * = tous les enfants exista | _purgePlan |
| `_purgeSauvegarde` | — | 866 o | (sans commentaire) affiche/emploie : « <div class= · ;   _showConsoleModal( » | _purgeDryRun |
| `_putCode` | nom,slug,code | 863 o | (sans commentaire) affiche/emploie : « Enregistrement du code de  » — ECRIT au hub | _resetAllCodesClasse |
| `_pvBindLazy` | root | 460 o | (sans commentaire) affiche/emploie : « );     d.addEventListener( · ,function(){       if(d.open&&!d.getAttribute( » | _showConsoleModal |
| `_pvChildrenHtml` | v | 426 o | (sans commentaire) affiche/emploie : « <div class= · );   if(more>0)html+= » | _pvBindLazy |
| `_pvInit` | d | 36 o | (sans commentaire ni indice) | _hubDetailHtml |
| `_pvRegister` | v | 45 o | (sans commentaire ni indice) | _pvRow |
| `_pvRow` | k,val | 528 o | (sans commentaire) affiche/emploie : « <details class= ·  data-id= » | _pvChildrenHtml, _renderNodeBody |
| `_quitterProfilTest` | — | 34 o | (sans commentaire ni indice) | _showTestBanner |
| `_rayonPoser` | idCompteur,n,mot | 96 o | le rendu d'un rayon : les cartes PAR CHAPITRE (patron renderItemListByChapter), précédées du compteur réel — les compteurs du HTML existent déjà, on les remplit. | renderRayons |
| `_readBackupJournal` | — | 96 o | --- Journal des sauvegardes (stockage local du navigateur) --- | _logBackup, _profSectionArchives |
| `_renderClassPalette` | — | 266 o | (sans commentaire) affiche/emploie : « <span class= ·  style= » — touche #class-modal-palette | _pickClassColor, openCreateClassModal |
| `_renderIntentTimer` | levelCode | 590 o | (sans commentaire) affiche/emploie : « );var lead=lp.join( · );var el=document.getElementById( » — touche #intent-secs, #intent-timer-val | showIntentSurvey |
| `_renderLensBar` | level | 952 o | (sans commentaire) affiche/emploie : « <div class= · ><span class= » | renderChapitres |
| `_renderNodeBody` | node,v | 1667 o | (sans commentaire) affiche/emploie : « <div class= · ;   if(Array.isArray(v)){     if(v.length&&typeof v[0]=== » | _hubDetailHtml |
| `_renderProfSection` | id | 903 o | M8-FUSION | showProfSection |
| `_resLibelle` | source,ref,kind | 406 o | [LOT8-\u2466] LE LIBELL\u00c9 LISIBLE D'UNE RESSOURCE \u2014 pour nommer l'ancienne et la nouvelle dans l'avertissement, et l'historique au panneau. | applyLinkChanges, atEditerChapitreRendre, edLierConfirme, openLinkModal |
| `_resetAllCodesClasse` | slug | 489 o | (sans commentaire) affiche/emploie : « R\u00e9g\u00e9n\u00e9rer tous les codes » | _profSectionEleves |
| `_routeFileToTarget` | target,file | 996 o | (sans commentaire) affiche/emploie : « \u26a0 Niveau introuvable · );return;}   var itemEl=target.closest( » | initChapterDragDrop |
| `_saveJSON` | obj,filename | 572 o | (sans commentaire) affiche/emploie : « Sauvegarde MJPC (JSON) » | _b2DoSave, _corbExport, _doImport, _exportDiagnostic (+7) |
| `_secuPurgerClair` | cles,nbVestiges,dejaFaits | 2377 o | (sans commentaire) affiche/emploie : « Retrait en cours · <div class= » | secuRetirerClair |
| `_secuVerifCodeEleveSite` | found,saisie | 678 o | M-SÉCU-5 : la vérification du code élève au portail du site — empreinte prioritaire (aucune clé requise), clair résiduel puis cache en replis. | doLogin |
| `_selectProfElClasse` | slug | 48 o | (sans commentaire ni indice) | _profSectionEleves |
| `_selectTestClasse` | k | 52 o | (sans commentaire ni indice) | _profSectionProfilTest |
| `_showConsoleModal` | title,bodyHtml,actions | 900 o | ===== fin UNIFIER ===== | _b2Check, _b2Confirm, _b2DoSave, _b2ExecReel (+38) |
| `_showTestBanner` | nomAff | 321 o | (sans commentaire) touche #test-banner | _activerProfilTest |
| `_siteDelete` | chemin, cb | 368 o | (sans commentaire) affiche/emploie : « , {method: » | atSiteDelete, reinitialiserBrevetDates |
| `_siteGet` | chemin, cb | 1435 o | (sans commentaire) affiche/emploie : « évapore      à l · arbre recomposé */   fetch(FIREBASE_BASE + chemin +  » | _chargerTextesSite, _corbChapRemettre, _corbChapRemettreExec, _corbCharger (+31) |
| `_sitePut` | chemin, valeur, cb | 590 o | (sans commentaire) affiche/emploie : « , {method: · , headers:{ » — ECRIT au hub | _editerTexteSeanceSansDoc, _taxoEcrire, atSitePut, dr_sesReprendreEssai (+10) |
| `_slugifyClass` | nom | 127 o | (sans commentaire ni indice) | _applyPubCascade, _markPub, dr_tabCle, edtCleClasse (+2) |
| `_swapOrdre` | pathA,pathB,oldA,oldB,onDone | 531 o | (sans commentaire) affiche/emploie : « ordre du premier · ordre du second » — ECRIT au hub | edDeplacerItem, edDeplacerSeance, moveChapter, moveImageInGallery (+2) |
| `_tally` | a | 62 o | (sans commentaire ni indice) | _analyzeNode |
| `_taxoChampForm` | prefixeDom, suffixe, etiquette, valeur,  | 262 o | Rendu : HTML pur depuis un document donné (testable au banc), ids validés avant toute injection en attribut, libellés échappés. | _taxoFormCreation, _taxoFormEdition, _taxoOutilsHtml |
| `_taxoCollision` | t, id | 48 o | null si le domaine n'a aucun id lisible : refus explicite en amont | _taxoIdNeuf |
| `_taxoDomaineDuPrefixe` | t, ids | 199 o | (sans commentaire ni indice) | _taxoVerifierFragment |
| `_taxoEcrire` | sousChemin, valeur, cb | 670 o | Écriture CIBLÉE sous /taxonomie. Jamais le document entier : un PUT ciblé ne peut abîmer que le champ visé. | _taxoGesteBasculer, _taxoGesteCreer, _taxoGesteEditer, _taxoGesteFamille (+1) |
| `_taxoFamNeuve` | t | 201 o | (sans commentaire ni indice) | _taxoGesteFamille, _taxoOutilsHtml, _taxoVerifierFragment |
| `_taxoFormCreation` | idFam | 860 o | (sans commentaire) affiche/emploie : « <div class= ·      + _taxoChampForm( » | _taxoLigneFamille |
| `_taxoFormEdition` | n | 784 o | (sans commentaire) affiche/emploie : « <div class= ·      + _taxoChampForm( » | _taxoLigneNotion |
| `_taxoGesteBasculer` | idNotion, cb | 831 o | (sans commentaire) affiche/emploie : « Le changement n\u2019a pas pu être enregistré. Réessaie. » | taxoBasculer |
| `_taxoGesteCreer` | idFam, valeurs, cb | 1055 o | (sans commentaire) affiche/emploie : « La notion n\u2019a pas pu être créée. Réessaie. » | taxoCreerEnregistrer |
| `_taxoGesteEditer` | idNotion, valeurs, cb | 968 o | LES TROIS GESTES — logique pure (testable au banc), relecture fraîche systématique, écriture de la NOTION ENTIÈRE (objet frais fusionné : tout champ inconnu est préservé) puis du META. | taxoEditerEnregistrer |
| `_taxoGesteFamille` | di, valeurs, cb | 677 o | (sans commentaire) affiche/emploie : « Choisis le domaine. · Écris les deux libellés de la famille. » | taxoFamilleCreer |
| `_taxoGesteImporter` | texte, diChoisi, cb | 1389 o | (sans commentaire) affiche/emploie : « Choisis le domaine où ranger la famille. ·  + meta.version +  » | taxoImporterEcrire |
| `_taxoHtml` | t | 1372 o | (sans commentaire) affiche/emploie : « <p class= · ;   if(m8TestOn()){     h +=  » | taxoRender |
| `_taxoIdNeuf` | t, di | 708 o | (sans commentaire ni indice) | _taxoGesteCreer |
| `_taxoIdPris` | t, id | 136 o | §12.48 (A99, E3 sur la relance du 28/10 08:35) — ajouter une famille, ajouter une notion, importer des notions « Importer des notions » : | _taxoVerifierFragment |
| `_taxoIdSur` | id | 53 o | Couche DOM des gestes | _taxoLigneFamille, _taxoLigneNotion, _taxoOutilsHtml, taxoBasculer (+5) |
| `_taxoJourISO` | d | 138 o | (sans commentaire) affiche/emploie : « ) + n; };   return d.getFullYear() +  ·  + p(d.getMonth() + 1) +  » | _taxoMetaSuivant |
| `_taxoLigneDomaine` | d | 733 o | (sans commentaire) affiche/emploie : « <div class= ·  + (deplie ?  » | _taxoHtml |
| `_taxoLigneFamille` | f | 978 o | (sans commentaire) affiche/emploie : « <div class= ·  + (deplie ?  » | _taxoLigneDomaine |
| `_taxoLigneNotion` | n | 1023 o | (sans commentaire) affiche/emploie : « <div class= ·  + (inactif ?  » | _taxoLigneFamille |
| `_taxoLireChamps` | prefixeDom | 250 o | (sans commentaire) affiche/emploie : « ; };   return { libelleProf: lire( · ), libelleEleve: lire( » | taxoCreerEnregistrer, taxoEditerEnregistrer |
| `_taxoMetaSuivant` | t | 221 o | (sans commentaire ni indice) | _taxoGesteBasculer, _taxoGesteCreer, _taxoGesteEditer, _taxoGesteFamille (+1) |
| `_taxoOublierCache` | — | 140 o | (sans commentaire ni indice) | _taxoGesteFamille, _taxoGesteImporter |
| `_taxoOutilsHtml` | t | 3987 o | (sans commentaire) affiche/emploie : « <div class= ·  style= » | _taxoHtml |
| `_taxoPad3` | n | 68 o | Id neuf : préfixe DÉRIVÉ des ids existants du domaine (jamais une table en dur — le fichier fait foi), numéro = max GLOBAL du préfixe + 1. Les trous historiques (ortho-lex-009, ortho-gram-033 : | _taxoIdNeuf |
| `_taxoPrefixeDomaine` | t, di | 564 o | (sans commentaire ni indice) | _taxoDomaineDuPrefixe, _taxoIdNeuf |
| `_taxoTrouverFamille` | t, idFam | 292 o | (sans commentaire ni indice) | _taxoGesteCreer, taxoNotionOuvrir |
| `_taxoTrouverNotion` | t, idNotion | 399 o | Résolution PAR ID sur l'état frais : les indices ne sont jamais mémorisés entre deux gestes, ils se recalculent à chaque écriture. | _taxoCollision, _taxoGesteBasculer, _taxoGesteEditer, taxoBasculer |
| `_taxoValiderChamps` | v | 311 o | (sans commentaire) affiche/emploie : « Écris d\u2019abord le libellé professeur. · Écris aussi le libellé élève (ce que lisent les élèves). » | taxoCreerEnregistrer, taxoEditerEnregistrer |
| `_taxoVerifierFragment` | t, texte | 2102 o | (sans commentaire) affiche/emploie : « ).trim()); } catch(e){ return { ok:false, erreurs:[ ·  + e.message +  » | _taxoGesteImporter, taxoImporterVerifier |
| `_taxoVersionSuivante` | v | 166 o | Version : CHAQUE écriture incrémente meta/version (patch) et met meta/date au jour — UN SEUL PUT sur /meta (objet frais entier, version et date modifiées ensemble : | _taxoMetaSuivant |
| `_togglePubNiveau` | node, level, chnum, snum, itemId | 245 o | nv est calculé UNE fois avant la boucle : sinon la bascule se contredirait d'une classe à l'autre au fil des écritures. | togglePublishChapterAll, togglePublishItemAll, togglePublishSeanceAll |
| `_tsName` | kind | 166 o | (sans commentaire ni indice) | _b2DoSave, _corbExport, _doImport, _exportDiagnostic (+5) |
| `_uniApply` | hub,nodes | 664 o | Applique les renommages sur une copie du hub | _uniConfirm, _uniExec |
| `_uniCanon` | s | 135 o | Etiquette canonique d'un eleve : minuscules, sans accents, nom_prenom | _uniVarMap, _uniVariants |
| `_uniConfirm` | savedName | 1089 o | (sans commentaire) affiche/emploie : « <div class= · >Sauvegarde enregistr\u00e9e\u00a0: <code> » — touche #uniWord | _uniSave |
| `_uniExec` | savedName | 1167 o | (sans commentaire) affiche/emploie : « Unification en cours\u2026 · <div class= » — ECRIT au hub | _uniConfirm |
| `_uniInfo` | — | 1724 o | (sans commentaire) affiche/emploie : « <div class= · ;   _showConsoleModal( » | _uniRender |
| `_uniNoms` | hub | 291 o | Referentiel : tous les eleves reels, depuis /classes | _uniVarMap |
| `_uniOpen` | — | 395 o | (sans commentaire) affiche/emploie : « <div class= · >Lecture du hub en cours\u2026</div> » | _profSectionConfig |
| `_uniPlan` | hub | 478 o | Plan complet, rubrique par rubrique | _uniOpen |
| `_uniRender` | — | 2428 o | (sans commentaire) affiche/emploie : « Unifier les identifiants d\u2019\u00e9l\u00e8ves · <div class= » | _uniInfo, _uniOpen, _uniSave |
| `_uniSave` | — | 588 o | Sauvegarde D'ABORD : si l'enregistrement est annule, on n'ecrit rien. | _uniRender |
| `_uniScanNode` | root,node,VAR | 768 o | Parcours d'une rubrique : repere toute cle correspondant a un eleve connu | _uniApply, _uniPlan |
| `_uniVarMap` | hub | 426 o | Table variante -> etiquette canonique. Les variantes ambigues (2 eleves) sont ecartees. | _uniApply, _uniPlan |
| `_uniVariants` | n | 746 o | Toutes les formes qu'un nom a pu prendre selon les anciennes fonctions. Indispensable : | _uniVarMap |
| `_visiblePourSession` | node,level | 513 o | (sans commentaire) affiche/emploie : « élève d » | collectAutonomieItems, collectChapterItems, renderChapitres, renderChapterCard (+2) |
| `_writeSharedSession` | ev | 179 o | (sans commentaire ni indice) | _activerProfilTest, _loginEleveFound, loginAsProf, trackLogin |


## DÉROULÉ INTÉGRÉ (8.75.0) — p8 : notes, mesure lisible, pages, schémas

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `p85fCle` | l | 286 o | (sans commentaire) affiche/emploie : «  + (sc ? sc.dataset.bloc :  ·  + l.dataset.bi +  » | appliquerPages, dr_tabPages, paginer |
| `p85fHaut` | l, corps | 304 o | (p8-5f) l'identité d'une ligne de page, la même au pilote et au tableau | paginer |
| `p85fSuivreFrappe` | el | 681 o | (p8-5f) la hauteur d'une ligne dans le corps de la diapo, où qu'elle soit | ecrireDansDiapo |
| `p85hAllerPage` | i, pg | 1052 o | (p8-5h, 2) un clic sur une vignette de page y va : la diapo et la page, avec la garde « La classe te suivrait » quand elle s'applique ; le fil note la page montrée | dr_filPas |
| `p85hPages` | i | 2003 o | (p8-5h, points 1-5) les pages d'une diapo, telles que le tableau les montrera : la diapo courante en classe → ses pages réelles ; | alertesForme, dr_filPas, dr_relGrand, miniatures (+2) |
| `p85hTenirCurseur` | x | 1253 o | (p8-5h, 13) dans l'atelier, Paul voit toujours où il écrit : une ligne plus haute que la place qui lui reste dans la diapo défile en elle-même (le curseur reste dans le cadre ; | brancherAtelier |
| `p8Ancres` | e | 221 o | les ancres possibles : chaque élément de la diapo qui porte un texte (data-p), dans l'ordre de dévoilement, son rang = k + 1 | p8RangDe, p8Reaccrocher |
| `p8Arbre` | L,c | 1800 o | ARBRE : profondeur déduite de l'indentation | p8SchemaHTML |
| `p8Assainir` | html | 753 o | l'assainissement à l'enregistrement : seuls <mark data-coul> et <span data-coul> passent (le nom de la couleur), tout le reste devient du texte | p8EcrireNote, p8FormerNote, p8FormerNoteGS, p8NouvelleNote |
| `p8AvecTexte` | e | 258 o | un schéma noyé dans du texte, ou deux schémas : la trame d'avant la règle | alertesForme |
| `p8BrancherPanneau` | da | 1104 o | (sans commentaire) affiche/emploie : « Réordonné : chaque bulle a repris sa place calculée. » | rendreDroiteAtelier |
| `p8Carte` | L,c | 1709 o | (sans commentaire) affiche/emploie : « );     return {nom:(p[0]·· · ).trim(), membres:(p[1]·· » | p8SchemaHTML |
| `p8ChangerType` | bi, t | 1760 o | (sans commentaire) affiche/emploie : « , bid: k ? nouveauBid() : b.bid, txt: x, el: [ · , src: L.join( » | p8MenuType |
| `p8Cible` | — | 497 o | (sans commentaire) affiche/emploie : « #notesd .p8-mt · #mur [data-p] » | dr_grasSoul, p8Former |
| `p8Cle` | txt | 70 o | (sans commentaire ni indice) | p8Arbre, p8Carte, p8CouperSchema, p8Cycle (+4) |
| `p8CleElement` | cible | 1364 o | E4 (§12.59 (3)) : RETIRER DU TABLEAU, REMETTRE — n'importe quel élément de la diapo, corrigeable ou non. | brancherMenus |
| `p8Cls` | c,k | 89 o | T2 : la place est calculée sur le schéma entier ; ce qui n'est pas encore dévoilé porte « p8-pas » (pâle au pilote, absent au tableau) | p8Arbre, p8Cycle, p8Dessine, p8Frise (+2) |
| `p8ConsigneUneLigne` | b | 58 o | (sans commentaire ni indice) | p8AvecTexte, p8ChangerType, p8DiapoLibre, p8GardeColler (+1) |
| `p8Contexte` | b,W,H,hDiapo,cran,vu,flash,atelier,titre | 238 o | T1 : les tailles viennent de la loi de la maquette (policePx) — 32 pt les titres, 26 pt les éléments, jamais moins à aucun cran | p8Dessin |
| `p8CopieDiapo` | h, eid | 99 o | (sans commentaire ni indice) | p8CorrigerSchema, p8EcrireCopie, p8EcrireCopieChamp, p8Retirer |
| `p8CopieDiffere` | — | 102 o | « Fin de l'heure » : la liste des diapos modifiées, chacune avec « verser dans la trame » oui / non, en clair ; sans réponse, la trame ne change pas | — |
| `p8CorrigerSchema` | bi | 1515 o | E4 (§12.59 (1)) : les mots du schéma, corrigés en direct — le dessin reste (sa forme), ses mots (une ligne par branche ou par repère) et son titre changent dans la copie de la classe | brancherMenus |
| `p8CouleurTexte` | couleur | 1044 o | (sans commentaire) affiche/emploie : « sélectionne d\ · #mur [data-p] » | p8Former |
| `p8CouperSchema` | i, bi, li | 1546 o | (sans commentaire) affiche/emploie : « Rien ne s\ · ); return; } const f = b.forme ··  » | p8MenuBulle |
| `p8Cycle` | L,c | 2328 o | CYCLE : étapes réparties sur un cercle | p8SchemaHTML |
| `p8Dessin` | b,W,H,hDiapo,cran,vu,flash,atelier,titre | 341 o | (sans commentaire) affiche/emploie : « ;   var cle0=JSON.stringify([b.forme·· » | p8Poser, p8Redessiner, rendre |
| `p8Dessine` | n,c | 1293 o | (sans commentaire) affiche/emploie : « ;   var txt=n.parts ? n.parts.map(function(p){ return  · ; }).join( » | p8Arbre, p8Carte, p8Cycle, p8Frise |
| `p8DiapoASchema` | e | 62 o | (sans commentaire ni indice) | brancherAtelier, menuAtelierMur, p8GardeColler, p8GardeObjet (+5) |
| `p8DiapoApres` | i, blocs | 298 o | (sans commentaire ni indice) | dr_blocColler, menuAtelierMur, p8ChangerType, p8CouperSchema (+1) |
| `p8DiapoLibre` | e | 103 o | la diapo n'a que son titre, et au plus une consigne d'une ligne : un schéma s'y pose | dr_blocColler, menuAtelierMur, p8PoserSchema |
| `p8DiffCopie` | h, e | 1081 o | ce que la copie change dans une diapo, par identité de bloc : seulement ce qui diffère de la trame | p8CopieDiffere, p8ListeVersement, p8Verser |
| `p8Dire` | msg | 64 o | C. la mise en forme : la cible suit la sélection (la diapo → au tableau, l'état de l'heure, le journal ; les notes → la trame, ni journal ni tableau) | dr_aEcrireAtelier, dr_bOuvrir, dr_bVoir, dr_ecrireIci (+4) |
| `p8Ech` | pt | 60 o | l'ancien schEch : la même réglette, lue sur le cran de « Texte au tableau » ; elle ne donne plus que la géométrie (rayons, écarts), jamais la police (T1) | p8Contexte |
| `p8EcrireCopie` | el | 1068 o | (sans commentaire) affiche/emploie : « ) { p8EcrireCopieChamp(e, null,  · étiquette d » | ecrireDansDiapo |
| `p8EcrireCopieChamp` | e, bloc, ei, txt | 431 o | (sans commentaire) affiche/emploie : « ) cb.t = txt; else if (typeof ei ===  ·  : bloc.bid, ei, avant, txt); if (typeof dr_etatAuto ===  » | p8CorrigerSchema, p8EcrireCopie |
| `p8EcrireNote` | mt | 475 o | (sans commentaire ni indice) | — |
| `p8EcrireSous` | z | 804 o | décision 2 et 5 : la première lettre tapée sous le dernier bloc crée un bloc « texte » (son identité tout de suite), dont chaque ligne est un élément | — |
| `p8EcritureOuverte` | — | 41 o | (p8-4) ÉCRIRE DIRECTEMENT DANS LA DIAPO — complément p8-4 (version 2) : dans l'atelier, et en répétition (l'instantané de la séance l'oublie à l'arrêt). | dr_tout, p8EcrireSous |
| `p8Elements` | b | 361 o | ce qui se dévoile, bulle par bulle, dans l'ordre de la source (l'ancien elems) : réglé « Un à un » seulement ; « Tout ensemble » (et sans réglage) : rien, il paraît d'un coup | elements, rendre |
| `p8EnClasse` | — | 67 o | (p8-5) ÉCRIRE EN CLASSE, DANS LA COPIE DE LA CLASSE — complément p8-5 ; cadrage 1 §8.4 : ce que Paul modifie en séance vit dans la copie de la classe ; | brancherAtelier, dr_murEcrit, dr_tout, ecrireDansDiapo (+1) |
| `p8EstRetire` | cle | 119 o | (sans commentaire ni indice) | brancherMenus |
| `p8FermerPalettes` | — | 87 o | (sans commentaire ni indice) | — |
| `p8Former` | genre, coul | 834 o | (sans commentaire) affiche/emploie : « sélectionne d\ ·  + (genre ===  » | dr_basculerSurl |
| `p8FormerNote` | mt, r, genre, coul | 659 o | (sans commentaire) affiche/emploie : « ; if (!coul) { Array.from(mt.querySelectorAll(tag +  » | p8Former |
| `p8FormerNoteGS` | mt, r, genre | 1196 o | E4 (§12.47, 13 · 11) : G et S sur une sélection dans « Notes pour cette diapo » — comme « ab » et « A » (p8FormerNote) : la forme est dans la note (<b>, <u>), enregistrée avec elle ; | dr_grasSoul |
| `p8Frise` | L,c | 2338 o | (sans commentaire) affiche/emploie : « ;        /* rien à montrer : jamais de consigne d · +p.t,fs:c.fsN}];   /* T1 : la date en 32 pt, l » | p8SchemaHTML |
| `p8FriseDate` | txt, moisAvant | 749 o | (sans commentaire) affiche/emploie : « ).trim(); var ancien=parseInt(brut.replace(/\D/g, » | p8FriseDates |
| `p8FriseDates` | L | 456 o | les dates d'une frise (les lignes de sa source), dans l'ordre des lignes : { d (rang), lib, cle, t, i } ; `jour` : vrai si les dates ont un mois (l'axe compte en jours) | p8Frise |
| `p8FriseLib` | v, an | 251 o | un rang de jour remis en date, au tirage d'un point (dr-atelier.js) : « 16 août » (l'année seulement si la date en portait une) | — |
| `p8GardeColler` | b, e | 254 o | coller sur une diapo à schéma : seule une consigne d'une ligne, s'il n'y en a pas déjà une (un schéma collé, lui, part dans une diapo nouvelle) | dr_blocColler, menuAtelierMur |
| `p8GardeObjet` | t, e | 427 o | les gardes de « + bloc » : ce qu'on n'ajoute pas à une diapo à schéma, et pourquoi | choixObjet, p8GardeColler, p8GardesBarre |
| `p8GardeType` | b, e | 358 o | (sans commentaire) affiche/emploie : « Ce bloc n\ · ; if (p8DiapoASchema(e) && b.t !==  » | menuAtelierMur, p8GardeVers |
| `p8GardeVers` | b, t, e | 380 o | (sans commentaire) affiche/emploie : « est déjà son type · ) return  » | p8ChangerType, p8MenuType |
| `p8GardesBarre` | — | 2274 o | (sans commentaire) affiche/emploie : «  + (e.role ===  · du chapitre » | dr_tout |
| `p8Grille` | L,c | 481 o | TABLEAU | p8SchemaHTML |
| `p8JournalCorrection` | e, bid, ei, avant, apres | 270 o | le journal garde, pour chaque correction en direct, le texte d'avant et le texte corrigé (une frappe suivie = une entrée, son « après » suit) | p8EcrireCopie, p8EcrireCopieChamp |
| `p8Lignes` | b | 126 o | (sans commentaire) affiche/emploie : « ).map(function(s){return s.replace(/\s+$/, » | p8BrancherPanneau, p8CouperSchema, p8Elements, p8LignesDe (+2) |
| `p8LignesConsigne` | b | 81 o | (sans commentaire ni indice) | p8ConsigneUneLigne |
| `p8LignesDe` | b | 139 o | (sans commentaire ni indice) | p8ChangerType |
| `p8ListeVersement` | — | 1589 o | E1 (§12.26 (2)) : la réactivation construite ne passe jamais dans la trame | clotureHtml |
| `p8MarquePris` | — | 121 o | (sans commentaire ni indice) | p8Redessiner |
| `p8MenuBulle` | g, ev | 1314 o | (sans commentaire) affiche/emploie : « , l: `« ${t.nom} » · ${t.quoi}`, off: true },  · Couper le schéma ici » | menuAtelierMur |
| `p8MenuType` | bi, x, y | 641 o | (sans commentaire) affiche/emploie : « , l: `Changer de type — bloc ${bi + 1} · ${(b.t ··  · ).toUpperCase()}`, off: true },  » | menuAtelierMur |
| `p8Mesure` | txt,fs,poids,u,parts | 994 o | T4 : la boîte réelle du texte rendu (mesurée dans un SVG caché, même police), plus les marges de l'ancien mesure() | p8Arbre, p8Carte, p8Cycle, p8Frise |
| `p8MesureDiapo` | i | 1156 o | (sans commentaire) affiche/emploie : « ; z.setAttribute( · mur tableau » | alertesForme |
| `p8MesureLisible` | mur | 5424 o | LA MESURE — une seule, pour les bancs et pour l'atelier (C13, tour 2 : les boîtes réelles, contre le cadre réellement visible) : | p8MesureDiapo |
| `p8MigrerNotes` | — | 535 o | (sans commentaire ni indice) | p8RendreNotes |
| `p8ModeNotes` | — | 76 o | (sans commentaire ni indice) | dr_grasSoul, p8EcrireNote, p8Former, p8RendreNotes |
| `p8MoisDe` | m | 359 o | (sans commentaire ni indice) | p8FriseDate |
| `p8NoteCle` | mt | 82 o | le texte tapé dans un paragraphe : la trame (dans l'atelier et en classe ; jamais en répétition) | p8EcrireNote, p8FormerNote, p8FormerNoteGS, p8NouvelleNote |
| `p8NoteEcran` | key | 76 o | (sans commentaire ni indice) | p8EcrireNote, p8NouvelleNote |
| `p8NoteEnregistree` | i | 56 o | (sans commentaire ni indice) | p8EcrireNote, p8FormerNote, p8FormerNoteGS, p8NouvelleNote (+1) |
| `p8NoteRang` | mt | 68 o | (sans commentaire ni indice) | p8EcrireNote, p8FormerNote, p8FormerNoteGS, p8NouvelleNote |
| `p8NotesBloc` | di, bi, act, n | 119 o | (sans commentaire ni indice) | deplacerBloc, dr_blocColler, dr_blocCouper, dr_selSup (+3) |
| `p8NotesBlocF` | bi, act, n, b, x | 339 o | (sans commentaire ni indice) | p8NotesBloc |
| `p8NotesCouper` | i, bi, eidSuite | 472 o | « Couper la diapo ici » : chaque paragraphe suit son élément ; ceux des blocs qui partent vont dans la diapo « (suite) » | couperDiapoIci |
| `p8NotesDe` | key | 172 o | (sans commentaire) affiche/emploie : « ) return []; if (typeof v ===  » | atP2DerouleNormalise, p8EcrireNote, p8FormerNote, p8FormerNoteGS (+5) |
| `p8NotesElement` | di, bi, ei, act | 127 o | (sans commentaire ni indice) | brancherAtelier, menuAtelierMur |
| `p8NotesElementF` | bi, ei, act, b, x | 406 o | (sans commentaire) affiche/emploie : « ) return; if (act ===  · ) return x === ei ? null : x > ei ? b +  » | p8NotesElement |
| `p8NotesMap` | di, f | 420 o | (sans commentaire) affiche/emploie : « ); const r = f(+b, x ===  » | p8NotesBloc, p8NotesElement |
| `p8NouvelleNote` | mt | 730 o | Entrée : un nouveau paragraphe, accroché à l'élément où était le curseur juste avant de descendre dans les notes (⌂ sinon) | — |
| `p8Panneau` | e | 1475 o | le panneau du schéma, repris de l'existant (décision 6 bis) : la forme, « Un à un / Tout ensemble », le contenu et sa règle d'écriture, « ⌖ Réordonner » | droiteAtelier0 |
| `p8PeutEcrireSous` | e | 113 o | sous le dernier bloc : pas sur la diapo de fin d'heure (le cahier de textes), pas sur une diapo à schéma (son titre, le schéma, au plus une consigne d'une ligne) | p8EcrireSous, rendre |
| `p8Place` | n,axe,sens,W,H,u | 158 o | T5 : la place qu'une bulle a encore dans le cadre, dans une direction (une bulle placée à la main ne bouge pas) | p8Separe |
| `p8Poser` | mur,et | 774 o | le dessin se pose dans la place « plein » réellement disponible (T6 : le repère 1000 × 560 y est étiré) ; mesurée après le rendu, reposée par le morph — rien n'est reconstruit si rien n'a changé | rendre |
| `p8PoserSchema` | b | 647 o | « Schéma… » : sur une diapo qui a déjà du contenu, le schéma part dans une diapo nouvelle, juste après (décision 1) | formulaireObjet |
| `p8RangDe` | e, p | 92 o | (sans commentaire ni indice) | p8EcrireNote, p8NouvelleNote, p8RendreNotes, p8TrierNotes |
| `p8Reaccrocher` | i, x, y | 999 o | (p8-5d) dans le même geste : la touche suivante arrive dans le paragraphe neuf | — |
| `p8ReactAvantLancement` | e | 814 o | E1 (§12.26 (4)) : | brancherAtelier, dr_murEcrit, dr_tout, ecrireDansDiapo |
| `p8Redessiner` | bi | 294 o | (sans commentaire) affiche/emploie : « #mur .p8-dessin[data-p8= » | — |
| `p8RendreNotes` | — | 2810 o | (sans commentaire) affiche/emploie : « #notesd .p8-mt · ).replace(/<[^>]*>/g,  » | dr_tout, p8EcrireNote, p8NouvelleNote, p8Reaccrocher |
| `p8Retirer` | x, retirer | 443 o | (sans commentaire ni indice) | brancherMenus |
| `p8RetiresCopie` | e | 103 o | E4 (§12.59 (3)) : les éléments retirés du tableau (clés « act », « B:<bid> », « P:<bid>:<champ> », « Pc:<data-p> ») | dr_frappeReponse, dr_tout |
| `p8RetiresPoser` | mur, e, et | 953 o | sur le mur (pilote et tableau) : la classe d'un élément retiré — au pilote il reste visible, barré d'un liseré ; au tableau, il disparaît | rendre |
| `p8SchemaHTML` | b,c | 250 o | T3 : la source n'est jamais coupée au dévoilé (b.vues n'est pas repris) ; le dévoilement passe par le compteur de la maquette (c.vu) | p8Dessin |
| `p8SepCoupe` | p,q,n | 345 o | T11 : le segment p → q passe-t-il derrière la boîte de la bulle n ? (découpage du segment par la boîte, Liang-Barsky) | p8Separe |
| `p8Separe` | N,W,H,marge,u,liens | 3465 o | (sans commentaire) affiche/emploie : « autre axe, s · ,sx,W,H,u), placeY=p8Place(A, » | p8Arbre, p8Carte, p8Cycle, p8Frise |
| `p8Suite` | t | 56 o | « même titre suivi de (suite) » : un titre qui finit déjà par « (suite) » le garde tel quel (pas de « (suite) (suite) ») | p8CouperSchema, p8DiapoApres |
| `p8Svg` | c,s | 136 o | (sans commentaire) affiche/emploie : « <svg class= ·  data-w= » | p8Arbre, p8Carte, p8Cycle, p8Frise |
| `p8TeteDe` | b, g | 1533 o | « Couper le schéma ici » : la bulle de tête de chaque forme (famille, repère, nœud de premier niveau, étape, rangée) | p8MenuBulle |
| `p8TextesCopie` | e, textes | 459 o | au rendu (pilote et tableau) : la copie de la classe, posée par identité sur les textes de la diapo | dr_frappeReponse, dr_tout, p85hPages |
| `p8Trait` | x1,y1,x2,y2,coul,larg,opac,k,a,b,c | 274 o | (sans commentaire) affiche/emploie : « <line class= ·  data-a= » | p8Carte, p8Frise |
| `p8TraitCouleur` | — | 265 o | (sans commentaire ni indice) | — |
| `p8TrierNotes` | e, L | 113 o | (sans commentaire ni indice) | p8NotesMap, p8NouvelleNote, p8Reaccrocher |
| `p8ValeurVue` | e, c, bloc, ei | 341 o | E4 (§12.59 (1), (4)) : la valeur que le tableau montre pour un champ — la copie si elle existe, sinon la trame ; « act » : l'étiquette ; une clé de champ (« tt ») : bloc[clé] | p8CorrigerSchema, p8EcrireCopie, p8EcrireCopieChamp |
| `p8Verser` | h, eid | 1193 o | « oui » : la trame prend ce que la classe a vu, bloc par bloc, par identité | — |
| `p8ZoneEcrire` | — | 309 o | (sans commentaire) affiche/emploie : « <div class= ·  contenteditable= » | rendre |


## DÉROULÉ INTÉGRÉ (8.75.0) — socle, classe, atelier, tableau, récit, recyclage (dr-*.js inlinés, sas LIVRAISONS/INTEGRATION/dr/)

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `dr_JH` | h | 175 o | (sans commentaire ni indice) | dr_relIaTexte, dr_relJouees, passeHtml, recitSeanceHtml (+1) |
| `dr_aEcrireAtelier` | — | 1449 o | E1 (§12.33-3) « ✍ À écrire » préparé dans l'Atelier : l'élément où est le curseur (une étape, ou le bloc par son titre) entre dans e.aEcrire (la trame, par identité — le format de dr_selEcrire) ; | — |
| `dr_absentsDeLaCase` | lancement | 2058 o | au lancement (`lancement`) : | dr_lancerNeuf, dr_reprendre |
| `dr_acces` | b, nom, get, set | 87 o | (sans commentaire ni indice) | dr_blocLu |
| `dr_actParEid` | o, eids, sk | 998 o | BK (C17, Paul 11/11 06:13 « à régler ») : une activité tient ses diapos PAR EID (`eids`, en mémoire seulement) ; | dr_lireSousObjets |
| `dr_actif` | — | 93 o | (sans commentaire ni indice) | atSomSuivreCourant, atVuesAller, dr_ecouteDoc, dr_ecouteWin (+10) |
| `dr_activites` | — | 43 o | (sans commentaire ni indice) | clotureHtml, dr_activitesOuDiapos, dr_chapManque, dr_colColler (+12) |
| `dr_activitesOuDiapos` | — | 156 o | (sans commentaire ni indice) | dr_cahierGarde, dr_sonneIci, ouvrirFin |
| `dr_adopterIdentites` | copie | 1366 o | (sans commentaire) affiche/emploie : « ouverture, les fins d · heure 2, ses six diapos de        l » | dr_lancerNeuf, dr_reprendre, dr_sesAppliquer |
| `dr_adrEcran` | — | 1697 o | l'écran de Paul, en paramètres d'adresse ; null : ne rien toucher | dr_adrEcrire |
| `dr_adrEcrire` | — | 516 o | (sans commentaire) affiche/emploie : « ); const neuf = location.pathname + (s ?  » | — |
| `dr_adrLundi` | iso | 269 o | (sans commentaire) affiche/emploie : «  + String(d.getMonth() + 1).padStart(2,  ·  + String(d.getDate()).padStart(2,  » | dr_adrEcran |
| `dr_adrPageTableau` | — | 56 o | (sans commentaire ni indice) | dr_adrEcran, dr_adrRetomber |
| `dr_adrProf` | — | 120 o | (sans commentaire ni indice) | dr_adrEcran |
| `dr_adrRetomber` | — | 2656 o | retomber : une fois, quand la session du professeur est là (restaurée au chargement, ou ouverte par sa clé) | — |
| `dr_alerteScene` | on | 137 o | E2 (réveil n°4, point 5 ; C1 6.3) : la boîte au-dessus des notes, entière dans l'écran à 1280 × 768 — la colonne du centre (#scene) est de hauteur fixe ; | alerteFermer |
| `dr_aller` | i | 124 o | (sans commentaire ni indice) | atSomAllerEcran |
| `dr_allerT5` | — | 209 o | E1 : l'horloge réelle (la maquette : HEURES_SIM[S.heure].base + DECALAGE) ; E4 (§12.55) : + le décalage de la case des De Gaulle | — |
| `dr_annulAvantGarder` | — | 496 o | (sans commentaire ni indice) | dr_lancerNeuf |
| `dr_annulAvantLire` | C, H | 192 o | (sans commentaire ni indice) | dr_annulerHeure |
| `dr_annulAvantOublier` | — | 63 o | (sans commentaire ni indice) | dr_annulerHeure, dr_cloreFin |
| `dr_annulDemander` | — | 1806 o | (sans commentaire) affiche/emploie : « ); g.className =  · ;     g.innerHTML =  » — touche #gannul-corps, #gannul-titre, #garde-annul | — |
| `dr_annulEgale` | x, cur | 456 o | DA (SF3-10) : la copie relue au hub est-elle celle de la photo (les mêmes clés que `dr_annulRemettre`) ? | dr_annulerHeure |
| `dr_annulInstantane` | — | 772 o | (sans commentaire) affiche/emploie : «  && typeof v !==  » | dr_lancerNeuf |
| `dr_annulPageRemettre` | mem | 1374 o | la page revient à la photo d'avant le lancement (S, ce que la classe a vu, la séance, le cours, le régime) ; sans photo : l'heure s'arrête seulement. CB : | dr_annulerHeure |
| `dr_annulPeut` | — | 203 o | (sans commentaire ni indice) | dr_annulDemander, dr_annulPoser, dr_annulerHeure |
| `dr_annulPoser` | — | 484 o | (sans commentaire) affiche/emploie : « ); if (!f) return; let b = document.getElementById( · );   if (!b) { b = document.createElement( » — touche #bfin, #dr-annul, #dr-clore | dr_clorePoser |
| `dr_annulRemettre` | x, fini | 1092 o | la remise du hub : chaque clé de la copie de la classe changée depuis le lancement reprend sa valeur d'avant ; la trace de cette heure s'efface. Jouée deux fois (tout de suite, puis 2,5 s plus tard : | dr_annulerHeure, dr_lanceAnnuler |
| `dr_annuler` | — | 1371 o | (sans commentaire) affiche/emploie : « heure telles qu · avant s » | dr_annulerBouton |
| `dr_annulerBouton` | — | 653 o | le bouton ↶ dans la barre de l'atelier, grisé avec sa raison quand il n'y a rien à annuler | dr_annuler, dr_annulerSuivre |
| `dr_annulerCle` | — | 89 o | (sans commentaire ni indice) | dr_annulerSuivre, dr_rappelSuivre |
| `dr_annulerCoupure` | — | 200 o | (sans commentaire ni indice) | dr_mkChanger, dr_selEcrire, dr_selSup |
| `dr_annulerHeure` | — | 3673 o | CX : la classe a quitté la page | dr_annulDemander |
| `dr_annulerSuivre` | — | 323 o | (sans commentaire ni indice) | — |
| `dr_apAbsentDeLHeure` | e, h | 191 o | (sans commentaire ni indice) | dr_absentsDeLaCase, dr_apBasculer, dr_apFondreRelecture, dr_apGeste (+5) |
| `dr_apBasculer` | e, raison | 265 o | la télécommande : un appui marque un absent, un second appui le défait | dr_tcGeste |
| `dr_apCheminAvant` | — | 417 o | l'appel d'avant l'heure de cette heure : celui de la case qui l'a lancée, sinon celui de la case d'aujourd'hui (classe, créneau) | dr_absentsDeLaCase |
| `dr_apCle` | s | 82 o | (sans commentaire ni indice) | dr_absentsDeLaCase, dr_apFondreRelecture, dr_apGeste, dr_apVerser |
| `dr_apDev` | — | 64 o | (sans commentaire) affiche/emploie : «  + (typeof DR_SES ===  » | dr_apGeste, dr_apVerser |
| `dr_apFondreRelecture` | heures, noms | 906 o | la Relecture d'une classe (dr-recit.js, `dr_recitChargerClasse`) : la liste de chaque heure jouée entre dans l'appel relu (`S.appel`, celui de C/etat) — heure de cette version : | dr_recitChargerClasse |
| `dr_apGeste` | e | 726 o | l'entrée de CET appareil pour CET élève (`H/absentsPar/<élève>/p<appareil>`) : un geste d'appel d'ici, écrit aussitôt ; rien d'autre n'est réécrit | annulerDerniere, dr_apBasculer, dr_enchAbsents |
| `dr_apListe` | h | 158 o | (sans commentaire ni indice) | — |
| `dr_apNette` | v | 253 o | (sans commentaire ni indice) | dr_apFondreRelecture |
| `dr_apPeutEcrire` | — | 153 o | (sans commentaire ni indice) | dr_absentsDeLaCase, dr_apGeste |
| `dr_apPoser` | e, absent, raison, dire | 672 o | marquer ou défaire « absent de l'heure » pour un élève ; une ligne de journal (`dire`), sauf si la dernière de cet élève dit déjà la même chose | dr_absentsDeLaCase, dr_apBasculer, dr_apVerser, dr_enchAbsents |
| `dr_apRecu` | v | 123 o | l'appel de l'heure reçu du hub (le flux) : pour chaque élève, le dernier geste À L'HEURE DU HUB ; | dr_apVeiller |
| `dr_apSlug` | e | 76 o | (sans commentaire ni indice) | dr_absentsDeLaCase, dr_apFondreRelecture, dr_apGeste, dr_apVerser |
| `dr_apVeiller` | — | 680 o | l'abonnement du pilote à l'appel de son heure (vraie heure ; ni en répétition, ni à l'Atelier, ni au tableau, ni en mode test) | — |
| `dr_apVerser` | — | 967 o | (sans commentaire) affiche/emploie : « appel au lancement · case de l’emploi du temps » | dr_apRecu |
| `dr_appliquerHeures` | m, parDurees, reac | 657 o | reposer des frontières gardées (la reprise, l'heure suivante) : chaque diapo à son heure, chaque « Cahier de textes » derrière la dernière diapo de la sienne | dr_lancerNeuf, dr_reprendre |
| `dr_apresCloture` | — | 685 o | §12.66 (3) : | ouvrirFin |
| `dr_armeMk` | o | 126 o | (sans commentaire ni indice) | dr_mkPanneau |
| `dr_atDerniereClose` | se, nomClasse | 365 o | CK (captures CJ 2-apres, NOTE-CH 20-26) : « ↩ H2 » dans la colonne de l'Atelier — l'Atelier nomme une classe et son heure (l'en-tête, `dr_sourceSeance` : | dr_atRetours |
| `dr_atRang` | h | 140 o | C16 mandat AB (dette 11, « Diapo null sur 0 ») : dans l'Atelier, le rang se lit sur l'ordre figé de l'heure jouée s'il contient la diapo, sinon sur l'ordre de la trame | dr_titrePoser |
| `dr_atRetours` | — | 1883 o | la même que `edtAReprendreSeance` (index.html) : la dernière heure close de la classe pour cette séance | voletAtelier |
| `dr_atelierCommun` | — | 145 o | CR (643, Paul 17/11, relayé à 19:06) : | dr_hclasseMaj, dr_hclasseNom, dr_titrePoser, voletAtelier |
| `dr_atelierEnClasse` | — | 134 o | (sans commentaire ni indice) | dr_etatAtelierMaintenant, dr_motsInterface, dr_tout, ecrireDansDiapo |
| `dr_auMur` | et, msg | 261 o | E1 (réveil n°2, pour E3) : `fenetreMur` passe chez E3 (dr-tableau.js) ; le socle ne la déclare plus, il la lit (typeof). Tout envoi au tableau passe par le crochet d'E3 `dr_versMur` ; | arreterRepetition, fermerFiche, pousser |
| `dr_avanceActivites` | — | 1628 o | R7 « Où on en est » (l'ancien `atVecuAfficher`) : sur chaque ligne d'activité de la colonne de droite, « dévoilés / total » et le réel contre le prévu, depuis le journal. | — |
| `dr_avantOuverture` | E, pos | 50 o | EX (§12.62 (3)) : les diapos d'ouverture restent en tête de la séance (le site les y repose à chaque lecture) — rien ne se pose avant elles ni entre elles | dr_colDeplacerVers, dr_colGardeColler, insererDiapoApres, insererDiapoAvant (+1) |
| `dr_avecPoses` | blocs, e | 163 o | (sans commentaire ni indice) | dr_invRafraichir, dr_ouvRendre |
| `dr_bActif` | — | 69 o | (sans commentaire ni indice) | dr_bBouton, dr_bEt |
| `dr_bAnnuler` | d | 328 o | (sans commentaire) touche #dr-bilan-fait | annulerDerniere |
| `dr_bAtteinte` | — | 224 o | (sans commentaire ni indice) | dr_bEt |
| `dr_bBi` | — | 108 o | (sans commentaire ni indice) | dr_bEt, dr_bPoints |
| `dr_bBouton` | — | 886 o | (sans commentaire) affiche/emploie : « ); if (!ou) return; let b = document.getElementById( · );   if (!b) { b = document.createElement( » — touche #bqui, #dr-bb-btn | dr_tout |
| `dr_bCoches` | — | 244 o | (sans commentaire ni indice) | dr_bBouton, dr_bEt, dr_bMarquer, dr_bOuvrir |
| `dr_bCurseur` | c | 649 o | (sans commentaire) affiche/emploie : « #mur [data-p= » | dr_bMarquer, dr_bVoir |
| `dr_bCurseurLire` | — | 441 o | (sans commentaire) affiche/emploie : « #mur [data-p] » | dr_bVoir |
| `dr_bEt` | et | 528 o | (sans commentaire) affiche/emploie : «  && e.role !==  » | — |
| `dr_bEtat` | creer | 215 o | (sans commentaire ni indice) | dr_bAnnuler, dr_bCoches, dr_bMarquer |
| `dr_bFait` | msg | 832 o | (sans commentaire) affiche/emploie : « ; F.style.cssText =  ·  <button type= » — touche #dr-bilan-fait | dr_bMarquer |
| `dr_bFermer` | — | 112 o | C16 mandat S6 : la mise en commun du bilan atteinte dans cette heure (son état existe, et le journal de l'heure l'a vue ; en répétition rien ne s'écrit au journal : son état suffit) | dr_bOuvrir, dr_bVoir |
| `dr_bIdx` | — | 149 o | (sans commentaire) affiche/emploie : « ), m: E.findIndex(e => e && e.role ===  » | dr_bAtteinte, dr_bBi, dr_bEtat, dr_bPoints (+1) |
| `dr_bMarquer` | cible, deja, k | 1407 o | (sans commentaire) affiche/emploie : «  · le bilan est attesté · Marque enlevée —  » | dr_bOuvrir |
| `dr_bMarques` | htmlTexte, p, et | 283 o | C16 mandat S (Paul 10:24-10:31) : la marque « B » d'un passage de la mise en commun — l'or vif, le trait foncé dessous, le numéro du point dans sa pastille verte (dessinée par la feuille de style : | dr_bRelue, rendre |
| `dr_bOuvrir` | — | 3213 o | (sans commentaire) affiche/emploie : « #mur .rep .dit[data-p] · ); return; }   let L = document.getElementById( » — touche #dr-bilan-liste | — |
| `dr_bPoints` | — | 230 o | (sans commentaire) affiche/emploie : «  : (typeof l ===  » | dr_bBouton, dr_bCoches, dr_bEt, dr_bMarquer (+1) |
| `dr_bRelEt` | di | 107 o | C16 mandat S4 (1) : | dr_bRelue, dr_relGrand |
| `dr_bRelue` | txt, di, bi, ri, dejaEsc | 167 o | (sans commentaire ni indice) | passeHtml, recitHtml0 |
| `dr_bVoir` | — | 597 o | (sans commentaire) affiche/emploie : « 🅱️ : seulement sur la mise en commun du bilan » | dr_bBouton |
| `dr_basculerSurl` | — | 212 o | (sans commentaire) affiche/emploie : « , null); else p8Former( » | — |
| `dr_bilanDejaVu` | E, JJ | 422 o | C16 mandat S3 (1) : une copie d'avant S (un bilan, pas de mise en commun) dont le bilan a déjà été montré à la classe ne change pas — la mise en commun n'y est pas posée ; | — |
| `dr_blocClavier` | ev, champ | 580 o | (sans commentaire) affiche/emploie : «  ? champ : !vide) return false; if (k ===  · ) dr_blocCopier(bi); else if (k ===  » | — |
| `dr_blocColler` | bi | 1302 o | (sans commentaire) affiche/emploie : « Rien dans le presse-papiers : Ctrl+C sur un bloc d\ · Rien ne s\ » | dr_blocClavier, menuAtelierMur |
| `dr_blocCopier` | bi | 119 o | E1 (R17, R20) Ctrl/Cmd + C, X, V sur les blocs : le menu les affichait (« Ctrl + C », « Ctrl + X ») sans gestionnaire clavier ; l'ancien moteur les avait. Le bloc visé : | dr_blocClavier, menuAtelierMur |
| `dr_blocCouper` | bi | 596 o | (sans commentaire) affiche/emploie : « Une diapo garde au moins un bloc. · Bloc coupé : Ctrl+V le colle après le bloc touché. » | dr_blocClavier, menuAtelierMur |
| `dr_blocLu` | b, eid, k | 3865 o | (sans commentaire) affiche/emploie : « )) { b.q = b.txt; delete b.txt; } if (own( · , r: String(r == null ?  » | dr_preparer |
| `dr_blocVu` | b | 314 o | ce qu'un autre document reçoit (la fenêtre du tableau, par postMessage ou JSON) : l'écran tel que la maquette le lisait, accesseurs résolus en clair. Un transport, pas une donnée : | dr_recitBloc |
| `dr_blocsVus` | e | 310 o | E4 (§12.38 (3), A91) : hors de la classe (Atelier, répétition), la diapo du cahier de textes montre le cahier par le même rendu qu'en classe — un bloc montré, jamais écrit dans la trame (les données : | dr_ficheSaute, elements |
| `dr_bmcPoser` | E, sk | 798 o | (sans commentaire) affiche/emploie : « ); let ix = E.findIndex(e => e && e.role ===  ·  + (sk != null ? sk :  » | dr_normaliserTrame |
| `dr_brancherDepotImage` | — | 1236 o | E4 (§12.49) : | dr_ouvImageChoisir, formulaireObjet |
| `dr_cahierActLigne` | — | 665 o | (sans commentaire) affiche/emploie : « L’activité en cours : <b style= ·  + (et.a.pseudo ?  » | dr_cahierPanneau |
| `dr_cahierAvance` | — | 319 o | diapos faites en avance : montrées dans cette heure, prévues pour une heure d'après, finies | dr_cahierGarde |
| `dr_cahierAvanceLib` | L | 487 o | C17 BQ : lesquelles — par activité (ou diapo du site), dans l'ordre de la séance, avec l'heure où elles étaient prévues | dr_cahierGarde |
| `dr_cahierBouton` | — | 254 o | « ✎ Cahier de textes » (la barre) : un clic = la préparation, le vrai gel ; déjà sur le cahier : la carte du travail ; hors d'une heure de classe : la colonne du cahier | — |
| `dr_cahierBrancher` | Z, cloture | 904 o | les gestes neufs de la colonne (posés après ceux d'`ouvrirFin`, qui restent : copies, notions, trame, rien, mot, clore, revenir, montrer) | ouvrirFin |
| `dr_cahierDeja` | — | 933 o | ce qui est déjà écrit dans la carte du travail (la préparation) — tenu à jour en place pendant la frappe | dr_cahierPanneau |
| `dr_cahierFocus` | — | 431 o | C17 BQ (BH C1 rouge 1 fois sur 3, mesuré : le curseur arrivait 1,7 s après le clic — le minuteur de 160 ms passait derrière les longues tâches de la page ; la sonde lit à 1,2 s) : | dr_cahierBouton, preparerCahier |
| `dr_cahierGarde` | — | 3119 o | « Aller au cahier de textes » : la garde de ce qui n'a pas été fait (les lignes réelles, mêmes décisions, même enregistrement ; le glissement jamais automatique) | dr_cahierBrancher, dr_montrerCahier, ouvrirFin |
| `dr_cahierHorsClasse` | e | 1232 o | (sans commentaire ni indice) | dr_blocsVus |
| `dr_cahierMini` | pg | 609 o | (sans commentaire) affiche/emploie : « , recit: pg ? dr_cahierMiniRecit() :  · , travail: texteTravailED() ··  » | miniatures |
| `dr_cahierMiniRecit` | — | 297 o | (sans commentaire) affiche/emploie : «  + S.heure; const ici = (typeof ATVUES !==  ·  ·· !ATVUES ·· ATVUES.vue ===  » | dr_cahierMini |
| `dr_cahierPage` | p | 338 o | ① / ② : la page de la diapo du cahier (`S.finVue`) — le tableau suit (l'état porte `cahier.onglet`) ; tout est dévoilé pour passer de l'une à l'autre | devoiler, dr_cahierBrancher, p85hAllerPage, revoiler |
| `dr_cahierPanneau` | h, cloture, restantes, derniere | 6189 o | la colonne de droite du cahier de textes (remplace `sequenceHtml`) : la préparation, le T-5 / l'heure du cahier, ou la page ① / ② — `h` : le HTML d'`ouvrirFin`, dont on garde les morceaux recyclés | ouvrirFin |
| `dr_cahierPrepare` | — | 136 o | le travail est-il préparé ? Paul a écrit dans la carte (sa version), ou a dit « rien pour la prochaine fois » | dr_cahierPanneau |
| `dr_cahierYAller` | montrer | 551 o | DA (SF3-06, Paul 19/11 : « il faut que je voie le texte complet que j'emporte par mon copier. Mais pas sur le pilotage sinon les élèves le voient ») : | dr_cahierGarde, dr_decompteLancer |
| `dr_calibreMarques` | racine | 254 o | calibreMarques : les marques se mesurent sur la LARGEUR DE L'IMAGE (au pilote, au tableau, dans les vignettes) | — |
| `dr_candidats` | t | 747 o | (sans commentaire ni indice) | candidats, ouvrirPalette |
| `dr_canon` | x | 152 o | C16 (les dernières dettes, ⑲ ; MANDAT-DERNIERES-DETTES §3.8) : LA FORME DE COMPARAISON EST CELLE DU HUB. Le vrai hub ne range ni une valeur nulle, ni une liste ou un objet vides (une diapo neuve : | dr_classeSuitTrame, dr_invConvertir, dr_invIntacte, dr_invMarquer (+6) |
| `dr_canon0` | x | 291 o | E1 (§12.60, E3 retour 104 ; la règle de Paul du 04/10 : « un html doit toujours s'actualiser en interne ») : L'ATELIER SUR DEUX APPAREILS Avant : | dr_canon, dr_copiesSuivre |
| `dr_caretFin` | c | 181 o | (sans commentaire ni indice) | brancherAjout, dr_cahierFocus, dr_corrigerReponse |
| `dr_carteEnGeste` | da | 201 o | (sans commentaire ni indice) | rendreDroiteAtelier |
| `dr_caseCands` | t, src | 268 o | (sans commentaire ni indice) | dr_caseListe, dr_caseSeul |
| `dr_caseListe` | ini, t, choisir, src, qui | 2345 o | (sans commentaire) affiche/emploie : « ; L.title =  · ; L.style.cssText =  » — touche #dr-case-liste | brancherAjout, dr_corrigerReponse, edtAppelIniChoisir, edtAppelIniSaisie (+2) |
| `dr_caseSeul` | t, entree, src | 278 o | (sans commentaire ni indice) | brancherAjout, dr_corrigerReponse, edtAppelIniSaisie |
| `dr_ccGeneree` | e | 107 o | (sans commentaire) affiche/emploie : « )) ·· e.role ===  ·  ·· e.role ===  » | dr_classeSuitOrdre, dr_classeSuitTrame, dr_copieRegle |
| `dr_ccJouees` | journalJ, sources | 426 o | les eids joués d'une copie : journal (`diapo`), `vuMax` et `parDiapo` (clés « séance·eid ») de l'état et du vif | dr_classeSuitTrame, dr_copiesSuivre |
| `dr_ccListe` | x | 160 o | (sans commentaire ni indice) | dr_ccJouees, dr_classeSuitTrame, dr_copieRegle, dr_copiesSuivre |
| `dr_cdtAttend` | — | 466 o | C17 BT (décision de Paul, 12/11 06:46) : la phrase sous « Aller au cahier de textes ▸ ». Avant l'heure du cahier : « Le cahier de textes attend — … ». | dr_cahierPanneau |
| `dr_changerDeClasse` | vers | 2567 o | (sans commentaire) affiche/emploie : « ouverture, une répétition : on n · une heure tels qu » — touche #hou | dr_annulPageRemettre, dr_lancer, dr_recitChargerClasse, lancerRepetition (+1) |
| `dr_chapManque` | id | 875 o | C16 nuit D (MANDAT D, C16 582, 588, 591, 609, 707) : la Relecture — la diapo en grand ; « copier la relecture pour analyse IA » ; ce qui manque à une notion | chapitreHtml |
| `dr_chapitre` | — | 190 o | (sans commentaire ni indice) | arLire, arSeancesDuChapitre, arTexte, dr_chapitreTitre (+21) |
| `dr_chapitreTitre` | — | 70 o | (sans commentaire ni indice) | dr_colCopier, dr_docsPanneau, dr_donneesVues, dr_ouvAlertes (+2) |
| `dr_cheminB` | — | 39 o | (sans commentaire ni indice) | dr_cheminC, dr_heuresDeLaClasse, dr_lancerChemins, dr_lancerNeuf (+3) |
| `dr_cheminBDe` | sk | 95 o | (sans commentaire ni indice) | dr_cheminB, dr_classeSuitAtelier, dr_copiesSuivre, dr_reactivationCheminAvant (+3) |
| `dr_cheminC` | — | 78 o | (sans commentaire ni indice) | cqBnCourant, cqClosVerifier, dr_apresCloture, dr_cheminH (+25) |
| `dr_cheminH` | — | 187 o | (sans commentaire ni indice) | cqBnCourant, dr_absentsDeLaCase, dr_apGeste, dr_apVeiller (+17) |
| `dr_choisirClasse` | slug | 354 o | (sans commentaire) affiche/emploie : «  + ec.chnum +  » | dr_hclasseMenu |
| `dr_choixDe` | c | 108 o | E1 (relecture continue E4, 12:38 → passe complète) : dans « + bloc » et « Envoyer vers… », Entrée choisit — le choix qui a le focus, sinon le premier ; les flèches passent d'un choix à l'autre | — |
| `dr_choixMarquer` | c, x | 151 o | (sans commentaire ni indice) | — |
| `dr_clPeutEcrire` | copie | 734 o | peut-on écrire ? (contrat §5 : ni atelier, ni répétition, ni hors d'une heure lancée, ni en vue tableau) | dr_apPeutEcrire, dr_copieAuto, dr_crAJour, dr_crPrendre (+5) |
| `dr_clSig` | — | 286 o | (sans commentaire) affiche/emploie : «  + JSON.stringify(parDiapo).length +  ·  + JSON.stringify(S.parts ·· []).length +  » | dr_sonneEnvoyer, dr_sonneSig |
| `dr_classe` | — | 2893 o | (sans commentaire) affiche/emploie : « une vraie classe      (ni « _TEST », copié d · en-tête « RÉPÉTITION · … »), PUIS ceux de      la classe d » | arreterRepetition, controleCahier, dr_cahierMini, dr_classeProposee (+12) |
| `dr_classeDuNiveau` | — | 264 o | la classe : ses élèves (« NOM Prénom »), son École Directe, ses prochaines heures | dr_classe |
| `dr_classeProposee` | — | 701 o | la classe proposée : celle de l'heure en cours, sinon celle que l'Atelier a choisie, sinon la première du niveau | dr_heureAVenir, dr_heuresDeLaClasse, dr_lancer, dr_lancerSuite (+1) |
| `dr_classeSi` | el, nom, oui | 95 o | (sans commentaire ni indice) | dr_colEcouter, dr_mkPanneau |
| `dr_classeSuitAtelier` | — | 935 o | (2) une heure qui tourne : la page du pilote suit la trame pour ce qui n'est pas joué, sans toucher la diapo à l'écran ni une saisie (rien sous un geste en cours) ; | — |
| `dr_classeSuitOrdre` | T, E, jouees, ici | 4096 o | CE (C17, Paul 13/11 14:26 : « la copie de classe jamais figée d'avance, toujours puisée dans l'Atelier pour ce qui n'est pas joué ») : | dr_classeSuitTrame |
| `dr_classeSuitTrame` | T | 918 o | (sans commentaire) affiche/emploie : « ordre aussi — ajout, suppression, déplacement de ce qui n » | dr_classeSuitAtelier |
| `dr_classeTest` | — | 423 o | E1 (§12.51, Paul 28/10 10:17 : « en répétition, je dois bien évidemment voir mes élèves de la classe test (charles de gaulle) à droite ») : la classe des gestes d'élève en répétition | — |
| `dr_cleAlerteHtml` | l, ou | 597 o | (sans commentaire) affiche/emploie : « ; return `<div class= ·  style= » | clotureHtml, dr_finRangeeHtml |
| `dr_cleCharger` | — | 237 o | (sans commentaire) affiche/emploie : « ); if (h && h.kind ===  » | dr_cleReverifier |
| `dr_cleDistant` | — | 92 o | (sans commentaire ni indice) | dr_cleEtatFichier, dr_cleOu |
| `dr_cleDuHub` | k | 102 o | (sans commentaire ni indice) | dr_clesDuHub |
| `dr_cleDurees` | — | 511 o | (sans commentaire) affiche/emploie : « ); v.preload =  » | formulaireObjet |
| `dr_cleEtatFichier` | nom | 1014 o | (sans commentaire) affiche/emploie : « l’ordi de classe · ton ordi portable » | alerteVideo, alertesForme, dr_cleVoit, ouvrirOuverture |
| `dr_cleFichiersDe` | indices | 425 o | (sans commentaire ni indice) | clotureHtml, dr_cleMaisonPourquoi, dr_finRangeeHtml, ouvrirOuverture |
| `dr_cleIdb` | op, v | 818 o | (sans commentaire) affiche/emploie : « ); const r = op ===  · ); r.onsuccess = () => res(op ===  » | dr_cleCharger |
| `dr_cleLireDistant` | cb | 117 o | (sans commentaire) hub /site/cle_vue | dr_cleReverifier |
| `dr_cleMaisonPourquoi` | indices | 250 o | (sans commentaire) affiche/emploie : « ) + (l.length > 1 ?  ·  sur la clé : à la maison, l’élève ne l’aura pas — dépose- » | dr_finRangeeHtml |
| `dr_cleMediaHtml` | b, et | 369 o | (sans commentaire) affiche/emploie : «  title= ·  style= » | dr_ouvHtml, rendre |
| `dr_cleMediasBrancher` | mur | 711 o | (sans commentaire) affiche/emploie : « ) ·· x.style.display ===  · ); x.style.display =  » | rendre |
| `dr_cleOu` | — | 162 o | l'appareil qui projette : la fenêtre du tableau ouverte d'ici (l'ordi portable), sinon l'ordi de classe s'il parle (son rapport est frais), sinon ici | alerteVideo, dr_cleEtatFichier, dr_cleMediasBrancher |
| `dr_cleRapporter` | — | 550 o | l'ordi de classe (la vue du tableau distante) dit au site ce qu'il voit — par fichier, rien d'autre ; jamais en mode test | — |
| `dr_cleReverifier` | cb | 207 o | « Revérifier » : relit la clé d'ici et le rapport de l'ordi de classe, puis cb | alerteVideo, ouvrirOuverture |
| `dr_cleSeance` | si | 61 o | (sans commentaire ni indice) | alertesForme, dr_colCle, dr_invConvertirCopie, dr_invRetirerDiapos (+9) |
| `dr_cleVersHub` | k | 86 o | C16 (les correctifs, ㉘) — LE VRAI HUB REFUSE (HTTP 400) TOUTE CLÉ QUI PORTE . # $ [ ] / : | dr_clesVersHub |
| `dr_cleVoit` | nom | 46 o | (sans commentaire ni indice) | alerteVideo, videoAtteignable |
| `dr_cleVoitIci` | nom | 78 o | (sans commentaire ni indice) | alerteVideo, dr_videoBrancher |
| `dr_cles` | — | 146 o | (sans commentaire ni indice) | arTaVersion, arTitresDiapos, dr_cleSeance, dr_dejaPosee (+7) |
| `dr_clesDuHub` | x | 194 o | (sans commentaire ni indice) | dr_sesReprendreEssai, dr_tabAttendre, dr_tabMonter, dr_tabSceneRecue (+1) |
| `dr_clesVersHub` | x | 200 o | (sans commentaire ni indice) | dr_repEmettre, dr_repTrame, dr_sceneAuto, dr_sesScene (+3) |
| `dr_cloreFin` | — | 2187 o | clore : l'étape 7 fait les écritures d'`atDrCloreFin` (H clos, finReel, cours_actif nul), plus le journal et l'état | ouvrirFin |
| `dr_cloreHeureRestee` | slugNeuf, nomNeuf, c | 1733 o | la clôture CERTAINE de l'heure précédente (`_drCloreHeureRestee`, par `dr_lire` : le mode test lit sa copie) | _drCloreHeureRestee, dr_lancerNeuf |
| `dr_clorePoser` | — | 759 o | « ■ Clore l'heure » à côté de « Fin de l'heure » (le « ■ Clore la séance » d'aujourd'hui) : | — |
| `dr_closConfPoser` | R | 2812 o | (sans commentaire) affiche/emploie : « ;       st.textContent =  · ; b.setAttribute( » — touche #dr-clos-conf, #dr-clos-conf-style, #dr-clos-conf-t | dr_annulerHeure, dr_apresCloture |
| `dr_closConfRetirer` | — | 202 o | (sans commentaire) affiche/emploie : « ) b.style.display =  · ; document.documentElement.classList.remove( » — touche #dr-clos-conf | dr_closConfPoser |
| `dr_colAttend` | v | 133 o | la colonne attend pendant un geste (règle du redessin, (c)) : un renommage en cours, un glisser | dr_tout |
| `dr_colBulle` | e, fixe | 720 o | EX (§12.62 (4)) : l'infobulle d'une ligne de la colonne, pour Paul — ce que fait chaque geste (le début reste celui que le banc lit, A84) | voletAtelier |
| `dr_colCle` | — | 164 o | (sans commentaire) affiche/emploie : «  + ec.chnum +  » | dr_colColler, dr_colCopier, dr_colSel, dr_colSelBasculer (+2) |
| `dr_colColler` | i | 1173 o | (sans commentaire) affiche/emploie : «  diapos collées · Diapo collée » | menuAtelierDiapo |
| `dr_colCopier` | eids | 886 o | copier / coller : la copie garde blocs, notions, notes présentateur ; collée, elle prend une identité neuve (ses blocs aussi) | dr_colMenuLot, menuAtelierDiapo |
| `dr_colDeplacerVers` | eids, cibleEid, apres | 1643 o | déplacer (glisser-déposer) : une diapo ou la sélection, avant ou après une autre — identité inchangée ; elle prend l'heure de l'endroit où elle arrive | dr_colEcouter |
| `dr_colDiapos` | eids | 101 o | (sans commentaire ni indice) | dr_colCopier, dr_colDeplacerVers, dr_colMasquer, dr_colMenuLot (+2) |
| `dr_colEcouter` | v | 3174 o | les écouteurs de la colonne : posés une fois (délégation) | dr_tout |
| `dr_colGardeColler` | i | 498 o | (sans commentaire) affiche/emploie : « ; if (!e) return  · ; if (dr_estBilanFin(e)) return  » | dr_colColler, menuAtelierDiapo |
| `dr_colMasquer` | eids, oui | 529 o | masquer / ne plus masquer : la diapo reste dans la trame ; la classe ne la voit jamais (dr_masqueeCachee, l'ordre joué) | brancherDeclare, dr_colMenuLot, menuAtelierDiapo |
| `dr_colMenuLot` | x, y | 2713 o | le menu de plusieurs diapos choisies | menuAtelierDiapo |
| `dr_colOrdre` | — | 141 o | (sans commentaire ni indice) | dr_colEcouter, dr_colSelPlage |
| `dr_colRenommer` | i | 1537 o | renommer, à la place du titre dans la colonne (le même titre que la carte et l'étiquette au tableau) | dr_colEcouter, menuAtelierDiapo |
| `dr_colSel` | — | 140 o | (sans commentaire ni indice) | dr_colEcouter, dr_colMenuLot, dr_colSelBasculer, menuAtelierDiapo (+1) |
| `dr_colSelBasculer` | eid | 261 o | l'ordre de la colonne, telle qu'elle est dessinée | dr_colEcouter |
| `dr_colSelPlage` | eid | 291 o | (sans commentaire ni indice) | dr_colEcouter |
| `dr_colSelVider` | sansDessin | 80 o | (sans commentaire ni indice) | dr_colMenuLot, envoyerVersSeance, menuAtelierDiapo |
| `dr_colSupprimerLot` | eids | 1197 o | supprimer plusieurs diapos d'un geste (les diapos d'ouverture sont retirées, la fin d'heure et le bilan restent) | dr_colMenuLot |
| `dr_commeLeHub` | v | 378 o | C16 (les dernières dettes, ⑰ ; MANDAT-DERNIERES-DETTES §3.6) : LES DEUX COPIES COMPARÉES RANGÉES COMME LE HUB LES RANGE. | dr_canon, dr_empreinteHub |
| `dr_confirmer` | msg, oui, libOui | 230 o | (sans commentaire) affiche/emploie : « ), prim: true, danger: /suppr/i.test(libOui ··  » | dr_colSupprimerLot, dr_invRetirerDiapos, supprimerBloc, supprimerDiapo |
| `dr_contenuPrevuHeure` | h | 731 o | (sans commentaire) affiche/emploie : « );   J.length = 0; J.push({ t: T0, h, type:  · ; } catch (x) { return  » | dr_cahierHorsClasse |
| `dr_copieAuto` | vite | 1093 o | la copie jouée (`C/ecrans`), appelée par `dr_sauve` du socle en régime classe (audit E1, C3) | _drCopieAuto, dr_classeSuitAtelier, dr_copieReporter, dr_hlRejouer (+4) |
| `dr_copieDepuisAtelier` | — | 823 o | (sans commentaire) affiche/emploie : « Séance en classe — retouche dans l’atelier » | dr_sauveMaintenant |
| `dr_copieDuHub` | ecr | 799 o | la lecture (sur place) : le canon revient ; une ligne que la 8.77.1-⑩ aurait changée revient dans ses textes ; | dr_jouerCopie, dr_lireJoue, dr_reprendre, dr_sesAppliquer (+2) |
| `dr_copieEtatDuHub` | S0, E | 1175 o | (sans commentaire ni indice) | dr_jouerCopie, dr_lireJoue, dr_reprendre, dr_sesAppliquer (+1) |
| `dr_copieEtatPourHub` | C, E | 925 o | ce que la classe a écrit (S.copie : { heure: { eid: { bid: { t, el: { indice: texte }, f } } } }), au hub et du hub — le parcours et les compétences seulement | dr_etatHeure |
| `dr_copieMemoire` | classeSlug | 288 o | (sans commentaire ni indice) | dr_envelopperJouer |
| `dr_copiePourHub` | ecr | 265 o | l'écriture : la copie (un tableau d'écrans, déjà cloné) telle qu'elle part au hub | atDrJouer, dr_copieAuto, dr_copieDepuisAtelier, dr_reactApresCloture (+2) |
| `dr_copieRegle` | trame, copie, jouees | 1421 o | (sans commentaire) affiche/emploie : « est pas joué, dans l · Atelier (la version de l » | dr_classeSuitOrdre, dr_copiesSuivre |
| `dr_copieReporter` | h | 218 o | (sans commentaire ni indice) | — |
| `dr_copieTouchee` | quoi | 821 o | (sans commentaire) affiche/emploie : « une diapo que si le journal dit qu · autre de l » | ecrireDansDiapo, marquerModif |
| `dr_copiesSuivre` | k, essai | 2804 o | (sans commentaire) affiche/emploie : « écriture de la trame n · écriture de la trame du geste suivant — le navigateur n » — hub /site/cours_actif | dr_copiesSuivrePlanifier |
| `dr_copiesSuivrePlanifier` | k | 190 o | (sans commentaire ni indice) | dr_syncEcrire |
| `dr_corrigerReponse` | j | 3729 o | (sans commentaire) affiche/emploie : « ).slice(0, 80))} » ?</h4><div class= · )} » — aucun élève de la liste.`}</div><div class= » — touche #dr-case-liste, #dr-corr-ini, #dr-corr-ok | — |
| `dr_cotesTableau` | — | 465 o | les interfaces du socle, telles que l'autre document (la fenêtre du tableau) les lit : sur sa projection DATA | — |
| `dr_coursActif` | — | 328 o | le pointeur du cours (`sesCoursEcrire`/`sesCoursFermer`, même forme qu'aujourd'hui) et la clôture certaine | dr_cloreFin, dr_coursEcrire, dr_coursIci, dr_reprendreQuandPret |
| `dr_coursActifEffacerSi` | sig | 189 o | efface le pointeur SEULEMENT s'il désigne encore l'heure close (`_drCoursActifEffacerSi`, par `dr_lire`) | _drCoursActifEffacerSi, dr_annulerHeure, dr_cloreHeureRestee, dr_lanceAnnuler |
| `dr_coursEcrire` | — | 708 o | C16 (lot 2c) : une heure reprise garde la date de sa case, rattrapée ou non | dr_lancerNeuf, dr_reprendre, sesCoursEcrire |
| `dr_coursFermer` | — | 416 o | (sans commentaire) affiche/emploie : « Le cours est clos · image du mode test reste jusqu » — hub /site/cours_actif | dr_cloreFin, sesCoursFermer |
| `dr_coursIci` | — | 116 o | (sans commentaire ni indice) | dr_annulerHeure, dr_coursMiroir, dr_crPrendre, dr_lanceAnnuler (+5) |
| `dr_coursMiroir` | — | 129 o | C16 (lot 1, 359) : | — |
| `dr_crAJour` | k, ecrire | 3028 o | (sans commentaire) affiche/emploie : « heure n · l’heure close » | dr_etatAuto, dr_journalAuto, dr_traceAuto |
| `dr_crChemin` | k | 136 o | (sans commentaire) affiche/emploie : «  ? dr_cheminC() +  ·  ? dr_cheminC() +  » | dr_crEnrNoter |
| `dr_crCle` | x | 108 o | (sans commentaire ni indice) | dr_crCompleterClos, dr_crJournalReuni, dr_crPrendre |
| `dr_crCompleterClos` | v | 1952 o | L'HEURE CLOSE AILLEURS, PRISE PAR CETTE PAGE (`dr_sesClosAilleurs`) : l'état vivant reçu est le plus récent de l'heure. | dr_sesClosAilleurs |
| `dr_crDire` | t | 77 o | (sans commentaire ni indice) | dr_crAJour, dr_crCompleterClos, dr_crJournalReuni, dr_crPrendre (+1) |
| `dr_crEnrNoter` | k | 310 o | (sans commentaire ni indice) | dr_crAJour |
| `dr_crEnrPanne` | k | 214 o | (sans commentaire ni indice) | dr_crAJour |
| `dr_crEnrRendre` | k | 213 o | (sans commentaire ni indice) | dr_crAJour |
| `dr_crJournalReuni` | C, jr, libelle, garde | 727 o | LA CLÔTURE ET L'HEURE CLOSE À L'OUVERTURE DE LA SUIVANTE : leur journal part réuni à celui du hub (ce qu'un autre appareil y a mis et que cette page n'a pas reçu n'est jamais effacé). | dr_cloreFin, dr_lancerNeuf |
| `dr_crLire` | ch, q | 155 o | le dernier écrit du journal : sa clé (le nombre d'entrées − 1) et sa date — lu au vrai hub, en GET, le 17/11 | dr_crAJour, dr_crCompleterClos, dr_crJournalReuni, dr_crPrendre |
| `dr_crPage` | — | 233 o | ce que la page connaît : l'heure logique la plus récente qu'elle a vue ou envoyée, son journal (entrées, date la plus récente) | dr_crAJour |
| `dr_crPrendre` | C, H, hub, pg, att | 1888 o | prendre le hub : la clôture faite ailleurs ; l'état vivant ; le journal | dr_crAJour |
| `dr_crRearmer` | ks, ms | 313 o | (sans commentaire ni indice) | dr_crAJour, dr_crPrendre |
| `dr_creneauApres` | — | 6133 o | (sans commentaire) affiche/emploie : « ); if (!rel ·· typeof S !==  ·  ·· !S) return;   try { document.querySelectorAll( » — touche #rel, #rel-titre | dr_creneauEnvelopper |
| `dr_creneauAvantED` | — | 179 o | (sans commentaire ni indice) | dr_creneauFinED |
| `dr_creneauAvantLire` | — | 1438 o | C17 BC, dette 2 (règle de Paul : reprise exacte à la réouverture) : | — |
| `dr_creneauCle` | face, ch | 27 o | (sans commentaire ni indice) | dr_creneauApres |
| `dr_creneauComposer` | parts, cle | 5978 o | (sans commentaire) affiche/emploie : « :scope >  · ), sous = q( » | dr_creneauApres, dr_creneauFinED |
| `dr_creneauDit` | cle, jour | 231 o | C17 mandat BF (Paul, 10/11 : « Tu as mis à la suite les deux "ce qu'on a fait aujourd'hui", sans mention qu'on a commencé la séance 2 à la suite » ; | dr_creneauApres, dr_creneauComposer |
| `dr_creneauED` | P | 607 o | la copie pour École Directe du récit composé : l'ouverture, puis chaque partie (le passage, son titre, son récit sans le travail, son bilan) — ni le travail à faire, ni les absents | — |
| `dr_creneauEnvelopper` | — | 962 o | une partie qui ne se lit pas en 12 s : retour à la séance d'où l'on est parti, elle seule (`tente`) | — |
| `dr_creneauFinED` | html0 | 1126 o | la copie de la fin de l'heure (étape 6) quand une séance a été jouée plus tôt dans ce créneau : la même composition, à partir des parties gardées au hub (`recitED`) et de celle-ci | ouvrirFin |
| `dr_creneauInfo` | chemin | 594 o | (sans commentaire) affiche/emploie : « )); if (!m ·· typeof EDT_CHAP !==  ·  ·· typeof edtListe !==  » | dr_creneauComposer |
| `dr_creneauLib` | — | 149 o | (sans commentaire) affiche/emploie : «  + dr_cdtHm(x.fin) :  · ; } catch (e) { return  » | dr_cahierPanneau |
| `dr_creneauOuvrir` | x | 995 o | C17 BD : le chemin de la séance (…/deroule_joue/<classe>), sans l'heure | dr_creneauApres |
| `dr_creneauParts` | h | 625 o | (sans commentaire) affiche/emploie : «  + m[5]) ·· []; const ici = C +  » | dr_creneauApres |
| `dr_creneauPropose` | — | 273 o | le créneau proposé quand on n'est pas passé par l'EDT : celui où l'on est, sinon le prochain du jour, sinon le 3e (la tête d'aujourd'hui) | dr_lancer, dr_lancerSuite, dr_proposer |
| `dr_creneauSeance` | c | 166 o | C17 BF : l'intitulé est le créneau (jour, début-fin), le même depuis chaque séance (avant : « heure 2 » depuis la séance 1, « heure 1 » depuis la séance 2) | dr_creneauApres, dr_creneauOuvrir |
| `dr_cssTableau` | — | 315 o | le CSS du déroulé, en texte, pour l'autre document (la fenêtre du tableau) | — |
| `dr_ctx` | — | 1099 o | le contexte : le chapitre ouvert, la séance de la colonne, l'heure de cours | dr_annulerCle, dr_appliquerHeures, dr_brancherDepotImage, dr_cheminB (+14) |
| `dr_cuireCopie` | ecrans, copie, avant | 625 o | (sans commentaire ni indice) | dr_copieReporter, dr_jouerCopie |
| `dr_dansHeureJouee` | i, h | 331 o | (sans commentaire) affiche/emploie : « heure h telle qu » | chapitreHtml |
| `dr_dansLH` | x, h | 317 o | (sans commentaire) affiche/emploie : « heure h si elle porte h et vient après son lancement : ce qu · atelier ou avant de lancer n » | chapitreHtml, dr_JH, dr_papierFiches, dr_recitCitations (+10) |
| `dr_dcDe` | et, mur | 600 o | le décompte à dessiner sur ce mur : au tableau, celui de l'état reçu (3 s après la fin au plus : un pilote parti ne laisse pas le bandeau) ; au pilote, sur sa diapo, celui du gel | rendre |
| `dr_dcHtml` | dc, pilote | 423 o | (sans commentaire) affiche/emploie : « dr-decompte${pilote ?  ·  data-f= » | rendre |
| `dr_dcMaintenant` | dc | 696 o | (sans commentaire ni indice) | dr_dcReste |
| `dr_dcNombre` | reste | 55 o | (sans commentaire ni indice) | dr_dcHtml, dr_dcTic |
| `dr_dcReste` | dc | 75 o | (sans commentaire ni indice) | dr_dcDe, dr_dcHtml, dr_dcTic |
| `dr_dcTic` | — | 672 o | le tic : le nombre de chaque bandeau (le texte seulement, comparé avant d'écrire) ; au pilote, la fin du décompte quand l'heure est passée (aussi après un rechargement) | dr_decompteLancer |
| `dr_debutPropose` | creneau | 154 o | le début proposé : maintenant s'il est dans le créneau, sinon son début (`atDebutPropose`) | dr_lancer, dr_lancerChemins, dr_lancerSuite, dr_proposer (+1) |
| `dr_decCetteHeure` | d | 70 o | ㊳ (C16, mandat de la fin d'heure §3.1-3.2 ; Paul, 23:11 : « elle liste les diapos non faites de l'activité en cours, puis après les activités suivantes entières ») — LA FIN D'HEURE COMPTE EN DIAPOS. | dr_finDecBrancher, dr_finDefauts, dr_finResume, dr_resteHeure |
| `dr_decisionsSuivre` | — | 554 o | réveil n°5, A4-2 (C1 7.0 ter) : | tick |
| `dr_decompteFin` | — | 440 o | (sans commentaire ni indice) | dr_dcTic |
| `dr_decompteLancer` | — | 1415 o | (sans commentaire ni indice) | dr_sonneCahier |
| `dr_dejaPosee` | b | 240 o | (sans commentaire ni indice) | dr_rappelDetecter |
| `dr_demarrer` | — | 227 o | (sans commentaire) affiche/emploie : « ); if (ho && !S.lancee) ho.textContent =  » — touche #hou | atVuesPoser |
| `dr_derouleDe` | sk, brut | 3112 o | (sans commentaire) affiche/emploie : « heure posée à la lecture ne s · ouverture que Paul n » — ECRIT au hub | dr_lireSousObjets, dr_sauveMaintenant, dr_syncComparer, dr_syncEcrire (+1) |
| `dr_devoilerQuestionsRepondues` | — | 401 o | E1 (réveil n°3, 5) : une question qui reçoit une réponse (la case de participation, ou la ligne de réponse) se dévoile — la réponse part au tableau au fil de la frappe (C1 4.2) ; | dr_tout |
| `dr_diapoVierge` | h | 112 o | EX (§12.62 (2), Paul 28/10 « 94 oui ») : | insererDiapoApres, insererDiapoAvant |
| `dr_diaposJouees` | h | 213 o | C16 AM (ordre de la conscience) : | dr_elevesParole, ouvrirOuverture |
| `dr_dimensionnerZone` | — | 289 o | (sans commentaire) affiche/emploie : « ; document.documentElement.style.setProperty( » | dr_monter |
| `dr_dire` | msg | 158 o | (sans commentaire ni indice) | ajouterBloc, brancherDeclare, brancherDocs, choixObjet (+18) |
| `dr_docEtat` | id | 687 o | l'état d'un document montré (S.doc → et.doc) : | brancherDocs, dr_docsPanneau |
| `dr_docEtatFiche` | ref, uid, fi, fe | 493 o | (sans commentaire) affiche/emploie : « ), type:  · , chapitre: cv.chapitre ··  » | dr_docsPanneau |
| `dr_docFeuilleBrancher` | mur, et | 1934 o | C16 (mandat AQ, Paul 08/11) — une feuille du site projetée par « ⋯ » → « Documents de la séance… » suit la règle de la fiche de la diapo : | rendre |
| `dr_docHtmlRef` | doc | 1790 o | (sans commentaire) affiche/emploie : « un autre chapitre, dit sa feuille */   const grand =  · affiche */     corps = fh != null ? `<iframe class= » | docHtml |
| `dr_docsAutresFeuilles` | — | 1319 o | (sans commentaire) affiche/emploie : «  + (c.title ·· ( ·  + (i + 1))); if (c.uid) parUid[c.uid] = nom; parUid[n +  » | dr_docsPanneau |
| `dr_docsFeuilleHtml` | fe | 931 o | (sans commentaire) affiche/emploie : «  data-fiche= ·  data-fiche-k= » | dr_docsPanneau |
| `dr_docsPanneau` | l | 5471 o | (sans commentaire) affiche/emploie : « ; const f = $( · ); f.style.width =  » | ouvrirDocs |
| `dr_docsTete` | t, s | 232 o | (sans commentaire) affiche/emploie : « >${dr_esc(t)}</div>${s ? `<div style= » | dr_docsPanneau |
| `dr_documents` | — | 253 o | (sans commentaire ni indice) | alertesForme, arreterRepetition, brancherDocs, devoiler (+6) |
| `dr_donneesVues` | — | 296 o | (sans commentaire ni indice) | — |
| `dr_duHub` | x | 564 o | (sans commentaire) affiche/emploie : «  in o) { const i = (o.eid != null && typeof indexDe ===  » | dr_jouerCopie, dr_lireJoue, dr_reprendre, dr_sesAppliquer (+1) |
| `dr_echeanceCalendrier` | x, y, fini | 967 o | (sans commentaire) affiche/emploie : « ); i.type =  · ; const t = new Date(); i.min = t.getFullYear() +  » | — |
| `dr_echeanceChoisir` | iso, depuis | 376 o | « Autre date… » : un calendrier (le sélecteur de date du navigateur), n'importe quel jour à partir d'aujourd'hui ; la date choisie devient l'échéance | dr_echeanceCalendrier |
| `dr_echeanceEnClair` | slug, iso | 670 o | (sans commentaire) affiche/emploie : « )); if (!m) return String(iso ··  ·  + d.getDate() +  » | dr_prochainesEch |
| `dr_echeanceHorsClasse` | h | 649 o | E1 (§12.38-3, registre 13 · 83 ; Paul 23:16 « les diapos de cahier de texte sont vides ») : la diapo « Cahier de textes » HORS DE LA CLASSE (l'Atelier, la répétition). | dr_cahierHorsClasse |
| `dr_ecouleS` | t0 | 173 o | C16 (lot 2c) : le temps joué (le chrono), en secondes — une heure reprise un autre jour que sa case compte depuis l'origine de son horloge (z), le temps déjà joué avant la fermeture compris ; | dr_reprendre, dr_sesAppliquer |
| `dr_ecouteDoc` | type, fn, opt | 109 o | les écoutes globales de la maquette (clavier, souris, fenêtre) ne valent que quand le déroulé est à l'écran : ailleurs dans le site, ← → espace G N T L R n'appartiennent pas au déroulé | dr_tirer |
| `dr_ecouteWin` | type, fn, opt | 129 o | (sans commentaire ni indice) | — |
| `dr_ecrDeLaTrame` | e | 475 o | pour etatDiapo() (crochet du socle) : « à écrire » préparé dans la trame, en éléments de la diapo ('b'+bi pour un bloc, k pour une étape) | dr_aEcrireAtelier, dr_annuler, dr_ecrResynchro, dr_selEcrire |
| `dr_ecrElements` | els, k | 253 o | CK : les éléments d'une diapo que désigne une clé « à recopier » du pilote — un rang (`els[k]`), « b<bloc>.<paragraphe> », « b<bloc> » (tout le bloc) | dr_recitCitations |
| `dr_ecrLib` | x | 376 o | CK : le nom d'une marque « à recopier » dans le fil de la Relecture — « élément 3 », « paragraphe 2 de la fiche », « le bloc 1 » ; avant : `x.k + 1` (« b0.11 ») | passeHtml |
| `dr_ecrResynchro` | avant | 253 o | (E4 · relecteur continu B2) ↶ après « Marquer à écrire » : l'écran suit la trame — les ✍ venus de la trame sont recalculés (lisait : la donnée annulée, les ✍ restés) | dr_annuler |
| `dr_ecranVu` | e | 158 o | (sans commentaire ni indice) | arreterRepetition, dr_tabVignetteNourrir, dr_versMur, pousser |
| `dr_ecrire` | chemin, valeur, libelle, cb | 402 o | (sans commentaire) affiche/emploie : « , ou = libelle ··  · ;   if (typeof mjpcEcrireRest !==  » — ECRIT au hub | dr_absentsDeLaCase, dr_annulRemettre, dr_annulerHeure, dr_apGeste (+25) |
| `dr_ecrireIci` | — | 1118 o | CK (Paul, captures CJ 1-apres, validées le 16/11) : ✍ comme G, S, A — on sélectionne des mots dans une ligne (ou on y met le curseur), puis ✍ : | — |
| `dr_ecritsSeulement` | E | 453 o | E1 (relecteur neuf n°2) : un champ posé par défaut à la lecture (etapes, el, marques, txt) reste caché tant qu'il est vide — une frappe dans la diapo 1 écrivait « etapes: | dr_derouleDe |
| `dr_editeMarque` | mk, posee | 984 o | l'ancien gardait l'outil armé : le panneau le réarme d'un clic | dr_poseMk |
| `dr_edtAssurer` | — | 495 o | l'EDT chargé au lancement (même sans passer par lui) : les prochaines heures de la classe deviennent lisibles (échéance, « À relire — ») | dr_frontiereHorsClasse, dr_lancerNeuf, dr_proposer, dr_sourceSeance |
| `dr_edtPret` | — | 209 o | réveil n°13 : aussi les chapitres du niveau (`EDT_CHAP`) — sans eux, la projection de l'EDT dit « aucune séance prête » partout | dr_proposer, dr_sourceSeance |
| `dr_edtRelire` | cle | 634 o | réveil n°5, A4-4 (C1 6.5, 8.6) : la case close ouvre la Relecture de CETTE heure — la séance, la classe et l'heure de sa trace ; | edtPeindreModale |
| `dr_edtReprendre` | cle | 1267 o | (sans commentaire) affiche/emploie : « La trace de cette heure est introuvable. · Cette heure a été close : elle ne se reprend pas. » | edtPeindreModale |
| `dr_eidReactivation` | h, sk | 127 o | E1 (§12.25 (3)) : l'eid de la diapo de réactivation construite en classe (E4), posé par le socle, stable comme celui de la fin d'heure — une par heure et par séance, jamais un rang | dr_poserEidReactivation |
| `dr_elevesParole` | h | 221 o | (sans commentaire ni indice) | ouvrirOuverture |
| `dr_empreinte` | x | 168 o | le témoin « déroulé intègre » (R9) : l'empreinte de ce qui a été écrit, comparée à ce que le hub rend | dr_copieAuto, dr_copieDepuisAtelier, dr_empreinteHub, dr_fusionCopie (+2) |
| `dr_empreinteHub` | x | 78 o | les mêmes fonctions que la voie (b) (sas, reprise/8771, d6f2957) : une liste rangée par ses rangs, les clés triées | dr_copieAuto, dr_recitEmpreinteSansMaj, dr_temoinIntegre |
| `dr_enchAbsents` | x, n | 557 o | les absents de la séance d'avant entrent dans l'appel de la nouvelle (et dans `H/absentsPar`, comme un geste d'appel de cet appareil) — une fois l'heure lancée et son appel prêt | dr_enchLancer |
| `dr_enchDecalage` | h0 | 349 o | C16 mandat AG2 (ordre de la conscience) : | dr_enchainer |
| `dr_enchLancer` | x | 3136 o | (sans commentaire) affiche/emploie : «  · séance faite · La séance faite (« ▶ Séance suivante dans cette heure ») » — ECRIT au hub | dr_apresCloture |
| `dr_enchPageNeuve` | — | 972 o | (sans commentaire) affiche/emploie : « heure lancée — l » | dr_enchLancer |
| `dr_enchPoser` | — | 1167 o | (sans commentaire) affiche/emploie : « ; b.style.display =  · ; b.textContent =  » — touche #bcoche, #dr-ench | — |
| `dr_enchRelireSuite` | — | 1243 o | « Relire cette heure » d'une case jouée par deux séances : le premier récit, puis « ▶ La suite de cette heure » ouvre le suivant | — |
| `dr_enchRepVue` | e, i | 269 o | C16 mandat V3 : en répétition, rien n'est marqué vu (vuMax, p6) : la diapo est faite si la répétition l'a montrée en entier (S.repVu, posé par `pousser`) — la même règle que `finie` | dr_enchSeanceFaite |
| `dr_enchRepetition` | v | 3676 o | C16 mandat V3 : le passage se fait sur CET appareil, la répétition de la suivante remplace la sienne — `DR_ENCH.rep` le temps du passage : | dr_enchainer |
| `dr_enchSeanceFaite` | — | 422 o | (sans commentaire) affiche/emploie : «  ·· e.role ===  » | dr_enchVisible |
| `dr_enchSuivante` | — | 2482 o | (sans commentaire) affiche/emploie : « ) : (AT_DR_COURS.classeNom ··  · ordre (pas la séance commencée d » | dr_enchPoser, dr_enchainer |
| `dr_enchVisible` | — | 580 o | (sans commentaire) affiche/emploie : « heure de classe) ; V7 (C16, Paul 06/11 04:37) : la fin de l » | dr_enchPoser, dr_enchainer |
| `dr_enchVoletApresScene` | n | 256 o | C17 BT (mesuré CPU ×6, profil du pilote) : la colonne (2,5 s) partait avant la scène de la séance suivante (son minuteur, armé après elle, passait derrière) — le tableau distant attendait la colonne. | dr_enchRepetition, dr_lancerNeuf |
| `dr_enchVoletRendre` | — | 130 o | (sans commentaire ni indice) | dr_enchVoletApresScene |
| `dr_enchainer` | — | 2216 o | le clic : la clôture de « ■ Clore l'heure » (sa garde comprise), puis `dr_apresCloture` lance la suivante au lieu d'ouvrir l'emploi du temps | dr_enchPoser |
| `dr_enrCompte` | chemin | 136 o | (sans commentaire ni indice) | dr_enrDebut |
| `dr_enrDebut` | chemin, libelle, re | 156 o | (sans commentaire) affiche/emploie : « , lib: libelle ··  » | dr_crEnrNoter, dr_enchLancer, dr_fileMettre, dr_paquetPatch |
| `dr_enrFin` | chemin, n, issue | 582 o | (sans commentaire) affiche/emploie : «  : (issue && issue.etat === MJPC_ISSUE.REFUSEE ?  » | dr_crEnrPanne, dr_enchLancer, dr_filePomper, dr_paquetPatch |
| `dr_entete` | h | 290 o | l'entête de l'heure : la classe, le créneau, l'heure n/N, la séance | dr_cloreFin, dr_lanceFin, dr_reprendre, lancerHeure |
| `dr_enteteLong` | h | 229 o | relecteur neuf n°1 : l'entête longue était coupée à 119 px | dr_entete |
| `dr_envelopperJouer` | — | 226 o | (sans commentaire ni indice) | dr_demarrer |
| `dr_estCetteSeance` | chCle, snum | 299 o | (sans commentaire ni indice) | dr_heuresDeLaClasse, dr_proposer |
| `dr_estInvariable` | e | 48 o | (sans commentaire ni indice) | deplacerDiapo, dr_colBulle, dr_colMenuLot, dr_colSupprimerLot (+10) |
| `dr_estLaTrame` | E, sk | 277 o | (sans commentaire ni indice) | dr_normaliserTrame |
| `dr_estNotion` | id | 29 o | (sans commentaire ni indice) | ouvrirFin |
| `dr_estOuvertureTete` | e | 53 o | (sans commentaire ni indice) | menuAtelierDiapo |
| `dr_etatAtelierMaintenant` | force | 446 o | (sans commentaire) affiche/emploie : « , dr_etatHeure(),  · , () => { if (typeof dr_temoinEnregistre ===  » | dr_etatDepuisAtelier, voir |
| `dr_etatAuto` | vite | 366 o | CR (617) : relu d'abord | dr_copieAuto, p8EcrireCopie, p8EcrireCopieChamp, p8Retirer (+1) |
| `dr_etatDepuisAtelier` | — | 500 o | (sans commentaire) affiche/emploie : « atelier est ouvert — l · E2 (dr_etatHeure) se tait tant que l » | ecrireDansDiapo |
| `dr_etatHeure` | — | 792 o | (sans commentaire) affiche/emploie : « heure de chaque diapo (les frontières) et l · heure telle qu » | dr_cloreFin, dr_etatAtelierMaintenant, dr_etatAuto, dr_heureLocaleObjet (+1) |
| `dr_etatRempli` | s | 578 o | (sans commentaire ni indice) | dr_lireJoue, dr_reprendre, dr_sesAppliquer, dr_sesPoserAutour |
| `dr_etiquetteDe` | et | 320 o | §12.74 (2) : l'étiquette entière de la diapo montrée (« Activité n — titre », la correction en direct comprise), calculée au pilote qui a les activités du chapitre ; | dr_scene, dr_tabAvecEtiquette, dr_tcMaj |
| `dr_fenetre` | — | 236 o | E1 : la fenêtre du tableau, où qu'elle ait été ouverte — celle de la maquette (fenetreMur) ou celle d'E3 (DR_TAB.fen, ?vue=tableau&local=1) : pousser, la fiche, l'arrêt de la répétition y envoient | dr_auMur |
| `dr_feuilleCharger` | ref | 869 o | CN : la feuille venue se pose dans les autres copies par la page (au calme ; une copie changée ici n'est pas remplacée) | dr_docEtat, dr_docEtatFiche, dr_docHtmlRef, dr_feuilleDoc |
| `dr_feuilleDoc` | r | 355 o | les feuilles du chapitre encore en lecture au hub | alertesForme, dr_feuilles, dr_ficheVive |
| `dr_feuilleHtml` | ref, ctxVue, uid | 738 o | (sans commentaire) affiche/emploie : «  + JSON.stringify(ctxVue ·· null) + (uid ?  » | dr_docHtmlRef |
| `dr_feuillePoser` | ref, d | 284 o | (sans commentaire ni indice) | cnPoser, dr_feuilleCharger, dr_feuilleRecue, dr_tabRecevoir |
| `dr_feuilleRecue` | ref, v | 337 o | BB (C17) : une feuille est LUE une fois quand on la demande (listes, « Fiche… », « À régler », vignettes) ; | dr_feuilleCharger, dr_feuillesSuivre |
| `dr_feuilleRedessiner` | — | 695 o | AW (C17, règle permanente de Paul : une page ne dépend jamais d'un rechargement) — chaque feuille montrée (fiche pointée, feuille projetée) est ABONNÉE à sa source au hub (`dr_sesEcouter` : | cnRedessiner, dr_feuilleRecue |
| `dr_feuilleRedessiner0` | — | 223 o | (sans commentaire ni indice) | dr_feuilleRedessiner |
| `dr_feuilles` | — | 1135 o | AW : la feuille abonnée d'abord (la vérité du hub), puis la liste du site | dr_docsAutresFeuilles, dr_docsPanneau, dr_donneesVues, formulaireObjet |
| `dr_feuillesAffichees` | — | 775 o | (sans commentaire ni indice) | cnPoser, dr_feuillesSuivre |
| `dr_feuillesSuivre` | — | 772 o | (sans commentaire) hub /site/atelier/documents/ | dr_feuillesSuivreBientot |
| `dr_feuillesSuivreBientot` | — | 158 o | (sans commentaire ni indice) | dr_feuilleCharger |
| `dr_ficheDeDoc` | id, d, uid | 1298 o | AZ (C17, mandat 09/11) : une feuille porte des fiches (`d.fiches` = {uid: {titre, ordre}}, chaque case de contenu d'une fiche porte `fiche: uid`) — uid donné : la fiche seule (ses cases) ; sans uid : | dr_ficheVive, dr_fichesDeDoc |
| `dr_ficheDefile` | mur, et | 610 o | C16 (mandat AQ, Paul 08/11 19:34 et 20:29 : « Les fiches ne doivent pas être en page mais en Scroll long. | paginer |
| `dr_ficheDevoiler` | sens | 174 o | (sans commentaire ni indice) | devoiler, revoiler |
| `dr_ficheEcrire` | k | 224 o | C16 (mandat AQ) : la fiche ouverte est entière — ▶ et ◀ n'y dévoilent ni n'y retirent rien (✕ ou Échap la referme) | dr_ecrireIci |
| `dr_ficheEnLigne` | b | 132 o | une fiche du site porte son propre texte (titre, définition, corps) : la trame réelle n'a aucune fiche liée à une feuille (le lien de la maquette était simulé) | alertesForme, rendre |
| `dr_ficheMolette` | ev | 512 o | (sans commentaire) affiche/emploie : « ); const c = m && m.querySelector( » | — |
| `dr_ficheOuverte` | — | 135 o | E1 (R14, la couche commune) la fiche ouverte se pilote comme une diapo — l'ancien moteur (elems d'une fiche ouverte, marqueFiche) : | dr_ficheDevoiler, dr_ficheEcrire |
| `dr_ficheSaute` | e, d, sens | 454 o | BY (C17, Paul 12/11) — les paragraphes d'une fiche se dévoilent ensemble : au sens 1, si l'élément suivant est d'une fiche, nDev saute après le dernier paragraphe de cette fiche ; | devoiler, revoiler |
| `dr_ficheVive` | b | 425 o | le bloc tel qu'il se montre : la fiche pointée, lue dans sa feuille (sans toucher au bloc : ce qu'il portait avant reste gardé) | dr_blocVu, dr_ficheDevoiler, ouvrirFiche, rendre |
| `dr_fichesDeDoc` | id, d | 215 o | (sans commentaire ni indice) | dr_docsAutresFeuilles, dr_feuilles |
| `dr_filBloque` | — | 380 o | les flèches ne vont pas à la colonne quand un menu, une palette ou une fenêtre du déroulé les prend, ni après la clôture de l'heure (dr-classe.js bloque alors ← → : la classe n'est plus là) | dr_filColonneTouche, dr_filMolette |
| `dr_filColonneTouche` | ev | 569 o | l'écoute du clavier du déroulé (dr-socle.js) la consulte avant →, ← : rend vrai si la flèche est pour la colonne | — |
| `dr_filDe` | si, di | 508 o | { r, n, y } : le rang (0 = la première), le nombre de diapos, la hauteur du point (0 en haut, 1 en bas) ; | dr_filPour |
| `dr_filEnJeu` | — | 106 o | C16 (les dernières dettes, ⑱ ; MANDAT-DERNIERES-DETTES §3.7, Paul 02/11 07:48 : « Dès qu'un diapo est lancé, la façon d'avancer c'est soit dévoiler, soit gel. | dr_filColonneTouche, dr_filMarquer, dr_filMolette, dr_pageEnJeu (+1) |
| `dr_filGardeAcceptee` | — | 58 o | 4 · la garde (dr-socle.js, dr_garde) : | — |
| `dr_filGardeLibre` | — | 98 o | (sans commentaire ni indice) | dr_garde |
| `dr_filHtml` | fil, sombre | 460 o | le dessin : sur le bleu nuit, les couleurs du canon 4 ; sur une diapo claire, le bleu nuit — les deux dans la charte (DR_CHARTES, dr-ouverture.js) | dr_filPour |
| `dr_filMarquer` | — | 126 o | 2 · la colonne a la main : un clic dedans la lui donne, un clic ailleurs la lui reprend (la garde « La classe te suivrait » n'est pas « ailleurs » : c'est elle qui laisse passer la flèche) ; | — |
| `dr_filMolette` | ev | 742 o | 3 · la molette sur la vue centrale (l'écoute de #murcadre, dr-socle.js, la lui passe hors du cahier de textes, de la loupe et de Ctrl) : | — |
| `dr_filMontrer` | — | 409 o | la vignette ou la ligne courante reste visible dans la colonne (au plus près : rien ne bouge si elle se voit déjà) | dr_adrRetomber, dr_filPas |
| `dr_filOrdre` | — | 473 o | 1 · le rang : les diapos que la classe voit dans la séance, heure après heure (l'ordre de chaque heure, `ordreHeure`, figé à son lancement) ; | dr_filDe |
| `dr_filPas` | sens, source | 2049 o | un pas dans la colonne (`sens` : +1 la suivante, -1 la précédente) ; `source` : 'fleche' ou 'molette' (la molette passe d'abord les pages de la diapo) | dr_filColonneTouche, dr_filMolette |
| `dr_filPour` | et, sombre | 193 o | le fil d'un rendu (`rendre`, dr-socle.js) : celui que l'état apporte (le pilote l'y met ; la fenêtre du tableau et le tableau distant le reçoivent) ; | rendre |
| `dr_fileCle` | chemin | 143 o | (sans commentaire ni indice) | dr_fileDe, dr_fileEnvois, dr_fileLibre |
| `dr_fileDe` | chemin | 133 o | la génération d'une écriture : l'ordre où la page les a demandées | dr_fileMettre, dr_fileRenvoyer |
| `dr_fileEnvois` | chemin | 67 o | (sans commentaire ni indice) | dr_syncEcrire, dr_syncLire |
| `dr_fileLibre` | chemin | 81 o | la trame est-elle au repos (rien en vol, rien qui attend) ? `envois` : le nombre d'envois partis (une relecture compare avant / après) | dr_syncEcrire, dr_syncLire |
| `dr_fileMettre` | job | 646 o | (sans commentaire ni indice) | dr_ecrire, dr_fileRenvoyer |
| `dr_filePomper` | f | 1285 o | (sans commentaire) affiche/emploie : « ;   mjpcEcrireRest(url, { method:  · , headers: {  » — ECRIT au hub | dr_fileMettre |
| `dr_fileRejouer` | — | 116 o | (sans commentaire ni indice) | dr_fileVeiller |
| `dr_fileRenvoyer` | job | 544 o | renvoyer une écriture que le réseau n'a pas prise — seulement si rien de plus récent n'est parti ou n'attend pour son chemin (le plus récent porte tout) | dr_fileMettre, dr_filePomper, dr_fileRejouer |
| `dr_fileVeiller` | — | 258 o | (sans commentaire ni indice) | dr_filePomper |
| `dr_finAvecCahier` | — | 233 o | (sans commentaire) affiche/emploie : «  && !(e.blocs ·· []).some(b => b && b.t ===  · )) { e.blocs = (e.blocs ·· []).concat([{ t:  » | dr_reprendre, lancerHeure |
| `dr_finCleDe` | e, x | 81 o | la clé qu'écrit le bouton du haut (ou le défaut) pour une diapo : la sienne si elle a déjà sa propre décision (même d'une heure d'avant : elle prime, `decisionDe`), sinon celle de sa ligne (`ecrire`) | dr_finDecBrancher, dr_finDefauts |
| `dr_finCocheHtml` | — | 363 o | C16 mandat AB (850) : la phrase de la coche du bilan dans le panneau de fin d'heure — une seule fonction ; dr_tout la redessine dès que la coche change | clotureHtml, dr_finCocheMaj |
| `dr_finCocheMaj` | — | 206 o | (sans commentaire) affiche/emploie : « #fin [data-fin-coche], #prep [data-fin-coche] » | dr_tout |
| `dr_finCompte` | restantes | 458 o | §12.28-2 (13 · 40) : le compte de l'étape 2 — les activités pas faites dont le choix n'est pas encore fait (sans décision, ou le défaut « à l'heure suivante ») | controleCahier |
| `dr_finContenu` | e | 643 o | (sans commentaire) affiche/emploie : «  && !(typeof v ===  » | dr_normaliserTrame |
| `dr_finDecBrancher` | Z, acts, derniere, apres | 1370 o | C17 BH : les gestes de la rangée (déplacés tels quels d'`ouvrirFin`) — `Z` la zone qui la porte, `apres` le redessin | dr_cahierGarde |
| `dr_finDefauts` | restantes, derniere | 414 o | le défaut d'une heure qui n'est pas la dernière (« à l'heure suivante, si tu ne choisis rien ») — déplacé tel quel d'`ouvrirFin`, appelé aussi par la garde | dr_cahierGarde, ouvrirFin |
| `dr_finQuoi` | restantes, rangee | 754 o | la phrase du haut de l'étape 2 : elle cite les choix réellement proposés sur les lignes | — |
| `dr_finRangeeHtml` | restantes, derniere | 6147 o | C17 BH (mandat BH-CAHIER-LOT1 §4) — LA RANGÉE « PAS FAIT » : le bouton du haut et une ligne par diapo, mêmes décisions, même enregistrement ; | dr_cahierGarde |
| `dr_finResume` | restantes | 737 o | le résumé de l'étape 2 dans la liste des sept, compté en diapos (« 9 reportées », « 8 reportées, 1 non faite ») | dr_cahierPanneau |
| `dr_finSansDecision` | d, derniere | 94 o | (sans commentaire ni indice) | dr_finDecBrancher, dr_resteHeure |
| `dr_finSansHeure` | e | 185 o | (sans commentaire) affiche/emploie : «  ·· !/^fin-h\d+-s/.test(String(e.eid ··  » | dr_normaliserTrame |
| `dr_finVerser` | c, f | 481 o | (sans commentaire) affiche/emploie : « ) return; const libre = k ===  ·  ? (f.act == null ·· f.act ===  » | dr_normaliserTrame |
| `dr_finiPhrase` | x | 182 o | (sans commentaire) affiche/emploie : « ).replace(/[\s\u00a0]+$/,  » | recitHtml0 |
| `dr_fluxDemander` | h | 597 o | (sans commentaire ni indice) | dr_sesEcouterIci, dr_tabFluxOuvrir |
| `dr_fluxLireEspace` | chemin, cb | 204 o | une lecture du repli : une seule à la fois pour toute la page (sinon le tour suivant attend) | dr_feuillesSuivre, dr_sesEcouterIci |
| `dr_fluxRendre` | h | 311 o | (sans commentaire ni indice) | dr_sesEcouterIci, dr_sesTaire, dr_tabFluxFermer, dr_tabFluxOuvrir |
| `dr_formeCible` | — | 153 o | E1 (R6, R13, R18, R20 — le recyclage de l'ancien déroulé, table B) : gras et souligné (G, S sur la barre, au pilotage comme dans l'Atelier — C16 AI ; Ctrl/Cmd+B et +U), Ctrl+H qui bascule ; | dr_basculerSurl, dr_grasSoul, p8CouleurTexte, surligner |
| `dr_frappeReponse` | neuve, bi | 1410 o | (sans commentaire) affiche/emploie : « à      Entrée (le rendu n » | brancherAjout |
| `dr_frontiereHorsClasse` | — | 941 o | (sans commentaire ni indice) | dr_suivreSeance |
| `dr_fusionCopie` | trame, copie, journalJ | 1739 o | la fusion de la copie et de la trame (contrat §12.8, relance C6), pour une nouvelle heure de la même séance avec la même classe : par `eid` — un écran nouveau dans la trame s'ajoute ; | dr_jouerCopie, dr_lancerNeuf |
| `dr_garde` | faire, quoi | 620 o | E1 (§12.29-2, S2) : la garde « Aller au cahier » (gardeCahier, #garde-cahier) est tombée — un seul chemin vers le cahier, la séquence « Fin de l'heure » ; | aller, p85hAllerPage, revoiler |
| `dr_genereeVide` | e | 229 o | CA (C17, Paul 12/11 18:46, mesuré) : | dr_derouleDe |
| `dr_grasSoul` | genre | 1282 o | (sans commentaire) affiche/emploie : « ) { if (p8ModeNotes() !==  · ) { p8Dire( » | — |
| `dr_hOutilsClasse` | sc | 688 o | E1 (§12.33 bis) : la hauteur de la barre de la classe (.outils), même quand l'Atelier la cache — mesurée sur une copie hors écran, à la largeur de la scène | dimensionner |
| `dr_hauteurAutour` | sc, cadre, alerte | 679 o | E1 (§12.33-1) : la hauteur prise par tout ce qui partage la scène avec la diapo (enfants visibles hors diapo et notes, marges, espaces) + le minimum des notes | dimensionner |
| `dr_hclasseMaj` | leger | 2325 o | (sans commentaire) affiche/emploie : « ); const t = rl ? rl.nom :  · en-tête dit l » — touche #hclasse, #hou | dr_changerDeClasse, dr_choisirClasse, dr_demarrer, dr_tout |
| `dr_hclasseMenu` | ev | 1432 o | le nom de la classe se clique (hors d'une heure lancée) : les autres classes de la séance | — |
| `dr_hclasseNom` | leger | 1058 o | (sans commentaire) affiche/emploie : « ; } try { if (typeof AT_DR_COURS !==  ·  + ec.chnum +  » | dr_hclasseMaj |
| `dr_heureAVenir` | h | 1679 o | E1 (E4, 03:30) : une heure close dans la page est « jouée » dès la clôture — la copie de la séance en page n'a pas encore son paquet (le hub l'a) | dr_contenuPrevuHeure, dr_echeanceHorsClasse, dr_hclasseMaj, dr_heureDe (+1) |
| `dr_heureCase` | t | 96 o | (sans commentaire ni indice) | — |
| `dr_heureContinue` | h | 2022 o | (sans commentaire) affiche/emploie : « heure ;        (b) ce que les décisions de la fin de l · ordre de la trame, depuis là où la classe s » | dr_lancerNeuf |
| `dr_heureDe` | h | 831 o | (sans commentaire) affiche/emploie : « ) + n;   const debut = (c && c.debut) ·· (p(d.getHours()) +  ·  + p(x.getMinutes()); })();   const [hh, mm] = debut.split( » | creneauDe, dr_cahierMini, dr_cotesTableau, dr_creneauLib (+9) |
| `dr_heureEstJouee` | h | 108 o | l'heure : la maquette lisait HEURES_SIM[h] = {jour, debut, fin, base} ; ici l'heure de cours réelle (AT_DR_COURS, E2) ou, en préparation, l'heure qu'il est. | dr_titrePoser, voletAtelier |
| `dr_heureJouee` | h | 44 o | (sans commentaire ni indice) | clotureHtml, controleCahier, dr_cahierGarde, dr_entete (+8) |
| `dr_heureLocaleEcrire` | — | 157 o | (sans commentaire ni indice) | dr_etatAuto |
| `dr_heureLocaleLire` | C | 406 o | (e) l'état de l'heure tel que ce navigateur le connaît : | dr_reprendre |
| `dr_heureLocaleObjet` | — | 117 o | (sans commentaire ni indice) | dr_heureLocaleEcrire, dr_ongletEntendre |
| `dr_heureParDefaut` | e | 303 o | l'heure prévue : absente du site, elle vaut 1 ; dès que Paul la change, elle devient une donnée de la trame (enregistrée) | dr_annuler, dr_normaliserTrame, dr_preparer |
| `dr_heurePartie` | — | 403 o | ce que ce navigateur sait d'une heure partie (un onglet de l'heure fermé ou rechargé) : le message, ou la marque laissée au départ | dr_sesBandeau, sesReprendre, sesReprisePoser |
| `dr_heurePoser` | h, cours, ts | 1350 o | (sans commentaire) affiche/emploie : «  + dJ.getDate() +  ·  + DR_MOIS[dJ.getMonth()] +  » | dr_lancerNeuf, dr_reprendre |
| `dr_heureProposee` | slug, creneau | 996 o | l'heure proposée pour un lancement sans l'EDT : les heures déjà jouées par cette classe dans cette séance, plus une (l'heure du jour sur ce créneau ne compte pas : c'est elle) | dr_lancer, dr_proposer |
| `dr_heureTenue` | — | 251 o | §12.28-3 (c)(d)(e) — une heure lancée ne se quitte pas ; elle se reprend à l'endroit exact (E2 : la vie de l'heure) (c) la garde du navigateur tant que l'heure est lancée et pas close ; | dr_heureLocaleEcrire, dr_ongletEntendre, dr_sesBandeau, dr_sesTenant (+1) |
| `dr_heureTenueAilleurs` | sig | 77 o | l'heure est-elle tenue par un autre onglet de ce navigateur ? (un signe de vie de moins de 5 s) | dr_heurePartie, dr_sesBandeau, sesReprendre, sesReprisePoser |
| `dr_heuresDeLaClasse` | slug | 2445 o | (sans commentaire) affiche/emploie : «  + String(auj.getMonth() + 1).padStart(2,  ·  + String(auj.getDate()).padStart(2,  » | dr_heureAVenir, dr_proposer |
| `dr_heuresDesEcrans` | — | 139 o | (sans commentaire ni indice) | dr_etatHeure |
| `dr_heuresParDurees` | ecrans | 707 o | (sans commentaire) affiche/emploie : « heure de chaque écran d » | envoyerVersSeance |
| `dr_hhConvertir` | — | 237 o | un chrono parti ICI avant la première mesure (sa fin à la montre d'ici) : la même fin, passée à l'heure du hub dès la mesure, et renvoyée aux autres | dr_hhEssai |
| `dr_hhEssai` | n, tour | 891 o | (sans commentaire) affiche/emploie : « , headers: {  » — hub /site/horloge — ECRIT au hub | dr_hhVoir |
| `dr_hhMaintenant` | — | 41 o | (sans commentaire ni indice) | dr_dcMaintenant, dr_decompteLancer, dr_minutFinPoser, dr_minutMaintenant |
| `dr_hhVoir` | — | 262 o | (sans commentaire ni indice) | dr_dcDe, dr_decompteLancer, dr_minutFinPoser, dr_minutMaintenant (+4) |
| `dr_hhmm` | ms | 121 o | (sans commentaire) affiche/emploie : «  + String(d.getMinutes()).padStart(2,  » | voletAtelier |
| `dr_hhmmEnr` | — | 142 o | (sans commentaire) affiche/emploie : «  + String(d.getMinutes()).padStart(2,  » | dr_temoinEnregistre |
| `dr_hlListe` | detail | 1608 o | ce qui attend, en mots : « l'image du tableau (la diapo suivante, « Le Parnasse »), l'heure en cours, l'appel (1 absent), le journal, l'état et la trace de l'heure » | dr_hlTemoin |
| `dr_hlPrendre` | issue, chemin, ou, re, valeur | 586 o | (sans commentaire ni indice) | dr_crAJour, dr_filePomper, dr_paquetPatch, dr_sesEcrire |
| `dr_hlRejouer` | — | 615 o | (sans commentaire) affiche/emploie : « ; try { C = dr_cheminC() ··  · ; H = dr_cheminH() ··  » | dr_hlVeiller |
| `dr_hlRendre` | — | 546 o | l'heure n'est plus tenue (close, annulée, quittée) avec des envois en attente : | dr_hlRejouer, dr_hlVeiller |
| `dr_hlReussi` | chemin, valeur | 769 o | (sans commentaire ni indice) | dr_filePomper, dr_paquetPatch, dr_sesEcrire |
| `dr_hlSorte` | ch | 346 o | (sans commentaire) affiche/emploie : « ); return /\/scene$/.test(ch) ?  ·  : /\/absentsPar(\/·$)/.test(ch) ?  » | dr_hlPrendre, dr_hlReussi |
| `dr_hlTemoin` | — | 1581 o | le témoin « ● session » de l'en-tête (dr-tableau.js, dr_sessionEtat) : rend vrai s'il a dit la coupure ou le retour | dr_hlPrendre, dr_hlReussi, dr_sessionEtat |
| `dr_hlTenu` | — | 187 o | (sans commentaire ni indice) | cqBnTenu, dr_hlPrendre, dr_hlRejouer, dr_hlVeiller |
| `dr_hlVeiller` | — | 230 o | (sans commentaire ni indice) | dr_hlPrendre |
| `dr_horlogeCase` | — | 2327 o | (sans commentaire) affiche/emploie : « horloge de la case de la séance d ·  + [c.classeSlug, S.heure, rep.t0, rep.dec].join( » | dr_allerT5, dr_ecouleS, dr_enchainer, dr_heureCase (+6) |
| `dr_horlogeCaseAfficher` | — | 2386 o | l'en-tête des De Gaulle : « horloge de la case : 08:57 (il est 10:53) » et le bouton — posés une fois, puis seul leur texte change (la règle du redessin, §12.56 (1)) | — |
| `dr_horsHeureGarder` | — | 382 o | (sans commentaire) affiche/emploie : « état des diapos d · est « terminé » que la classe n » | devoiler, revoiler |
| `dr_horsHeureRendre` | — | 214 o | (sans commentaire ni indice) | — |
| `dr_idBloc` | b, eid, k | 204 o | (sans commentaire ni indice) | dr_blocLu |
| `dr_imageAbsente` | img | 412 o | (sans commentaire) affiche/emploie : « icône cassée — même quand le redessin recrée l · #mur, #vue-mini » | dr_imagesAbsentes |
| `dr_imageAdresse` | bi | 1199 o | E1 (R21) changer l'adresse d'une image posée — l'ancien moteur (reglages, setRef) : l'aperçu suit la frappe, « image absente de mjpc-medias · ref » ; mêmes refus qu'à la pose (3.2) | menuAtelierMur |
| `dr_imageAjuster` | sup | 773 o | E1 (§12.34-1, dette 13 · 65) : | dr_imagesEntieres |
| `dr_imageAjusterDroite` | sup, img | 819 o | CO (point 3) : dans la colonne de droite, l'image prend toute la largeur de la colonne, et au plus la hauteur de la diapo sous le haut du bloc (la légende comprise) ; | dr_imageAjuster |
| `dr_imagesAbsentes` | — | 173 o | (sans commentaire) affiche/emploie : « #mur .img-sup img, #vue-mini .img-sup img » | — |
| `dr_imagesEntieres` | mur | 304 o | (sans commentaire) affiche/emploie : « :scope > img » | rendre |
| `dr_iniExact` | t | 276 o | C16 (lot 1, 361 ; Paul, 03/11 14:43) : LES INITIALES EXACTES — seules elles désignent un élève (la ligne de réponse à la frappe, à Entrée et à Tab ; le VIF ; la palette). Exactes : | dr_iniSeul, ouvrirPalette |
| `dr_iniSeul` | t | 208 o | l'élève désigné sans hésitation : des initiales exactes qu'aucun autre élève présent ne partage (« RD » quand il y a deux RD est exact, mais pas seul) | ouvrirPalette |
| `dr_iniVu` | ini | 742 o | (sans commentaire) affiche/emploie : « ).replace(/\d+$/,  · <small class= » | ouvrirPalette, ouvrirPart, participation, vifDernier |
| `dr_invAttendTaxo` | e | 136 o | (sans commentaire ni indice) | dr_invEnAttente, dr_invPourHub |
| `dr_invAttente` | e | 295 o | (sans commentaire ni indice) | dr_derouleDe |
| `dr_invAttenteManquantes` | d, E | 264 o | (sans commentaire ni indice) | dr_trameDe |
| `dr_invAttenteReposer` | E, att | 448 o | (sans commentaire ni indice) | dr_trameDe |
| `dr_invCleDe` | e | 93 o | C16 — LA COEXISTENCE AVEC LA 8.77.1-⑩ (la conscience, 02/11 ; Paul, 01/11 23:49 : | dr_invPourHub |
| `dr_invCoeur` | e | 129 o | (sans commentaire ni indice) | dr_invIntacte, dr_invMarquer, dr_invRafraichir |
| `dr_invCompLib` | id | 371 o | les libellés, lus là où la feuille sommaire les lit (jamais recopiés) ; null = le mot manque. 13 · 91 (C16) : une compétence se nomme par sa phrase d'élève (`libelleEleve`) ; | dr_nommer |
| `dr_invCompLibV1` | id | 312 o | l'ancienne forme (avant C16) : gardée pour reconnaître une ancienne diapo intacte (une copie pas encore jouée la reçoit au canon) | — |
| `dr_invContenu` | role, sk | 35 o | le contenu d'une diapo d'ouverture au canon : { act, blocs: [{ t: 'ouverture', … }], manque, manques } (dr-ouverture.js) — lu à chaque fois depuis le chapitre | dr_invConvertir, dr_invNeuve, dr_invRafraichir, dr_ouvAlertes (+2) |
| `dr_invContenuV1` | role, sk | 3076 o | l'ancienne forme nommait par l'intitulé officiel | dr_invConvertir, dr_invPourHub |
| `dr_invConvertir` | e, sk, k | 360 o | une ancienne diapo d'ouverture (avant C16) dont les textes sont ceux que l'ancienne version calculait : elle prend le canon ; son nom reste le sien s'il l'a changé | dr_invConvertirCopie, dr_invRafraichir |
| `dr_invConvertirCopie` | — | 360 o | C16 (§4.11 du mandat) : à la reprise d'une heure (le journal de la classe relu), une ancienne diapo d'ouverture intacte et jamais montrée à la classe prend le canon ; | dr_reprendre |
| `dr_invDerniere` | sk | 254 o | (sans commentaire ni indice) | dr_invPoser |
| `dr_invEcrLigne` | e | 176 o | C16 (les quatre dettes, §3.1) — « À ÉCRIRE » D'UNE VERSION À L'AUTRE : | dr_invPourHub |
| `dr_invEid` | role, sk | 58 o | celles de la tête de la séance (pas le bilan du chapitre, posé à la fin) | dr_invConvertirCopie, dr_invNeuve, dr_invRafraichir |
| `dr_invEnAttente` | e, sk | 65 o | (sans commentaire ni indice) | dr_derouleDe |
| `dr_invEntree` | c, niv | 282 o | (sans commentaire ni indice) | dr_invContenuV1, dr_ouvContenu |
| `dr_invHubLu` | sk, eid | 149 o | (sans commentaire ni indice) | dr_derouleDe, dr_invEnAttente, dr_invPourHub |
| `dr_invIntacte` | e | 75 o | (sans commentaire ni indice) | arTaVersion, dr_invAttendTaxo, dr_invPoser, dr_invPourHub (+4) |
| `dr_invMarquer` | e, actSite | 294 o | (sans commentaire ni indice) | dr_invRafraichir, dr_invSiteMarque |
| `dr_invMontree` | e | 199 o | le chapitre, la classe ou la taxonomie changent : les diapos intactes se remplissent de nouveau ; celles que Paul a modifiées ne bougent plus ; | dr_invRafraichir |
| `dr_invNeuve` | role, sk, h | 178 o | (sans commentaire ni indice) | dr_invPoser |
| `dr_invNotionLib` | id | 180 o | (sans commentaire ni indice) | — |
| `dr_invPoser` | E, sk | 3082 o | (sans commentaire) affiche/emploie : « ouverture déjà écrites au hub (dans l · ));   if (!joueDeja) { E.forEach(e => { if (e && e.role ===  » | dr_normaliserTrame, dr_syncComparer |
| `dr_invPourHub` | e, sk | 2192 o | (sans commentaire) affiche/emploie : « est le même nom ; « Notre problématique » (le nom d · est pas « Notre question » (le sien) : il s » | dr_derouleDe |
| `dr_invPremiere` | sk | 243 o | (sans commentaire ni indice) | dr_invPoser, dr_invRetraits |
| `dr_invRafraichir` | E, sk | 3226 o | (sans commentaire) affiche/emploie : « elle n · ancienne) */       if (classe) { const jPret = typeof J !==  » | dr_trameDe |
| `dr_invRetirerDiapos` | eids, sansConfirmer | 1197 o | retirer une diapo d'ouverture (posée par le site) : le retrait est retenu — deroule/retraits ; Ctrl + Z la remet | dr_colSupprimerLot, supprimerDiapo |
| `dr_invRetraits` | sce, sk | 374 o | (sans commentaire ni indice) | dr_invPoser, dr_invRetirerDiapos |
| `dr_invRetraitsDe` | d | 713 o | C16 (le retour sûr, MANDAT-RETOUR-SUR §3.2) — CE QUE LA 8.77.1-⑩ NE VOIT PAS, SES GESTES ORDINAIRES NE L'EFFACENT PAS. | dr_derouleDe, dr_invRetraits, edtTrameRangee |
| `dr_invSignature` | — | 196 o | la signature de ce qui remplit les diapos d'ouverture : la classe (en heure de classe), la taxonomie, le chapitre (ses champs, pas ses trames), les dates | dr_invPoser, dr_invRafraichir |
| `dr_invSiteMarque` | e, actSite | 177 o | (sans commentaire ni indice) | dr_invConvertir, dr_invNeuve, dr_invRafraichir, dr_ouvRendre |
| `dr_invTaxoPrete` | — | 90 o | (sans commentaire ni indice) | dr_invAttendTaxo, dr_sauveMaintenant |
| `dr_invVierge` | e | 178 o | (sans commentaire ni indice) | dr_derouleDe, dr_invAttendTaxo |
| `dr_isoDuJour` | — | 144 o | (sans commentaire) affiche/emploie : «  + String(t.getMonth() + 1).padStart(2,  ·  + String(t.getDate()).padStart(2,  » | — |
| `dr_joueeIci` | H, clos | 1297 o | comme `edtProchainesDe` | dr_cloreFin, dr_lancerNeuf, dr_reprendre |
| `dr_joueeOublier` | H | 764 o | la projection de l'emploi du temps apprend que l'heure n'a pas été jouée (dr_joueeIci l'y avait posée) | dr_annulerHeure, dr_lanceAnnuler |
| `dr_jouerCopie` | copie | 1817 o | (sans commentaire) affiche/emploie : « heure 1 (§12.5), le nombre d » | dr_lancerNeuf |
| `dr_jourCreneauEnClair` | iso, creneau | 180 o | contrat §12.18 (réveil n°13, E4 ligne 172, avec E1) : | dr_ouvertureLegere, dr_proposer |
| `dr_jourDeLaCase` | — | 261 o | l'écran d'ouverture léger (§12.25-2) : l'heure 1 d'une séance, ou une heure n dont l'état n'est pas au hub — la classe, le créneau, la réactivation proposée, le même bouton, la puce qui montre | ouvrirOuverture |
| `dr_journalAuto` | vite | 310 o | (sans commentaire) affiche/emploie : « Le journal de l’heure ( · , () => {}); }); }, vite);   /* CR (617) : relu d » | dr_copieAuto |
| `dr_lanceAnnuler` | muet | 1628 o | (sans commentaire) affiche/emploie : « ); if (L.hou && ho && ho.textContent ===  · ) ho.textContent =  » — touche #hou | — |
| `dr_lanceBande` | — | 1184 o | (sans commentaire) affiche/emploie : « heure part en moins d · écran */   if (!vue) { if (b) b.style.display =  » — touche #dr-lance, #hou | dr_lanceAnnuler, dr_lanceFin, dr_lanceGarder, dr_lanceTic |
| `dr_lanceFin` | raison | 523 o | (sans commentaire) affiche/emploie : « ); if (L.hou && ho && ho.textContent ===  · ) ho.textContent = raison ===  » — touche #hou | dr_lanceTic, dr_sesLanceRefus |
| `dr_lanceGarde` | cb | 116 o | (sans commentaire ni indice) | dr_lancer, dr_lancerNeuf |
| `dr_lanceGarder` | — | 102 o | (sans commentaire ni indice) | — |
| `dr_lanceJouer` | — | 295 o | (sans commentaire) touche #bdev | dr_lanceFin |
| `dr_lanceT` | h | 448 o | maquette p8-5g, lignes 1644-1803 | dr_dansLH, dr_relIaTexte |
| `dr_lanceTic` | — | 692 o | le geste même du professeur, après le départ : la diapo de l'heure partie | — |
| `dr_lanceTitres` | on | 352 o | (sans commentaire ni indice) | dr_lanceBande |
| `dr_lancer` | classeSlug, creneau, debut, heure, sur,  | 3444 o | lancer : `atDrJouerClic`, ses gestes dans l'ordre, puis le lancement de la maquette | dr_enchLancer, edtLancer |
| `dr_lancerChemins` | classeSlug, creneau, debut, isoCase, dat | 658 o | (sans commentaire ni indice) | dr_lancerPrelire |
| `dr_lancerNeuf` | classeSlug, nom, creneau, debut, heure,  | 10845 o | (sans commentaire) affiche/emploie : « atelier sans recharger ») : la page telle qu · heure n > 1 n » | dr_lancer, dr_lancerSuite |
| `dr_lancerPrelire` | classeSlug, creneau, debut, heure, sur,  | 163 o | (sans commentaire ni indice) | dr_lancer |
| `dr_lancerSuite` | h | 257 o | « Lancer l'heure n » de l'écran d'ouverture : la classe, le créneau et le début posés par `dr_lancer` | dr_lancerNeuf, dr_ouvertureLegere, ouvrirOuverture |
| `dr_ldGarder` | — | 127 o | (sans commentaire ni indice) | dr_tirer |
| `dr_ldLire` | — | 213 o | E4 (§12.36 (7), Paul 23:22 « Oui 697 ») : la colonne de droite retient sa largeur pour ce navigateur, comme celle de gauche (une clé chacune, sous try) | — |
| `dr_libGlissee` | e, h | 233 o | le libellé d'une diapo reportée (réveil n°9, E4 ligne 144, avec E1) : | vueDroite |
| `dr_lierDansCopie` | e, b | 894 o | BB (C17, Paul 10/11 08:50 : après « Lier la fiche de l'atelier à la place », la diapo de la classe montrait encore l'ancienne fiche) — mesuré (sonde-bb-lier) : | formulaireObjet |
| `dr_lire` | chemin, cb | 108 o | le transport : lecture par secuLire, écriture par mjpcPutJson (chemin sans FIREBASE_BASE, sans .json) | _drHeureCloseAu, dr_absentsDeLaCase, dr_annulRemettre, dr_annulerHeure (+29) |
| `dr_lireJoue` | cb, chemin | 886 o | pour les autres territoires : relire une heure jouée telle que je l'ai écrite (E4, la Relecture d'une heure close ; E1, `dr_heureDe` pour une heure passée). `chemin` = `C` de la classe (défaut : | dr_lancerNeuf, dr_recitChargerClasse |
| `dr_lirePrelu` | chemin, cb | 163 o | (sans commentaire ni indice) | dr_lancerNeuf |
| `dr_lireSousObjets` | sk | 1166 o | les sous-objets de la trame : B/deroule/{activites, notes, travail}. | dr_syncComparer, dr_trameDe |
| `dr_lireTous` | chemins, cb | 148 o | reprendre en pleine heure : `C/etat` + `C/journal` + `H` (la règle de `_drTraceReprendre`) | dr_reprendre |
| `dr_manques` | — | 245 o | E1 (relecteur neuf n°2) : les objets manquants déclarés vivent dans leur diapo (e.manques), donc au hub avec la trame | alertesForme, droiteAtelier0, formulaireObjet |
| `dr_marqueSel` | — | 368 o | (sans commentaire) affiche/emploie : « #mur [data-p] » | dr_basculerSurl, dr_grasSoul |
| `dr_marquerJoues` | dj, slug, nom, cheminCourant | 1462 o | ce que les heures d'avant ont joué (réveil n°4, point 2) : un paquet écrit par ce module porte l'`eid` de chaque diapo jouée ; | dr_lancerNeuf |
| `dr_marquesElements` | b | 133 o | « à écrire » : l'attente des marques posées avant 14:20, jamais un texte | dr_marquesNb, elements |
| `dr_marquesHtml` | b, bi, k0, et | 2218 o | le rendu des marques dans .img-sup (crochet du socle, dans rendre) : k0 = le rang du premier élément de ce bloc dans la diapo | rendre |
| `dr_marquesNb` | b | 40 o | (sans commentaire ni indice) | rendre |
| `dr_masqueeCachee` | e | 111 o | EX (§12.62 (4)) : « Masquer » — la diapo reste dans la trame (l'Atelier la montre, grisée), jamais montrée en classe ni jouée (le pilotage, la répétition, le tableau) | dr_classeSuitOrdre, dr_enchSeanceFaite, dr_resteHeure, dr_suiteContinue (+2) |
| `dr_mediasAdresse` | rel | 140 o | E4 (§12.49 (4), (6)) : le deuxième dépôt, dit par le préfixe « m2: » du chemin relatif | atP2NormaliserBloc, chOuvImageNormale, dr_imageAdresse, dr_ouvImageChoisir (+2) |
| `dr_memeFeuille` | a, b | 433 o | (sans commentaire) affiche/emploie : « ) === String(b.ficheUid ··  » | dr_dejaPosee |
| `dr_minutAnneau` | an, reste, duree, etat | 459 o | l'anneau : la part qui reste de la durée donnée, la couleur du cran | dr_minutPastilleMaj, dr_minutReglAfficher |
| `dr_minutBorner` | — | 315 o | (sans commentaire) touche #mur | dr_minutGlisser, dr_minutPosPoser |
| `dr_minutChoisir` | k | 168 o | (sans commentaire) affiche/emploie : «  ·· m.etat ===  » | dr_minuteurPoser |
| `dr_minutCoin` | — | 921 o | le coin libre : le premier des quatre coins de la diapo où la pastille ne touche aucun texte (en bas à droite d'abord) | dr_minutPosPoser |
| `dr_minutDuree` | — | 228 o | (sans commentaire) touche #dr-minut-in | dr_minutReglAfficher, dr_minutRegler, dr_minutTaper, dr_minuteurAfficher (+4) |
| `dr_minutFinPoser` | m, reste | 170 o | l'heure à laquelle cette fin a été posée : celle du hub (`hm`), sinon la montre | dr_minuteurDepart, dr_minuteurPause |
| `dr_minutGlisser` | el | 1639 o | glisser à la souris : la place suit la main ici, part à la fenêtre du tableau toutes les 120 ms, et au tableau distant au lâcher | dr_minutPP |
| `dr_minutGriseTitre` | d, s0, court | 1001 o | CK : l'infobulle d'un + ou d'un − qui ne peut pas — « Retire dix minutes à la durée — pas possible à 05:00 : la durée ne descend pas sous une seconde. Règle-la avec le − des minutes ou des secondes. » | dr_minutReglAfficher |
| `dr_minutMaintenant` | m | 69 o | (sans commentaire ni indice) | dr_minutReste, dr_minuteurPause, dr_minuteurTic, dr_tcMaj (+1) |
| `dr_minutPP` | — | 1489 o | la pastille du pilote : sur la diapo, à la place qu'elle a au tableau ; montrée seulement quand la classe la voit (« au tableau ») | dr_minutGlisser, dr_minuteurAfficher |
| `dr_minutPastilleHTML` | — | 351 o | (sans commentaire) affiche/emploie : « <svg viewBox= ·  aria-hidden= » | dr_minutPP, dr_tabMinutPastille |
| `dr_minutPastilleMaj` | el, txt, reste, duree, etat | 441 o | le chiffre, l'anneau, la couleur — seulement ce qui change ; servi aussi au tableau (dr-tableau.js) | dr_minutPP, dr_tabMinutPastille |
| `dr_minutPhase` | reste, duree, etat | 221 o | (sans commentaire) affiche/emploie : « ) return  · ; if (!(duree > 0)) return  » | dr_minutAnneau, dr_minutPastilleMaj, dr_minuteurAfficher, dr_tabMinutTic |
| `dr_minutPos` | — | 84 o | (sans commentaire ni indice) | dr_minutBorner, dr_minutGlisser, dr_minutPP, dr_minutPosPoser (+1) |
| `dr_minutPosPoser` | — | 239 o | (sans commentaire ni indice) | dr_minuteurEnvoyer |
| `dr_minutReglAfficher` | m, reste | 1698 o | le réglage sous la diapo (P6) : les quatre chiffres (la durée, ou ce qui reste quand il court), leurs + et − (grisés avec leur raison), l'anneau | dr_minuteurAfficher |
| `dr_minutRegler` | d | 374 o | (sans commentaire) affiche/emploie : «  ·· m.etat ===  · )) return; const i = document.getElementById( » — touche #dr-minut-in | dr_minuteurPoser |
| `dr_minutReste` | m | 143 o | C16 671 (acceptée) : les crans comptés sur la durée donnée, au chiffre affiché — vert plus de la moitié, jaune jusqu'au quart, orange jusqu'au dixième, rouge le dernier dixième | dr_minutPP, dr_minuteurAfficher, dr_minuteurArret |
| `dr_minutTaille` | — | 38 o | C16 677 : la largeur du rectangle en part de la diapo (420 px sur 1920, P6) ; sa hauteur est le tiers de sa largeur | dr_minutBorner, dr_minutCoin, dr_minutGlisser, dr_minutPP (+1) |
| `dr_minutTaper` | ch | 526 o | (sans commentaire) affiche/emploie : « ) return; const t = dr_mmss(dr_minutDuree()).replace( ·  + t[2] + t[3]; const m = DR_CL.minut; if (m && m.etat ===  » — touche #dr-minut-in | — |
| `dr_minuterieArret` | o, k | 52 o | (sans commentaire ni indice) | dr_annulerHeure, dr_cloreFin, dr_lancerNeuf, dr_sesAppliquer (+3) |
| `dr_minuterieBornee` | o, k, ms, fn, vite | 386 o | C17 BS (ordinateur lent, mesuré : CPU ×4, la page du pilote saturée — chaque appel repoussait le minuteur d'avant, qui ne partait jamais : ni l'état vivant, ni la scène, de toute la séance 1 ; | dr_copieAuto, dr_etatAuto, dr_journalAuto, dr_sceneAuto (+2) |
| `dr_minuteurAfficher` | — | 1767 o | au pilote : le chiffre, sa couleur, l'état des boutons — seulement ce qui change | dr_minutChoisir, dr_minutRegler, dr_minutTaper, dr_minuteurDepart (+7) |
| `dr_minuteurArret` | — | 210 o | (sans commentaire) affiche/emploie : « ) { try { journal( · , { action:  » | dr_minuteurPoser, dr_tcMinut |
| `dr_minuteurBasculer` | — | 25 o | §12.70 bis : en rangée sous la barre, à sa place dans la page (plus de position calculée) | basculerChrono |
| `dr_minuteurBoucle` | — | 235 o | la boucle du pilote : seulement quand le minuteur court ; elle ne pose que le chiffre et joue le son | dr_minuteurDepart, dr_minuteurFin, dr_minuteurPause, dr_minuteurTic (+3) |
| `dr_minuteurDepart` | — | 680 o | (sans commentaire) touche #dr-minut-in, #dr-minut-tab | dr_minuteurPoser, dr_tcMinut |
| `dr_minuteurEnvoyer` | — | 535 o | l'envoi aux tableaux, aux gestes seulement : la fenêtre locale tout de suite, le tableau distant par la scène (sans attendre le débounce) ; | dr_hhConvertir, dr_minutGlisser, dr_minutRegler, dr_minutTaper (+6) |
| `dr_minuteurEtat` | — | 321 o | ce qui part au tableau (rien si « au tableau » n'est pas coché) : d durée, e état, f fin (horloge du pilote ; avec h, l'heure du hub, hd l'écart du pilote), r reste | dr_minutGlisser, dr_minuteurEnvoyer, dr_scene, dr_tabVignetteNourrir (+1) |
| `dr_minuteurFin` | — | 197 o | (sans commentaire) touche #dr-minut-tab | dr_annulerHeure, dr_minuteurArret, dr_minuteurTic, dr_sesClosAilleurs |
| `dr_minuteurPanneau` | ouvrir | 414 o | le panneau s'ouvre sous la main, au-dessus du ⏱ (position fixe, calculée à l'ouverture seulement) | dr_minuteurArret, dr_minuteurBasculer, dr_minuteurDepart |
| `dr_minuteurPause` | — | 534 o | §12.70 bis : lancé, le réglage se cache derrière le ⏱ | dr_minuteurPoser, dr_tcMinut |
| `dr_minuteurPoser` | — | 4377 o | §12.70 bis : la place et la taille de la pastille, en parts de la diapo | dr_minuteurPanneau, dr_tcMinut |
| `dr_minuteurTic` | — | 771 o | (sans commentaire) affiche/emploie : « un bip manqué de plus d · ; m.reste = 0; delete m.fin; delete m.hm; dr_son( » | — |
| `dr_mkBloc` | bi | 230 o | le bloc image de la diapo de l'atelier, rangé : `marques` devient une propriété enregistrée (le socle la pose cachée tant qu'elle est vide) | dr_mkChanger, dr_mkPanneau, dr_poseMk |
| `dr_mkChanger` | f, bi, suite | 485 o | (sans commentaire ni indice) | dr_editeMarque, dr_poseMk, dr_setDev, dr_setSupport (+1) |
| `dr_mkDe` | b | 58 o | (sans commentaire ni indice) | dr_marquesElements, dr_marquesHtml, dr_mkPanneau |
| `dr_mkPanneau` | — | 3415 o | le panneau des marques (l'ancien « réglages » du bloc image), dans l'atelier, sur une diapo qui a une image | dr_armeMk, dr_mkChanger, dr_poseMk |
| `dr_mkRendreEnregistrable` | b | 238 o | (sans commentaire ni indice) | dr_mkChanger |
| `dr_mkTxt` | m | 59 o | pour elements() du socle : une marque dévoilable = un élément, son libellé (le récit dit « où on a repéré « … » ») | dr_marquesElements, dr_marquesHtml |
| `dr_mkUneAUne` | b | 58 o | (sans commentaire ni indice) | dr_marquesElements, dr_marquesHtml |
| `dr_monter` | hote | 171 o | (sans commentaire ni indice) | atVuesPoser |
| `dr_montrerCahier` | — | 49 o | §12.29 (2) S2 : « Montrer le cahier à la classe » — le geste d'« Aller au cahier » puis « Y aller », depuis la préparation : | — |
| `dr_montrerCahier0` | — | 406 o | C17 BH : « Montrer le cahier à la classe » = « Aller au cahier de textes » (la garde de ce qui n'est pas fait, puis « Y aller ») | — |
| `dr_motsInterface` | E | 1545 o | (sans commentaire) affiche/emploie : «  · bloc  · le titre de la diapo » | alertesForme |
| `dr_murEcrit` | a | 241 o | (sans commentaire ni indice) | morph |
| `dr_mutHorloge` | m | 189 o | §12.56 (1)(d) : une mutation qui n'est qu'un chiffre d'horloge (le chrono, l'heure, le chrono et « Où on en est » de la répétition, l'horloge du tableau) | — |
| `dr_nbHeures` | creneau | 189 o | le nombre d'heures de la séance : la MÊME fonction que la case de l'EDT (`edtHeuresPour`), jamais un calcul à part | dr_heurePoser |
| `dr_nommer` | id, pour | 219 o | une notion du programme (pas une compétence, pas un identifiant perdu) : le test que faisait `libNotion(id) !== id` | libNotion, libNotionEleve |
| `dr_normaliserTrame` | E, sk | 2134 o | CG : le tableau lu est celui de B/deroule, hors classe (l'Atelier, la répétition) — en classe, ce tableau porte la copie de la classe (dr_reprendre, dr_lancerNeuf) : on n'y touche pas | dr_reactNormaliserCopie, dr_syncComparer, dr_trameDe, passerEnHeure |
| `dr_notes` | — | 39 o | (sans commentaire ni indice) | dr_colColler, dr_colCopier, dr_donneesVues, p8EcrireNote (+8) |
| `dr_notionDe` | id | 125 o | (sans commentaire ni indice) | dr_estNotion, dr_nommer |
| `dr_nowCase` | — | 77 o | C16 (515, Paul 04/11 07:22 : « l'horaire "enregistré à 10h55" est faux, évidemment ») : | dr_allerT5, dr_cdtAttend, dr_ecouleS, dr_horlogeCaseAfficher (+5) |
| `dr_numerotation` | continu | 486 o | CK (l. 3344, captures CJ 5g-apres) : « renuméroter (continu) » numérote TOUT le chapitre à la suite, dans l'ordre des séances et des diapos, sans trou ; | dr_numerotationMode, renumeroter |
| `dr_numerotationMode` | — | 327 o | (sans commentaire ni indice) | droiteAtelier0, renumeroter |
| `dr_occurrence` | li, r, txt | 482 o | (p8-5f) les pages de l'atelier reviennent au pilote | dr_bOuvrir, dr_marqueSel, p8CouleurTexte, surligner |
| `dr_onglet` | v | 135 o | les onglets et la navigation du socle | atVuesAller, atVuesPoser |
| `dr_ongletClos` | — | 363 o | (sans commentaire ni indice) | dr_annulerHeure, dr_cloreFin, dr_sesClosAilleurs |
| `dr_ongletDire` | m | 219 o | (sans commentaire ni indice) | dr_ongletClos, dr_ongletEntendre |
| `dr_ongletEntendre` | m | 1164 o | le bandeau n'est que pour la session prof (jamais côté élève) | — |
| `dr_ongletProf` | — | 152 o | (sans commentaire ni indice) | dr_ongletEntendre |
| `dr_ordreOuverture` | h | 1073 o | (sans commentaire) affiche/emploie : « entre pas dans l · ordre du plan */   /* §12.17 : (b1) « à l » | lancerHeure, ouvrirOuverture |
| `dr_ouPreparation` | — | 309 o | réveil n°11 (E4 ligne 152 ; C1 7.0 ter) : pendant « Préparer le cahier de textes », « Où on en est » dit la diapo où la classe est gelée (pas « Fin d'heure — en cours ») ; | — |
| `dr_ouvAccueilleImage` | e | 95 o | BN (C17, Paul 11/11 08:15 « 205 : place prévue ») : la présentation du chapitre et le début de séance ont une colonne image ; | choixObjet, dr_ouvGardePose, dr_ouvImagePosee, p8GardesBarre |
| `dr_ouvAjuster` | mur | 517 o | la colonne de texte tient dans sa place : sa taille descend (la variable --ouv-z) tant que rien ne déborde — jamais de texte coupé | rendre |
| `dr_ouvAlertes` | E, sk | 925 o | CI (conscience, 14/11) : une diapo « ta version » est mesurée comme les autres — ce qui manque au chapitre ou à la séance lui manque aussi ailleurs (le parcours, la feuille sommaire) ; | alertesForme |
| `dr_ouvBloc` | e | 85 o | (sans commentaire ni indice) | brancherAtelier, choixObjet, dr_blocColler, dr_blocCouper (+17) |
| `dr_ouvBrancherCarte` | da, e | 3169 o | (sans commentaire) affiche/emploie : «  ? (dr_ouvChampsChapitre(e) ? c.title : se.title) : q ===  · ).trim(); if (v === String(valeur() ··  » | brancherDeclare |
| `dr_ouvCarteHtml` | e, durChamp, masq | 8095 o | (sans commentaire) affiche/emploie : «  dr-ouv-vise · ;   let h = `<div class= » | droiteAtelier0 |
| `dr_ouvChampsChapitre` | e | 76 o | (sans commentaire ni indice) | dr_ouvBrancherCarte, dr_ouvCarteHtml |
| `dr_ouvCharte` | niveau | 64 o | (sans commentaire) affiche/emploie : « )] ·· DR_CHARTES[ » | dr_filHtml, dr_ouvElements, dr_ouvHtml, dr_ouvLisible (+1) |
| `dr_ouvClasse` | — | 352 o | la classe de la copie : seulement en heure de classe (régime « classe ») ; dans l'Atelier et en répétition, « selon la classe » | dr_invSignature, dr_ouvContenu |
| `dr_ouvComp` | id | 689 o | la taxonomie : une compétence, sa phrase d'élève (13 · 91 : jamais l'intitulé officiel, sauf repli dit dans « À régler »), son domaine | dr_ouvCarteHtml, dr_ouvContenu, dr_ouvGrille |
| `dr_ouvContenu` | role, sk | 6112 o | LE CONTENU d'une diapo d'ouverture : { act, blocs: [le bloc], manque: [phrases], manques: [{ l, champ, sk }] } — lu depuis le chapitre (et la classe) | dr_invContenu |
| `dr_ouvDates` | c, classe | 1442 o | (sans commentaire ni indice) | dr_ouvContenu |
| `dr_ouvDecorClasse` | e, k | 1175 o | la décoration de la classe suit aussi « ta version » (les dates, la séance du jour, les séances faites) : ce que Paul a écrit ne bouge pas | dr_invRafraichir |
| `dr_ouvEcrire` | quoi, champ, val | 604 o | les écritures : celles de l'Atelier (atChampChapitre, atChampSeance : le hub, ou le magasin du mode test ; l'annulation de la Structure) ; | dr_ouvBrancherCarte, dr_ouvImageChoisir |
| `dr_ouvEcrireTout` | liste, fini | 798 o | CI (« Remplir les N cases » de « À régler ») : plusieurs champs d'un coup, par les mêmes écrivains que la carte (atChampChapitre, atChampSeance : mêmes clés au hub, pour toutes les classes) ; | ouvrirARegler |
| `dr_ouvElements` | b | 355 o | les éléments du fil d'un bloc d'ouverture : ce que la flèche dévoile, un à un (le texte sert au récit et aux notes) | elements |
| `dr_ouvEmpreinte` | — | 788 o | (sans commentaire) affiche/emploie : « ; try { const ec = (typeof AT !==  » | dr_invSignature |
| `dr_ouvGardePose` | e, b | 201 o | la garde, la même pour « + image », le collage et « Ajouter » (revérifiée au moment du geste) : '' = accepté | ajouterBloc, dr_blocColler |
| `dr_ouvGrille` | L | 665 o | la majeure d'une séance : la première de ses `competences` (C16 31) | dr_ouvContenu |
| `dr_ouvHeuresJouees` | se, classe | 119 o | une séance terminée pour la classe : toutes ses heures jouées (`edtSeanceJouee`, le compte de l'EDT) ; jouée : au moins une heure | dr_ouvContenu |
| `dr_ouvHtml` | e, b, et | 6880 o | LE RENDU — la même fonction pour le pilote, la fenêtre du tableau, le tableau distant, les vignettes (aux proportions du tableau, 16/9 ; tout en cqh / cqw : la diapo se dessine à sa taille). | dr_recitOuvLignes, rendre |
| `dr_ouvImage` | x | 192 o | l'image : `{ ref }` (en ligne, mjpc-medias) ou `{ fichier, dossier }` (la clé USB) ; `false` = retirée par Paul ; absente = non renseignée | dr_ouvCarteHtml, dr_ouvContenu |
| `dr_ouvImageChoisir` | cible | 4299 o | « Changer… » : la même chose qu'une image de diapo — une adresse dans mjpc-medias, « ⇪ Déposer en ligne… », « 🔑 Prendre sur la clé… » | dr_ouvBrancherCarte |
| `dr_ouvImagePosable` | b | 93 o | (sans commentaire ni indice) | dr_ouvGardePose, dr_ouvImagePosee |
| `dr_ouvImagePosee` | e | 275 o | (sans commentaire ni indice) | dr_ouvCarteHtml, dr_ouvHtml |
| `dr_ouvInvalider` | — | 38 o | (sans commentaire ni indice) | dr_ouvEcrire, dr_ouvEcrireTout |
| `dr_ouvJourCourt` | iso | 138 o | (sans commentaire) affiche/emploie : «  : DR_OUV_JOURS[d.getDay()] +  ·  + d.getDate() +  » | dr_ouvContenu |
| `dr_ouvJourLong` | iso | 146 o | (sans commentaire) affiche/emploie : «  : d.getDate() + (d.getDate() === 1 ?  » | dr_ouvContenu |
| `dr_ouvLigneDe` | b, ei | 187 o | la ligne k qui porte le texte d'indice ei ; une ligne lue → les textes du canon qu'elle porte ({ indice: texte }) | dr_copieEtatPourHub |
| `dr_ouvLigneVersEl` | b, k, ligne, el | 1205 o | (sans commentaire) affiche/emploie : «  : ligne); el = el ·· b.el ·· [];   if (b.forme ===  · ) { const t0 = String(el[2 * k] == null ?  » | dr_copieDuHub, dr_copieEtatDuHub |
| `dr_ouvLignesCopie` | b | 397 o | (sans commentaire) affiche/emploie : «  : x));   if (b.forme ===  · ) return (d.seances ·· []).map((s, k) => (el[2 * k] ··  » | dr_copieDuHub, dr_copieEtatDuHub, dr_copieEtatPourHub, dr_ouvLisibleCopie |
| `dr_ouvLisible` | b | 671 o | (sans commentaire) affiche/emploie : « , L = [];   if (b.forme ===  · ) { L = (d.seances ·· []).map((s, k) => (k + 1) +  » | dr_invPourHub |
| `dr_ouvLisibleCopie` | b | 86 o | (sans commentaire ni indice) | dr_copiePourHub, dr_invPourHub |
| `dr_ouvMiniature` | x | 315 o | (sans commentaire) affiche/emploie : « <span class= ·  title= » | dr_ouvCarteHtml |
| `dr_ouvNomDom` | dom | 117 o | (sans commentaire ni indice) | dr_ouvLigneVersEl, dr_ouvLignesCopie |
| `dr_ouvNumChapitre` | c, niv | 243 o | (sans commentaire ni indice) | dr_ouvContenu |
| `dr_ouvPoses` | e | 182 o | BN (C17, Paul 11/11 08:15 « 205 : place prévue ») : ce que Paul pose sur une diapo d'ouverture, après son canon (une image), ne fait pas « ta version » : | dr_avecPoses, dr_invAttente, dr_invPoser, dr_invVierge (+1) |
| `dr_ouvRelRetourOter` | — | 94 o | (sans commentaire) touche #o-rel-retour | dr_ouvRelRetourPoser |
| `dr_ouvRelRetourPoser` | h | 735 o | (sans commentaire) affiche/emploie : « #ecran-relecture > .rel · ; b.style.cssText =  » — touche #o-rel-retour | ouvrirOuverture |
| `dr_ouvRelRetourValide` | — | 164 o | C16 AM (dette 7, 2) : la Relecture ouverte depuis « Où en est la classe » porte « ◀ Revenir à Où en est la classe » ; | dr_ouvRelRetourPoser |
| `dr_ouvRendre` | e | 411 o | « ↩ celle du chapitre » : la diapo redevient celle que le chapitre donne (Ctrl + Z de l'Atelier la remet) | dr_ouvBrancherCarte |
| `dr_ouvSeances` | c, classe | 301 o | les séances du chapitre, dans l'ordre (sans la feuille sommaire) ; dans la copie d'une classe, celles qu'elle joue (§12.35, `edtSeancePour`) | arSeancesDuChapitre, dr_ouvCarteHtml, dr_ouvContenu, dr_ouvDates |
| `dr_ouvTaxoId` | — | 207 o | (sans commentaire ni indice) | dr_invSignature |
| `dr_ouvTerminee` | se, classe | 129 o | (sans commentaire ni indice) | dr_ouvContenu |
| `dr_ouvTxtCopie` | b | 134 o | (sans commentaire ni indice) | dr_copieDuHub, dr_ouvLisibleCopie |
| `dr_ouvVars` | ch | 351 o | §5.4 du mandat : le bleu nuit pour les 3e et les 4e | dr_ouvHtml |
| `dr_ouvertureLegere` | h | 2234 o | CU : « jeudi 19 novembre 2026 », comme `dr_heureDe` | dr_lancerNeuf, dr_reactRetour |
| `dr_ouvertureSur` | o, h | 330 o | ce sur quoi l'heure s'ouvre, dit tel quel (réveil n°8, E4 ligne 137 : « sur la réactivation » était un texte fixe) | ouvrirOuverture |
| `dr_ouvrirClasse` | niveau,chcle,snum,apres | 2777 o | (sans commentaire) affiche/emploie : « onglet Pilotage de l · ); }catch(e){}   /* une entrée d » — touche #atelier-ecran | dr_ouvrirLaClasse |
| `dr_ouvrirLaClasse` | niv, chcle, snum, apres | 1365 o | §12.28-3 (a)(e) : l'heure d'une classe s'ouvre dans « la classe en cours » (E1, `dr_ouvrirClasse(niveau, chcle, snum, apres)`) ; | dr_enchLancer, dr_reprendreCours, edtLancer |
| `dr_ouvrirTableau` | — | 575 o | « ⧉ Ouvrir le tableau » (#bvideoproj) et l'ancien « Ouvrir la vue tableau » (`sesOuvrirTableau`) : une seule fenêtre, la page elle-même. Déjà ouverte : elle passe devant. | sesOuvrirTableau |
| `dr_pageDuDevoile` | — | 696 o | la page où le dévoilement mène (la dernière chose dévoilée), lue sur le pilote rendu ; 0 quand rien n'y mène | dr_pageEnJeu |
| `dr_pageEnJeu` | sens | 638 o | « la dernière page » demandée avant que le rendu ne connaisse leur nombre (le rendu la pose, dr-socle.js `rendre`) | devoiler, revoiler |
| `dr_pageTableau` | — | 56 o | la page tableau (?vue=tableau, E3) n'a pas de chapitre ouvert : elle rend les écrans qu'elle reçoit (DR_TAB.ecrans, posés par dr_tabPoserEcran d'E3) | dr_invPoser, dr_seances, dr_trame |
| `dr_pagesImport` | ecrans | 1581 o | (sans commentaire) affiche/emploie : « ); z.className =  · ; z.setAttribute( » | chDiaposTropPleines |
| `dr_paginerReference` | mur, et | 1967 o | (sans commentaire) affiche/emploie : « ; z.setAttribute( · ); (typeof dr_zone ===  » | paginer |
| `dr_palier` | ...a | 87 o | (sans commentaire ni indice) | t5, tick |
| `dr_palierTete` | — | 193 o | §12.29 S1 : la barre ne s'ouvre plus — gardée vide parce que `dr_tout` (dr-atelier.js, E1) l'appelle encore après chaque rendu ; E1 peut retirer cet appel | — |
| `dr_papierFiches` | h | 1443 o | (sans commentaire) affiche/emploie : « <p class= · ; }).join( » | papierHtml |
| `dr_papierParas` | l | 291 o | C16 mandat AB (dette 2) : une ligne de fiche, rendue comme au tableau — un <p> donne un paragraphe, les autres balises sont retirées (un <br> devient une espace) ; | dr_papierFiches |
| `dr_papierPreparer` | h | 552 o | imprimer n'entre pas au journal de l'heure | brancherPapier, recitHtml0, relecture |
| `dr_papierRelire` | h | 727 o | C16 (476 ; Paul, 04/11 04:10, acquis) : | papierHtml |
| `dr_papierRetirer` | — | 74 o | (E4 · relecteur neuf du site) le papier imprimé est celui de cet instant, ma version comprise ; hors de la Relecture rien n'est retenu | dr_papierPreparer, relecture |
| `dr_paquetHeure` | clos | 5164 o | (sans commentaire) affiche/emploie : « entre pas dans les diapos jouées de l · écran  » | _drPaquetHeure, dr_cloreFin, dr_traceAuto |
| `dr_paquetPatch` | ch, p, libelle | 2393 o | (sans commentaire) affiche/emploie : « y écrit : la course du hub n · , headers: {  » | dr_cloreFin, dr_traceAuto |
| `dr_parDiapoRempli` | pd | 1185 o | (sans commentaire ni indice) | dr_lireJoue, dr_reprendre, dr_sesAppliquer |
| `dr_parRangSur` | x | 135 o | CS — même règle pour les autres champs d'une diapo rangés par rang de bloc (`tailles`, `fsBloc`, `textes`) : un objet, sans place vide. | dr_parDiapoRempli, rendre |
| `dr_parquer` | — | 154 o | (sans commentaire ni indice) | atClasseFermer, atVuesAller, atVuesPoser |
| `dr_partChefMaj` | — | 851 o | (sans commentaire ni indice) | dr_partInit, dr_partListe, dr_partRecu |
| `dr_partDonner` | chemin, v | 200 o | (sans commentaire ni indice) | dr_partChefMaj, dr_partRecu |
| `dr_partFinSecours` | — | 155 o | (sans commentaire ni indice) | dr_partInit, dr_partRecu |
| `dr_partInit` | — | 1111 o | (sans commentaire) affiche/emploie : «  }); dr_partPoster({ t:  » | — |
| `dr_partListe` | — | 141 o | (sans commentaire ni indice) | dr_partTaire, dr_sesEcouter |
| `dr_partMesChemins` | — | 101 o | (sans commentaire ni indice) | dr_partChefMaj, dr_partInit, dr_partListe, dr_partRecu |
| `dr_partPoster` | m | 51 o | (sans commentaire ni indice) | dr_partChefMaj, dr_partInit, dr_partListe, dr_partRecu |
| `dr_partRecu` | m | 849 o | (sans commentaire) affiche/emploie : « ) { dr_partPoster({ t:  » | dr_partInit |
| `dr_partSecours` | — | 180 o | le secours : aucun chef entendu depuis 6 s (verrou indisponible, onglet chef figé) — cet onglet reprend ses flux lui-même, par son gardien | dr_partInit |
| `dr_partTaire` | h | 191 o | (sans commentaire ni indice) | dr_sesTaire |
| `dr_partagerHeures` | utile | 751 o | trame en mémoire → minutes utiles de la frontière que j'y ai posée | dr_frontiereHorsClasse, dr_lancerNeuf, dr_reprendre |
| `dr_partsHeure` | h, parEid | 889 o | les prises de parole de l'heure pour son paquet : celles du VIF et de la palette (`S.parts`), et chaque réponse écrite avec son élève dans une diapo jouée cette heure — C1 4b.5 : | dr_elevesParole, dr_paquetHeure |
| `dr_pasEnregistre` | — | 563 o | CM : une écriture partie pendant la relecture : la relecture ne compte pas | dr_syncEcrire |
| `dr_passePlace` | x, diapos, fin | 702 o | (sans commentaire ni indice) | passeHtml |
| `dr_photoTrame` | — | 555 o | CA (C17, Paul 12/11 18:46 — mesuré au faux hub, sonde-ca) : la photo gardait la diapo en JSON, sans ses marques cachées (`dr_pose`, `dr_inv`…) ni la nature de son heure. | dr_annuler, dr_annulerCoupure, dr_annulerSuivre |
| `dr_phraseActivite` | — | 468 o | §12.30 (Paul, 27/10 08:05 : « remets la, c'était une fonctionnalité ») : la phrase de l'activité en cours, mot pour mot comme dans la barre de la ③ (l'ex-`alerteTexte`, tombée ici : | dr_phraseLigne |
| `dr_phraseLigne` | — | 189 o | (sans commentaire) affiche/emploie : «  hidden » | — |
| `dr_phraseSuite` | — | 328 o | E4 (§12.61 (1), Paul 28/10 14:36, point 481 « oui ») : la seconde moitié de l'ex-`alerteTexte` de la ③, mot pour mot, aux mêmes moments (les paliers) ; à l'heure du cahier, l'heure de la case | dr_phraseActivite |
| `dr_placerFins` | E, h | 344 o | tous les « Cahier de textes », pour que la reprise retrouve le même ordre | dr_appliquerHeures, dr_refaireHeures |
| `dr_placerVolet` | — | 477 o | (13, contrat §8.3) la colonne unique : le #volet du déroulé vit sous la séance dépliée de la colonne du site (.at-som-volet, posé par atSomInjecterEcrans) ; | atSomPlier, dr_monter, dr_parquer |
| `dr_poseMk` | ev, sup | 1505 o | (sans commentaire) affiche/emploie : «  ? String(n) :  · , w, h: hh }); /* (E4 · B3) lisait  » | — |
| `dr_poseSi` | el, quoi, v | 54 o | §12.56 (1) (a)(d) — la règle du redessin : on ne pose que ce qui change. dr_poseSi(el, 'textContent' · 'className' · 'title' · 'disabled' · 'hidden', v) ; | dr_annulerBouton, lancerRepetition, tick |
| `dr_poserEidReactivation` | e, h, sk | 106 o | (sans commentaire ni indice) | dr_reactivationConstruire |
| `dr_posesMarquees` | e | 100 o | (sans commentaire ni indice) | dr_invPourHub |
| `dr_ppopEcarter` | p | 1368 o | (sans commentaire) affiche/emploie : « élève ne couvre pas les boutons de la fin de l · ; }   /* toujours entière dans l » — touche #droite-fin, #fin | ouvrirPart |
| `dr_prelire` | chemin | 333 o | (sans commentaire ni indice) | dr_lancerPrelire |
| `dr_prepCahierRendre` | — | 196 o | (sans commentaire ni indice) | — |
| `dr_prepCahierVoir` | — | 240 o | (sans commentaire ni indice) | — |
| `dr_preparer` | E | 224 o | (sans commentaire ni indice) | dr_classeSuitOrdre, dr_classeSuitTrame, dr_derouleDe, dr_invConvertir (+15) |
| `dr_prochainesEch` | slug | 407 o | (sans commentaire ni indice) | dr_classe |
| `dr_proposer` | — | 3814 o | `dr_proposer()` (contrat §12.6, relance du 21/10) : | dr_frontiereHorsClasse, dr_hclasseNom, dr_heuresParDurees, dr_lancer |
| `dr_pseudoAct` | e, i, rituel | 845 o | les activités de la fin de l'heure, et chaque diapo sans activité comme la sienne (réveil n°3, points 3 et 5 ; C1 7.0-7.1) : la trame réelle n'a pas encore d'activités ; | activitesDeLHeure, dr_activitesOuDiapos, dr_cahierActLigne, dr_cahierAvanceLib (+2) |
| `dr_qSansReponse` | e, b | 128 o | E1 (§12.33 bis, dette 13 · 76) : la question du bilan « sans réponse attendue » (§12.23 : | elements, rendre |
| `dr_rangAffiche` | si | 202 o | E1 (§12.39, 13 · 80) : `dr_cles` est l'INDEX interne du volet (S.si ↔ clé, jamais écrit au hub, jamais montré) ; le numéro MONTRÉ est le rang dans l'`ordre` (`seRangDe`, le même que Structure) ; | envoyerVersSeance |
| `dr_rangSeance` | sk | 66 o | (sans commentaire ni indice) | dr_creneauApres, dr_derouleDe, dr_lireSousObjets, dr_suivreSeance |
| `dr_rappelDetecter` | — | 492 o | après chaque modification de l'atelier : une fiche qui vient d'apparaître et qui est déjà dans le chapitre devient un rappel | — |
| `dr_rappelHtml` | b, bi, et | 601 o | « ↻ Rappel — … » sur la fiche (crochet du rendu, dr-socle.js) ; au pilote et au tableau ; dans l'atelier, un clic ouvre la question | rendre |
| `dr_rappelOuvrir` | bi | 2080 o | (sans commentaire) affiche/emploie : « btn${b.rappel.motif === m.c ?  ·  data-motif= » — touche #dr-rap-libre, #dr-rap-ok, #dr-rap-x | dr_rappelDetecter |
| `dr_rappelSuivre` | — | 285 o | (sans commentaire ni indice) | dr_rappelDetecter |
| `dr_reactAnnoncee` | h | 67 o | (sans commentaire ni indice) | dr_ouvertureLegere, dr_ouvertureSur, dr_reactHorsCopie |
| `dr_reactApercuRendre` | — | 2058 o | (sans commentaire) affiche/emploie : « un rendu à l · heure d » | dr_reactModifiee, dr_reactRetourCalculee, dr_reactVoir |
| `dr_reactApresCloture` | C, h, local, cb | 3030 o | (1) à la clôture de l'heure h : la diapo de l'heure h+1, depuis le paquet qui vient d'être clos, dans la copie | dr_cloreFin |
| `dr_reactAvantLancement` | — | 61 o | (3) voir sans lancer : l'aperçu dans le pilote | p8ReactAvantLancement |
| `dr_reactBoutonHtml` | h | 2537 o | (sans commentaire) affiche/emploie : « rien à réactiver ·  (depuis  » | dr_ouvertureLegere, ouvrirOuverture |
| `dr_reactBrancher` | h, redessiner, retour | 829 o | (sans commentaire) touche #o-react-modifier, #o-react-reg, #o-react-voir | dr_ouvertureLegere, ouvrirOuverture |
| `dr_reactCheminC` | — | 243 o | (sans commentaire ni indice) | dr_reactEcrireCopie, dr_reactVoir |
| `dr_reactChoix` | h | 103 o | (sans commentaire ni indice) | dr_ordreOuverture, dr_reactAnnoncee, dr_reactBoutonHtml, dr_reactInserer |
| `dr_reactDecal` | h | 40 o | annoncée mais pas encore dans la copie (l'heure 1) : la puce est à part | ouvrirOuverture |
| `dr_reactDejaLa` | h | 124 o | (sans commentaire ni indice) | dr_lancerNeuf, dr_ouvertureLegere, dr_reactApresCloture, dr_reactBoutonHtml (+4) |
| `dr_reactDepuisLisible` | c | 487 o | C16 mandat AN : l'heure d'où vient la réactivation, dite à Paul en clair (« lundi 14 septembre, 08 h 57 », et la séance quand c'est une autre) — avant : la clé brute de l'heure | dr_ouvertureLegere, dr_reactBoutonHtml |
| `dr_reactEcran` | h | 131 o | le chemin `C` de la classe connu avant le lancement (l'ouverture depuis la case) | dr_reactEcranOuPrete, dr_reactMiniRendre, dr_reactOuvertureAssurer, dr_reactPoser (+1) |
| `dr_reactEcranDe` | eid | 100 o | (sans commentaire ni indice) | dr_reactModifiee, dr_reactRetourCalculee |
| `dr_reactEcranOuPrete` | h | 113 o | l'écran de l'heure h : celui de la copie, sinon celui tenu en mémoire (l'heure 1 : la copie n'existe pas avant le lancement) | dr_ouvertureLegere, dr_reactAnnoncee, dr_reactBoutonHtml |
| `dr_reactEcrireCopie` | C, motif, cb | 373 o | la copie de la classe réécrite (C/ecrans) — par le chemin connu, pas par `dr_copieAuto` (hors heure lancée, `dr_clPeutEcrire` refuse) | dr_reactApresCloture, dr_reactModifiee, dr_reactRetourCalculee |
| `dr_reactEnteteRendre` | e | 1386 o | l'entête du pilote (`.scene > .titre`, jamais au tableau) : le retour à l'écran d'ouverture ; « ta version » + ↩ quand les blocs diffèrent de la version calculée (§12.26-5) | dr_reactApercuRendre, dr_reactModifiee |
| `dr_reactEstModifiee` | e | 257 o | (sans commentaire ni indice) | dr_reactBoutonHtml, dr_reactEnteteRendre, dr_reactModifiee, lancerHeure |
| `dr_reactHorsCopie` | h | 53 o | (sans commentaire ni indice) | dr_reactDecal, dr_reactPuceHtml |
| `dr_reactInserer` | h | 698 o | (sans commentaire ni indice) | dr_lancerNeuf |
| `dr_reactMiniRendre` | h | 1016 o | C16 AM (dette 7, 3) : la diapo de réactivation montrée sur l'écran d'ouverture, rendue et réduite comme l'aperçu du cahier de textes (`apercuOuvrir`) ; | dr_reactBrancher |
| `dr_reactModifiee` | — | 629 o | (4) après la frappe de Paul dans la diapo (E1 l'appelle, ou `dr_sauve` enveloppé) : la copie écrite, la mention à jour | ecrireDansDiapo |
| `dr_reactNormaliser` | h, p | 456 o | l'écran rendu par E4, normalisé pour la copie : rôle, heure, eid du socle, dur, la version calculée gardée (§12.26-5) — l'objet lui-même (l'heure 1 le tient en mémoire jusqu'au lancement) | dr_reactApresCloture, dr_reactPoser |
| `dr_reactNormaliserCopie` | E, sk | 575 o | (sans commentaire ni indice) | dr_appliquerHeures, dr_heureContinue, dr_partagerHeures |
| `dr_reactNumsActuels` | e | 1031 o | C16 366 et 643 (mandat G, nuit du 04/11) — « Où en sommes-nous ? » PAS ENCORE MONTRÉE PREND LES NUMÉROS DE LA TRAME : | dr_fusionCopie, dr_reactivationConstruire |
| `dr_reactOuvertureAssurer` | h, C, cb | 197 o | DA (SF3-01, SF3-02 ; Paul : « une ouverture n'est pas un geste, elle n'écrit rien ») : | dr_lancerNeuf |
| `dr_reactPoser` | h, p | 624 o | poser l'écran dans `seance().ecrans`, devant la première diapo de l'heure h (le socle la met en tête) ; une fois | dr_reactApresCloture, dr_reactInserer, dr_reactOuvertureAssurer, dr_reactVoir |
| `dr_reactPreparer` | h | 596 o | (sans commentaire) affiche/emploie : « la réactivation n’a pas pu être construite ( · rien de joué avant : rien à réactiver » | dr_reactEcranOuPrete, dr_reactPreparerAsync |
| `dr_reactPreparerAsync` | h, cb | 481 o | (sans commentaire) affiche/emploie : « rien de joué avant : rien à réactiver » | dr_lancerNeuf, dr_reactOuvertureAssurer |
| `dr_reactPuce` | h, n, act | 384 o | la puce « n. Où en sommes-nous ? » de l'écran d'ouverture : cliquable, elle ouvre la diapo dans le pilote sans lancer (§12.26-3) | dr_ouvertureLegere, dr_reactPuceHtml, ouvrirOuverture |
| `dr_reactPuceHtml` | h | 74 o | (sans commentaire ni indice) | dr_ouvertureLegere, ouvrirOuverture |
| `dr_reactRetour` | — | 874 o | retour à l'écran d'ouverture | dr_reactApercuRendre, dr_reactEnteteRendre |
| `dr_reactRetourCalculee` | — | 625 o | (5) ↩ : la version calculée revient (sans recalcul : `construite.calculee`), la copie est réécrite, la mention tombe | dr_reactEnteteRendre |
| `dr_reactSignature` | blocs | 157 o | les blocs `texte` comparés sans les `id` (E4, RC20 : `dr_reactivationModifiee` fait de même) | dr_reactEstModifiee |
| `dr_reactValide` | e | 86 o | (sans commentaire ni indice) | dr_reactApresCloture, dr_reactInserer, dr_reactMiniRendre, dr_reactPoser (+3) |
| `dr_reactVoir` | h, retour | 850 o | pour E1 : le geste d'écriture s'arme là-dessus (à l'écran d'ouverture, S est l'état relu de l'heure d'avant : S.lancee et S.close sont vrais) | dr_reactBrancher |
| `dr_reactivationCheminAvant` | — | 804 o | (E1, §12.35 (3), registre 13 · 67) la séance d'avant est la dernière séance POUR la classe : | — |
| `dr_reactivationCheminsAutres` | — | 514 o | C16 mandat AN (NOTE-Z dette 17, C16 764) : | dr_reactivationPreparer, dr_reactivationSource |
| `dr_reactivationConstruire` | n | 4723 o | l'écran « Où en sommes-nous ? » de l'heure n, ou null (DR_REACT_RAISON dit pourquoi) | dr_reactPreparer, dr_reactivationPreparer |
| `dr_reactivationCopieBlocs` | blocs | 136 o | (§12.26-5) la version calculée, gardée dans l'écran : `construite.calculee` = les blocs à la construction (copie profonde, sans les `id` que dr_preparer pose). `dr_reactivationModifiee(e)` : | dr_reactivationConstruire, dr_reactivationRetour |
| `dr_reactivationEmpreinte` | blocs | 210 o | (sans commentaire) affiche/emploie : «  : b.txt), (b.el ·· []).map(x => (x && typeof x ===  » | dr_reactivationModifiee |
| `dr_reactivationModifiee` | e | 177 o | (sans commentaire ni indice) | dr_reactEstModifiee |
| `dr_reactivationPreparer` | h, cb, local | 1232 o | lit les paquets d'heures de la classe (cette séance, la séance d'avant), puis rend l'écran de l'heure h à cb (E2, `dr_reactPreparerAsync(h, cb)`) : | dr_reactApresCloture, dr_reactPreparerAsync |
| `dr_reactivationRetour` | e | 321 o | (sans commentaire ni indice) | dr_reactRetourCalculee |
| `dr_reactivationSource` | n | 853 o | l'heure d'avant jouée — C16 mandat AN : LA DERNIÈRE HEURE VRAIMENT JOUÉE par la classe, par sa fin réelle (`finReel`, sinon `maj`) : | dr_reactivationConstruire |
| `dr_reactivationTravail` | t, dejaDites | 1349 o | le travail donné : le texte du cahier de textes de l'heure d'avant (`travailTexte` du paquet = `texteTravailED()` d'E2 : | dr_reactivationConstruire |
| `dr_reactivationsDesEcrans` | — | 157 o | (sans commentaire ni indice) | dr_etatHeure |
| `dr_recitA` | nom | 101 o | les accès (E4) : une lecture, jamais une seconde copie | dr_recitActivites, dr_recitChapitre, dr_recitClasseNom, dr_recitHeure (+2) |
| `dr_recitAHeure` | t, hm | 352 o | (sans commentaire) affiche/emploie : « , { timeZone:  · , year:  » | dr_recitFinMs, dr_recitHeure |
| `dr_recitAct` | e, di, h, actuel | 539 o | (sans commentaire ni indice) | dr_reactivationConstruire, recitHtml0, troisTemps |
| `dr_recitActivites` | — | 315 o | (sans commentaire ni indice) | chapitreHtml, dr_reactNumsActuels, dr_reactivationConstruire, recitHtml0 (+1) |
| `dr_recitAuTableau` | — | 87 o | (sans commentaire ni indice) | dr_docHtmlRef, dr_feuilleRedessiner, dr_feuilleRedessiner0, dr_feuillesAffichees |
| `dr_recitAuto` | — | 1446 o | (sans commentaire) affiche/emploie : « avoir lu ce qui est au hub : on n · heure, rien ne s » | — |
| `dr_recitBloc` | b | 141 o | (E4 · dette 13 · 8) ce que la classe a vu : | dr_recitEcranVu |
| `dr_recitChamps` | — | 123 o | (sans commentaire ni indice) | dr_changerDeClasse, dr_lancerNeuf, dr_recitAuto, dr_recitChargerClasse (+1) |
| `dr_recitChampsEtat` | — | 415 o | (sans commentaire ni indice) | dr_changerDeClasse, dr_enchPageNeuve, dr_recitChargerClasse |
| `dr_recitChapitre` | — | 298 o | (sans commentaire) affiche/emploie : « )[0]) */ const D = dr_recitSim(); return D ? (D.chapitre ··  » | dr_relIaTexte, papierHtml, recitHtml0, recitSeanceHtml |
| `dr_recitCharger` | cb | 1003 o | (sans commentaire) affiche/emploie : «  + c] = dr_recitEmpreinteSansMaj(v[c]); DR_RECIT_HUB[C +  » | dr_recitAuto, relecture |
| `dr_recitChargerClasse` | slug, cb | 3052 o | (sans commentaire) affiche/emploie : « heure du 04/11 de la 3 F.A. montrait le récit de l · emploi du temps — avant, pendant ou après l » | dr_relireTrace, relecture |
| `dr_recitChemin` | — | 242 o | (sans commentaire) affiche/emploie : « ; } catch (e) { return  » | dr_creneauApres, dr_creneauEnvelopper, dr_creneauParts, dr_recitAuto (+7) |
| `dr_recitCitations` | h, di, bi, e | 1880 o | (sans commentaire) affiche/emploie : « )[0] === String(bi)).forEach(x => { if (x.type ===  · ) + x.k; const pose = fiche ? x.pose !== false : x.type ===  » | dr_papierFiches, recitHtml0 |
| `dr_recitClasseNom` | — | 462 o | (sans commentaire ni indice) | dr_creneauApres, dr_creneauParts, dr_relIaTexte, dr_relueEnHaut (+4) |
| `dr_recitClasseParDefaut` | — | 207 o | (sans commentaire ni indice) | relecture |
| `dr_recitClassesJouees` | — | 632 o | (sans commentaire ni indice) | dr_recitClasseParDefaut |
| `dr_recitCle` | h | 270 o | (relance E4, I4 tranché) C/recit est indexé par la CLÉ DE L'HEURE (_drCleHeureDe : <iso>_<créneau>_<classe>), pas par son numéro : | dr_creneauApres, dr_creneauAvantED, dr_creneauAvantLire, dr_creneauFinED (+6) |
| `dr_recitContenuED` | rec | 124 o | le contenu de séance : le récit affiché sans le travail à faire (ni ce qui le suit, comme la maquette le coupait) | dr_creneauED, dr_enchainer, ouvrirFin, recitHtml0 |
| `dr_recitCopierED` | html, texte, ok, dire | 902 o | (sans commentaire) affiche/emploie : «  (texte simple) · )); else dire( » | brancherChapitre, ouvrirFin, recitHtml0, recitSeanceHtml |
| `dr_recitCorrApplique` | x, cs | 460 o | (sans commentaire) affiche/emploie : « élève de sa dernière correction ; `corrDe` garde l » | dr_partsHeure, dr_recitCorrections, dr_relRepsCorrigees, dr_repsDiapos |
| `dr_recitCorrList` | — | 428 o | (sans commentaire) affiche/emploie : « heure et C/recit), dans l · emporte */ try { return J.filter(c => c && c.type ===  » | dr_partsHeure, dr_recitCorrApplique, dr_recitCorrections, dr_relRepsCorrigees (+1) |
| `dr_recitCorrections` | — | 337 o | (sans commentaire ni indice) | relecture |
| `dr_recitDateDite` | texte, iso | 799 o | (sans commentaire) affiche/emploie : « ).replace(/[\u0300-\u036f]/g,  · ).toLowerCase(); const mois = [ » | dr_recitTravailDate, recitHtml0 |
| `dr_recitDecalage` | d | 398 o | (sans commentaire) affiche/emploie : « , { timeZone:  · , hourCycle:  » | dr_recitAHeure |
| `dr_recitDiapoDe` | o, h | 531 o | (sans commentaire) affiche/emploie : « diapo «  ·  : l; } } catch (e) {} return  » | passeHtml |
| `dr_recitDiaposParActId` | l | 249 o | (prompt d'injection §1.6) un chapitre importé déclare l'activité de chaque diapo par son `actId` ; ses `activites` n'ont pas de liste `diapos` (un JSON n'a pas d'eid) : | dr_recitActivites |
| `dr_recitDocuments` | — | 1098 o | (sans commentaire) affiche/emploie : « ) : (feuille ?  ·  : (x.o.kind ··  » | docHtml, dr_docEtat, dr_documents, dr_recitOuvrirItem (+2) |
| `dr_recitEchLib` | iso | 211 o | CG (395a ; Paul : « la date choisie est toujours dans ce qui part vers École Directe et dans le récit ») — LE TRAVAIL TEL QU'IL PART VERS ÉCOLE DIRECTE. | dr_recitTravailDate |
| `dr_recitEcheanceDe` | iso | 265 o | (E4 · A4) un rang tiré du journal décalait la numérotation (deux « diapo 1 ») : la diapo jouée sans rang se dit « la diapo — <son nom> » | dr_recitEchLib, dr_relIaTexte, recitHtml0 |
| `dr_recitEcranVu` | h, e | 582 o | (sans commentaire ni indice) | dr_papierFiches, dr_suiteDevoiles, recitHtml0 |
| `dr_recitEleves` | — | 318 o | (sans commentaire ni indice) | dr_corrigerReponse, dr_recitPresents, dr_relIaTexte, passeHtml (+1) |
| `dr_recitEmpreinteSansMaj` | x | 194 o | (sans commentaire ni indice) | dr_recitAuto, dr_recitCharger |
| `dr_recitEnCours` | — | 100 o | C16 610 (nuit A) : les heures closes, sans la case vide 0 du tableau rendu par le hub | dr_creneauParts, dr_recitChargerClasse, dr_recitChemin, dr_recitEleves (+6) |
| `dr_recitEtatDe` | h | 415 o | (sans commentaire) affiche/emploie : « ) == null ? null : g( » | dr_recitAuto, dr_recitCharger |
| `dr_recitFinMs` | h | 204 o | C16 534 (mandat AE, Paul : « ces trois temps ne doivent apparaître qu'une fois chacun : au début, au milieu, à la fin […] La fin doit être vraiment la toute fin, les 10 dernières minutes ») : | dr_recitTranches |
| `dr_recitFinReel` | h | 1286 o | contrat §12.20 : la fin réelle de l'heure h — `S.finReel` (l'heure de la page, écrite par E2 au « Clore »), `S.heuresCours[h].finReel`, sinon l'horodatage de la clôture (`S.closes[h]`) ; | dr_recitFinMs, recitHtml0 |
| `dr_recitFinieA` | h, e, i | 666 o | C16 783 / 855 (mandat AE) : le verdict dit ce que la classe avait vu À LA FIN DE CETTE HEURE-LÀ, lu dans le journal (les heures jusqu'à h) — avant, `finie` lisait l'état d'aujourd'hui : | troisTemps |
| `dr_recitFinsPoser` | — | 1940 o | (E4 · relecteur continu B3, cadrage 2 §2.3, cadrage 1 §4.7) « ⚠ à corriger » : dire qui a répondu ; l'entrée du journal reçoit l'élève, une entrée « reponse-corrigee » garde la trace | relecture |
| `dr_recitHDeCle` | cle | 327 o | (sans commentaire ni indice) | dr_recitCharger |
| `dr_recitHeure` | h | 1433 o | h → {jour, debut, fin, base} lus dans les paquets H de la classe (dr_recitChargerHeures) | chapitreHtml, dr_creneauApres, dr_papierRelire, dr_recitFinMs (+10) |
| `dr_recitHeureBilan` | — | 229 o | (prompt d'injection §1.3) le bilan est unique et dernier : son heure est celle de la diapo `role: "bilan"`, à défaut la dernière heure de la séance — l'heure 2 était écrite en dur | recitHtml0, recitSeanceHtml |
| `dr_recitHeuresCloses` | — | 158 o | (sans commentaire ni indice) | chapitreHtml, relecture |
| `dr_recitHeuresTouchees` | — | 141 o | (sans commentaire ni indice) | dr_recitAuto, dr_recitCharger |
| `dr_recitHm` | t | 150 o | (sans commentaire) affiche/emploie : « , { timeZone:  · , hour:  » | dr_recitHeure |
| `dr_recitHtmlPropre` | html | 1550 o | (sans commentaire) affiche/emploie : « ); out.className =  · ; out.innerHTML = html;   out.querySelectorAll( » — touche #rel | dr_recitCopierED |
| `dr_recitJourDe` | t | 322 o | (sans commentaire) affiche/emploie : « , { timeZone:  · , weekday:  » | dr_papierRelire, dr_recitHeure |
| `dr_recitJournal` | type, x | 252 o | (E4 · relecteur 03:10) le numéro se compte dans l'ordre de la trame, continu sur la séance (cadrage 2 · 1.1 bis) : | basculerRecit, brancherChapitre, dr_corrigerReponse, gardeCopie (+2) |
| `dr_recitLibDiapo` | di, h | 404 o | (sans commentaire) affiche/emploie : « ordre de l · est pas relu : le rang se lit alors dans le journal de l » | dr_recitDiapoDe, passeHtml |
| `dr_recitLienED` | — | 251 o | (E4 · relecteur neuf du site) la classe relue, pas celle du socle | — |
| `dr_recitMemVue` | v | 1001 o | (sans commentaire ni indice) | dr_changerDeClasse |
| `dr_recitNature` | e, h | 429 o | (sans commentaire) affiche/emploie : « heure (suivante si le rang monte de un, retour s » | passeHtml |
| `dr_recitNumAct` | di | 391 o | (sans commentaire ni indice) | dr_recitAct |
| `dr_recitNumJoue` | a, h | 271 o | (sans commentaire ni indice) | chapitreHtml, dr_recitAct, dr_relIaTexte, recitHtml0 |
| `dr_recitNumsDuPaquet` | x | 238 o | C16 366 et 643 (mandat G, nuit du 04/11) — LA NUMÉROTATION PAR SÉANCE : | dr_recitCharger |
| `dr_recitOrdres` | — | 564 o | (sans commentaire ni indice) | relecture |
| `dr_recitOuvLignes` | e, b, di, nDev | 1212 o | C17 BZ : les lignes d'une diapo d'ouverture telles que le tableau les montre — son rendu même (dr_ouvHtml, pilote: false), les lignes non dévoilées retirées ; lu, rien n'est écrit | recitHtml0 |
| `dr_recitOuvrirItem` | id | 331 o | (sans commentaire ni indice) | dr_docHtmlRef, dr_docsPanneau |
| `dr_recitPartsCorriger` | h, c | 1312 o | (sans commentaire) affiche/emploie : « heure réécrit, une fois, le résumé de l · entrée de la réponse prend le bon élève, ou l » | dr_corrigerReponse |
| `dr_recitPerd` | o, hub | 243 o | (sans commentaire ni indice) | dr_recitAuto |
| `dr_recitPoser` | h, o | 662 o | (sans commentaire) affiche/emploie : «  ? o.version : null); pose( · , o.moi != null ? o.moi : o.texte); pose( » | dr_recitAuto, dr_recitCharger |
| `dr_recitPoserEcrans` | l | 285 o | (E4 · relecteur continu B4) les écrans de la classe relus au hub (C/ecrans) avec une heure close : un bloc écrit pendant l'heure n'est que là | dr_recitChargerClasse |
| `dr_recitPresents` | h | 299 o | C16 610 (nuit A) : les élèves de la classe relue (« Qui a répondu », les absents) ; `ELEVES` reste celle du pilotage | recitHtml0 |
| `dr_recitProblematiqueSuit` | h, di | 381 o | C16 (㉛) : la diapo « Notre problématique » (rôle `problematique`, ou son bloc d'ouverture) suit-elle la présentation du chapitre (rang `di`) dans l'heure h ? | — |
| `dr_recitProchaines` | — | 343 o | (sans commentaire ni indice) | chapitreHtml, dr_papierRelire, dr_recitEchLib, recitHtml0 |
| `dr_recitPseudoTexte` | c, x | 380 o | C17 mandat BG (Paul, 10/11 21:44 : « ce que je colle doit être exactement ce que je vois ») : | dr_recitStylesEnLigne |
| `dr_recitRappel` | b | 232 o | (sans commentaire ni indice) | dr_papierFiches, recitHtml0 |
| `dr_recitRattrapee` | h | 104 o | (sans commentaire ni indice) | dr_papierRelire, recitHtml0, recitSeanceHtml, troisTemps |
| `dr_recitSansRepetes` | l | 371 o | (sans commentaire) affiche/emploie : « entrée « diapo » d » | passeHtml, troisTemps |
| `dr_recitSeanceN` | sk | 328 o | (sans commentaire ni indice) | dr_recitDocuments |
| `dr_recitSeanceTitre` | — | 102 o | /classes/<classe>/ed.lien (dr_classe d'E1) ; sans valeur, rien | dr_creneauFinED, dr_relIaTexte, recitHtml0, recitSeanceHtml (+1) |
| `dr_recitSim` | — | 88 o | (sans commentaire ni indice) | dr_recitActivites, dr_recitChapitre, dr_recitClasseNom, dr_recitDocuments (+3) |
| `dr_recitSnum` | — | 265 o | (E4 · mandat §5) LES DOCUMENTS PAR RÉFÉRENCE (cadrage n°7) Les documents d'une séance sont les items de sce.items (ce que Structure connaît : ed2Documents) ; une seule copie, celle de Structure. | dr_recitClassesJouees, dr_recitDocuments |
| `dr_recitStylesEnLigne` | out | 2230 o | (sans commentaire) affiche/emploie : « , cs.color]); if (!vide(cs.backgroundColor)) { d.push([ · ) d.push([ » | dr_recitHtmlPropre |
| `dr_recitTaxo` | — | 228 o | (sans commentaire ni indice) | chapitreHtml, dr_reactivationConstruire |
| `dr_recitTexteDe` | html | 260 o | sans le travail à faire (cadrage 2 · 1.9) ni le repère de la suite (pour Paul) ; le bilan reste, comme l'ancien copierED | dr_recitCopierED |
| `dr_recitTranches` | h | 277 o | (sans commentaire ni indice) | tempsDe, troisTemps |
| `dr_recitTravailDate` | texte, iso | 356 o | (sans commentaire) affiche/emploie : « Pour la prochaine séance ( » | brancherChapitre, ouvrirFin, recitHtml0 |
| `dr_recitTraversee` | h, di, el | 797 o | CO (point 9, Paul 17/11 10:29) : | dr_paquetHeure, dr_relJouees, passeHtml, troisTemps |
| `dr_recitUrlDe` | it | 557 o | (sans commentaire) affiche/emploie : « ).trim(), src = it.source ··  · ; if (!ref) return  » | dr_recitDocuments |
| `dr_refRelative` | ref | 143 o | la SEULE fonction qui écrit l'adresse de mjpc-medias (l'Atelier, l'import, le site) | dr_imageAdresse, dr_ouvCarteHtml, dr_ouvHtml, dr_ouvMiniature (+2) |
| `dr_refaireHeures` | E, h, utile | 375 o | `dr_estRituel` (le rituel reconnu à son titre) est tombée le 23/10 (§12.22 a, §12.25-6) : la réactivation n'est jamais dans la trame, le site la construit | dr_heureContinue |
| `dr_reglageReactBrancher` | z | 297 o | (sans commentaire ni indice) | dr_tout |
| `dr_reglageReactHtml` | — | 724 o | E1 (§12.25 (5)) : l'entête de l'Atelier dit le réglage de la séance — ouvrir chaque heure par la réactivation, oui (le défaut) ou non — par les deux fonctions d'E2 ; un clic le change | voletAtelier |
| `dr_reglageReactivation` | sk, v, cb | 545 o | (sans commentaire) affiche/emploie : « Réglage de la réactivation de la séance » — ECRIT au hub | dr_reactBrancher, dr_reglageReactBrancher |
| `dr_reglageReactivationLu` | sk | 187 o | (sans commentaire) affiche/emploie : « ; } catch (e) { return  » | dr_reactBoutonHtml, dr_reactChoix, dr_reglageReactHtml |
| `dr_relGrand` | i, pg | 1704 o | (sans commentaire) affiche/emploie : « ; g.title =  · <div class= » — touche #dr-rel-grand, #dr-zone | — |
| `dr_relGrandFermer` | — | 109 o | (sans commentaire) affiche/emploie : « ); g.innerHTML =  » — touche #dr-rel-grand | dr_relGrand |
| `dr_relIaBouton` | — | 690 o | (sans commentaire) affiche/emploie : « ); if (!rel) return; let b = document.getElementById( · ); if (!b) { b = document.createElement( » — touche #dr-rel-ia, #dr-rel-ia-bas, #rel | relecture |
| `dr_relIaCopier` | — | 846 o | (sans commentaire) affiche/emploie : « ; ta.value =  · ; }   const repli = () => { if (!ta) return dit( » — touche #dr-rel-ia-dit, #dr-rel-ia-repli | — |
| `dr_relIaTexte` | — | 6203 o | (sans commentaire) affiche/emploie : « aucun élève ·  + String(np.nom).charAt(0) +  » | dr_relIaCopier |
| `dr_relJouees` | h | 270 o | (sans commentaire ni indice) | dr_voletRelu |
| `dr_relRepsCorrigees` | di, reps | 407 o | C16 mandat AB (dette 13, Paul 05/11 09:00) : la diapo en grand montre le prénom corrigé (« qui a répondu », dr_recitCorrApplique) — sur une copie, rien n'est réécrit dans la diapo | dr_relGrand |
| `dr_relectureVisible` | — | 101 o | (sans commentaire) touche #ecran-relecture | dr_ouvRelRetourValide |
| `dr_relireIci` | — | 271 o | « Relire l'heure » au pilotage : la Relecture de l'heure close, sur place (l'onglet Relecture, le récit de cette heure) | — |
| `dr_relireTrace` | chemin, h | 2168 o | §12.66 (3) : la même Relecture, pour la bande de clôture — `chemin` : celui de la copie de la classe (…/deroule_joue/<classe>/…), `h` : l'heure | dr_adrRetomber, dr_closConfPoser, dr_creneauOuvrir, dr_edtRelire (+1) |
| `dr_relueEnHaut` | — | 630 o | CR (613, Paul 17/11 18:28) : LA RELECTURE D'UNE CLASSE MONTRE CETTE CLASSE ET ELLE SEULE — en haut, sa classe et son heure (avant : | dr_hclasseMaj, dr_hclasseNom |
| `dr_remplacerNieme` | h, e2, n, f | 157 o | (sans commentaire ni indice) | dr_bMarques, surligne |
| `dr_rendreMur` | et, ecran, cible | 567 o | le rendu, unique pour la fenêtre locale, l'appareil distant et la vue « ⧉ Tableau » : `rendre` du socle | dr_feuilleRedessiner0, dr_tabMontrer, dr_tabPoser, dr_tabRecevoir (+1) |
| `dr_repCle` | x | 261 o | C16 mandat AP (Paul 08/11 18:46 : « le récit de l'heure 2 des dylan affiche toutes les participations en doublons ») : | dr_repsDiapos, dr_repsUne |
| `dr_repEcrire` | chemin, valeur | 339 o | (sans commentaire) affiche/emploie : « , valeur,  · , () => { try { const bd = document.querySelector( » — ECRIT au hub | dr_repEmettre, dr_repTableauDebut, dr_repTableauFin, dr_repTrame (+1) |
| `dr_repEleveSuit` | bi, ri, r | 472 o | C16 571 (MANDAT-RECIT-GEL §2.2) — QUAND PAUL CHANGE L'ÉLÈVE D'UNE RÉPONSE VALIDÉE, LE JOURNAL SUIT (la réponse et sa parole « réponse ») : | brancherAjout |
| `dr_repEmettre` | — | 418 o | (sans commentaire ni indice) | dr_minuteurEnvoyer, dr_repTableauDebut, dr_sesEmettreScene |
| `dr_repEntete` | — | 629 o | le bandeau « Enregistré » du site se referme, et le témoin « Enregistré à … » de l'en-tête ne bouge pas : rien n'est enregistré pour la classe | dr_repTableauDebut |
| `dr_repJ` | si, di, bi, ri | 178 o | C16 571 (MANDAT-RECIT-GEL §2.1-2.2) — UNE RÉPONSE AU JOURNAL, UNE SEULE FOIS. Avant (8.83.0-8.84.0), la réponse n'entrait au journal que par `pousser`, si le tableau était déjà sur sa diapo : | dr_repEleveSuit, dr_repJournaliser, pousser |
| `dr_repJournaliser` | si, di, bi, ri, r | 259 o | (sans commentaire ni indice) | brancherAjout, dr_repLaisseesValider, pousser |
| `dr_repLaisseesValider` | tout | 892 o | CO (569, Paul 17/11, 4 TURING diapo 7 : 6 réponses rangées, 5 participations) — UNE RÉPONSE TAPÉE AVEC SON ÉLÈVE EST UNE PARTICIPATION, MÊME SANS ENTRÉE. Mesuré par le geste : | dr_tout, ouvrirFin |
| `dr_repTableauDebut` | — | 2708 o | (sans commentaire) affiche/emploie : « ; DR_REP.trame =  · heure d » — hub /site/cours_actif | lancerRepetition |
| `dr_repTableauFin` | — | 929 o | C16 (㉘) : les clés échappées, comme en classe | arreterRepetition |
| `dr_repTest` | — | 56 o | (sans commentaire ni indice) | dr_enchRepetition, dr_repEcrire, dr_repTableauDebut, dr_repTableauFin |
| `dr_repTrame` | force | 295 o | C17 BS : la première scène part avec le pointeur (mesuré CPU ×4 : 4 s après, la page occupée à se redessiner) | dr_repEmettre, dr_repTableauDebut, dr_sesAppliquer |
| `dr_reprendre` | cb | 7595 o | (sans commentaire) affiche/emploie : « une après l · état repris de l » | dr_lancer, dr_reprendreQuandPret |
| `dr_reprendreCours` | c | 1017 o | (sans commentaire ni indice) | dr_edtReprendre, dr_sesReprendreEssai, dr_sesReprendreTenant, dr_tcRejoindre (+2) |
| `dr_reprendreQuandPret` | cb, essai | 362 o | contrôle n°68 (E3 retour 60 : « Reprendre » sans l'heure à 1536 / 1920) : | dr_reprendreCours |
| `dr_repsDiapos` | h | 882 o | C16 571 (MANDAT-RECIT-GEL §2.3) — LES RÉPONSES RANGÉES DANS LES DIAPOS AVEC LEUR HEURE ET ABSENTES DU JOURNAL (tapées pendant un gel, 8.83.0-8.84.0 : | dr_JH |
| `dr_repsSures` | reps | 336 o | CS (18/11, l'heure 2 des 4e plantait au lancement : « Cannot read properties of null (reading 'forEach') ») — LES RÉPONSES D'UNE DIAPO, DANS UNE FORME SÛRE. Ici, `reps` est un objet { rang du bloc : | dr_parDiapoRempli, participation, quiAParticipe, rendre |
| `dr_repsUne` | l | 239 o | (sans commentaire ni indice) | dr_JH |
| `dr_restaurer` | j | 612 o | remettre dans la page l'état d'une heure jouée, décodé (`dr_lireJoue`) : S, les dévoilements, le journal ; les rangs refaits | dr_lancerNeuf, dr_reprendre, dr_sesAppliquer |
| `dr_resteHeure` | acts, derniere | 1558 o | (sans commentaire) affiche/emploie : «  ·· e.role ===  ·  ·· (typeof dr_masqueeCachee ===  » | dr_cahierGarde, dr_finDecBrancher, dr_sonneIci, ouvrirFin |
| `dr_roleEnClair` | r | 66 o | (sans commentaire) affiche/emploie : « ).replace(/-/g,  » | dr_sonneIci, dr_titrePoser, volet |
| `dr_rvParas` | html | 459 o | CR (point 6, Paul 17/11 ; la forme acquise à 19:06, captures c6-1) : SOUS « MA VERSION », CE QUE LE RÉCIT COMPOSÉ PAR LE SITE A ET QUE SA VERSION N'A PAS. | dr_rvPlus |
| `dr_rvPlus` | — | 2876 o | (sans commentaire) affiche/emploie : «  && (S.recitVersion ·· {})[h] ===  · #rel [data-rv= » — touche #dr-rv-plus, #rel | — |
| `dr_rx` | re | 184 o | (E4 · relecteur neuf 1) en JavaScript, \b ne connaît pas les lettres accentuées : « poètes » contenait le mot « tes » (→ « poèses »), « cinéma » le mot « ma ». | eleveDitJe |
| `dr_saisir` | question, defaut, cb, libOk | 933 o | (sans commentaire) affiche/emploie : « ); if (v) cb(v); return; }   atModaleChoix( ·  + dr_esc(question) +  » — touche #dr-saisie | brancherDeclare, dr_imageAdresse |
| `dr_sauve` | — | 143 o | l'écriture : dr_sauve (débounce 900 ms, comme atDrEnrAuto), témoin « Enregistré à … » (atDrEnrConfirme) | dr_annuler, dr_mkChanger, dr_rappelOuvrir, dr_sauveMaintenant (+4) |
| `dr_sauveAvantDepart` | — | 107 o | E1 (relecteur neuf n°2) : | — |
| `dr_sauveMaintenant` | depart | 2339 o | (sans commentaire) affiche/emploie : « atelier ouvert pendant l · écrit lui-même (dr_copieAuto se tait tant que l » | dr_sauveAvantDepart, voir |
| `dr_scene` | et | 1951 o | (sans commentaire) affiche/emploie : « heure du tableau, à l · essai garde l » | dr_repEmettre, dr_sceneAuto, dr_sesAppliquer, dr_sesScene (+1) |
| `dr_sceneAuto` | vite | 1941 o | (sans commentaire) affiche/emploie : « écrire, cet appareil n · appareil qui l » | dr_coursEcrire, dr_minuteurEnvoyer, dr_tabReducPas, dr_tabVeiller (+1) |
| `dr_seCite` | suite | 352 o | (sans commentaire ni indice) | narrativiser, recit |
| `dr_seance` | sk | 78 o | (sans commentaire ni indice) | arLire, arTexte, dr_actParEid, dr_copiesSuivre (+24) |
| `dr_seances` | — | 252 o | la vue d'une séance telle que la maquette la lisait (DATA.seances[si] = {titre, ecrans}) : un regard, pas une copie | alertesChapitre, arTaVersion, arTitresDiapos, arreterRepetition (+19) |
| `dr_segDeLHeure` | x, h | 157 o | W (Paul, 06/11 07:04) : à chaque heure, un élève est présent par défaut ; il n'est absent que s'il est marqué absent à CETTE heure (l'appel de la case de l'heure, ou « Absent » dans la participation). | clotureHtml, controleCahier |
| `dr_selEcrire` | — | 571 o | (sans commentaire ni indice) | dr_selMenu |
| `dr_selMenu` | — | 1311 o | (sans commentaire) affiche/emploie : « btn rouge ·  title= » — touche #dr-sel-menu | — |
| `dr_selPeindre` | — | 296 o | (sans commentaire ni indice) | — |
| `dr_selSup` | — | 810 o | (sans commentaire ni indice) | dr_selMenu |
| `dr_selVide` | — | 171 o | [{bi, ei}] — ei null : le bloc entier | dr_selEcrire, dr_selMenu, dr_selSup |
| `dr_sesAppliquer` | v | 6053 o | (sans commentaire) affiche/emploie : « état reçu vient d · ici repart, fusionnée */   if (DR_SES.socle) {   /* ce qu » — touche #bgel, #taille | dr_sesEnvoyerMaintenant, dr_sesRecu |
| `dr_sesArreterTenant` | h, lancer | 696 o | (sans commentaire) affiche/emploie : « appareil qui la jouait, s » | dr_sesRefuser |
| `dr_sesAttend` | — | 288 o | un appareil qui REJOINT une session (la reprise d'une heure ou d'un essai, une répétition adoptée) n'envoie rien avant d'avoir posé le premier état reçu — sinon son état de départ (relu au hub un peu | dr_sesEnvoyer, dr_sesEnvoyerMaintenant, dr_sesRecu |
| `dr_sesBandeau` | — | 2600 o | (sans commentaire) affiche/emploie : «  });     else if (dr_sesFrais(t) && t.quoi ===  · ) c = Object.assign({}, t, { __sorte:  » | dr_sesVeilleDemarrer |
| `dr_sesBase` | v | 250 o | la base d'un état reçu : l'état sur lequel il s'appuie, gardé ici ; inconnue ici (jamais reçu) : | dr_sesAppliquer, dr_sesPoserAutour |
| `dr_sesBulle` | c | 793 o | (sans commentaire) affiche/emploie : «  + (c.test ?  · ;   return c && c.__sorte ===  » | sesReprisePeindre |
| `dr_sesChemC` | p | 119 o | L'ESSAI EN MODE TEST : il se rejoint L'appareil qui reprend un essai passe en mode test (le temps de l'essai, il le dit) ; | dr_sesReprendreEssai, dr_sesTenant |
| `dr_sesClosAilleurs` | v | 2702 o | l'heure (ou l'essai) close sur un autre appareil : ce pilote le dit et revient à l'accueil ; rien n'est réécrit (l'autre a tout écrit) | dr_crPrendre, dr_reprendre, dr_sesRecu |
| `dr_sesConnu` | cle | 263 o | CE QU'ICI CONNAÎT : les états qu'ici a envoyés ou posés, et tous ceux sur lesquels ils s'appuient. La base d'une fusion doit être connue des DEUX côtés : | dr_sesAppliquer, dr_sesEnvoyerMaintenant, dr_sesPoserAutour, dr_sesPremierVerifier |
| `dr_sesCopie` | — | 74 o | (sans commentaire ni indice) | dr_sesAppliquer, dr_sesEnvoyerMaintenant, dr_sesPoserAutour, dr_sesVeiller |
| `dr_sesDemander` | msg, rejoindre, lancer, bulles | 591 o | C16 (lot 1, 360 ; Paul, 03/11 14:43) : les trois boutons dans la forme que lit `atModaleChoix` ({ lib, fn, title }) — avant, { label, action } : | — |
| `dr_sesEcouter` | chemin, cb, repli, prio | 648 o | (sans commentaire ni indice) | chsAbonner, dr_apVeiller, dr_feuillesSuivre, dr_sesVeilleDemarrer (+5) |
| `dr_sesEcouterIci` | chemin, cb, repli, prio | 1625 o | (sans commentaire) affiche/emploie : « , ev => recu(ev, false)); es.addEventListener( » | dr_partChefMaj, dr_partSecours, dr_sesEcouter |
| `dr_sesEcrire` | ici, sous, v | 1090 o | écrire l'état vivant : l'heure par le transport du site (ses reprises, son témoin) ; l'essai à son adresse d'essai (jamais le magasin) | dr_sesEnvoyerMaintenant |
| `dr_sesEmettreScene` | — | 253 o | (sans commentaire ni indice) | dr_sesAppliquer, dr_sesEnvoyerMaintenant, dr_sesPoserAutour |
| `dr_sesEnvoyer` | — | 119 o | envoyer : après chaque geste (le rendu, la sauvegarde, le minuteur), seulement si quelque chose a changé | dr_frappeReponse, dr_sceneAuto, dr_sesAppliquer, dr_sesPoserAutour (+1) |
| `dr_sesEnvoyerMaintenant` | close, cede | 3987 o | C17 BS : borné (page saturée : l'état ne partait jamais) | dr_sesEnvoyer, dr_sesPremierVerifier, dr_sesPrendreRejoint, dr_sesRecu (+2) |
| `dr_sesFrais` | x | 67 o | (sans commentaire ni indice) | dr_copiesSuivre, dr_sesBandeau, dr_sesTenant, dr_tcRejoindre (+1) |
| `dr_sesFus` | b, m, t | 1952 o | la fusion à trois voies : ce que seul l'un a changé est gardé ; les deux ont changé : le plus récent (le sien, puisqu'il arrive après) | dr_sesFus3 |
| `dr_sesFus3` | b, m, t | 69 o | (sans commentaire ni indice) | dr_sesAppliquer, dr_sesPoserAutour |
| `dr_sesGarder` | d, lancer | 1367 o | (sans commentaire) affiche/emploie : «  + p.seance, p: Object.assign({}, p, { quoi:  » | — |
| `dr_sesIci` | — | 1095 o | quelle session cette page pilote-t-elle ? | dr_crPrendre, dr_sesEmettreScene, dr_sesEnvoyerMaintenant, dr_sesVeiller |
| `dr_sesJeTiens` | — | 53 o | (sans commentaire ni indice) | dr_apVerser, dr_sceneAuto, dr_sesAppliquer, dr_sesEnvoyerMaintenant (+4) |
| `dr_sesJournal` | m, t | 268 o | (sans commentaire ni indice) | dr_reprendre, dr_sesAppliquer, dr_sesPoserAutour |
| `dr_sesLanceRefus` | — | 152 o | (sans commentaire ni indice) | dr_sesGarder |
| `dr_sesLireHub` | chemin, cb | 182 o | lire et écouter le hub lui-même (jamais le magasin du mode test) : le flux REST (`EventSource`) par le gardien, la lecture espacée en repli | dr_feuilleCharger, dr_fluxLireEspace, dr_sesArreterTenant, dr_sesEcouter (+6) |
| `dr_sesMainAfficher` | — | 977 o | à l'ordinateur : « La télécommande a la main » (ou un autre ordinateur), posé une fois, seul son texte change | dr_sesAppliquer, dr_sesEnvoyerMaintenant, dr_sesPremierVerifier, dr_sesRecu (+1) |
| `dr_sesMemeSession` | h, d | 320 o | (sans commentaire ni indice) | dr_sesGarder |
| `dr_sesMemo` | cle, p, base | 288 o | L'HISTOIRE DES ÉTATS : chaque état envoyé ou posé ici, gardé par sa clé (appareil·heure logique) ; chaque état envoyé dit sur lequel il s'appuie (`base`). | dr_sesAppliquer, dr_sesEnvoyerMaintenant, dr_sesPoserAutour, dr_sesRecu |
| `dr_sesOccupe` | — | 494 o | recevoir | dr_apVerser, dr_sesEnvoyerMaintenant, dr_sesRecu |
| `dr_sesPhoto` | — | 741 o | calculés par chaque appareil (la mise en page de son écran, les candidats de sa palette) : une différence là n'est pas une chose à renvoyer | dr_sesAppliquer, dr_sesEnvoyerMaintenant, dr_sesPoserAutour, dr_sesVeiller |
| `dr_sesPoserAutour` | v | 2620 o | (sans commentaire) affiche/emploie : « ;   /* la base commune : l » | dr_sesRecu |
| `dr_sesPoserHub` | chemin, v | 235 o | MANDAT Q (㊶ ; C16 640, 759 ; Paul, 03/11 12:26 : « C'est une session à la fois, que ce soit répétition, séance en mode test ou séance en vraie classe. » ; 05/11 07:35 : | dr_sesArreterTenant |
| `dr_sesPremierVerifier` | v | 2528 o | le premier état vivant reçu en rejoignant une heure (ou un essai) : avant de le poser, l'état de l'heure au hub. | dr_sesRecu |
| `dr_sesPrendreRejoint` | — | 195 o | C16 (le complément du lot 1 ; Paul, 03/11 17:04 : « n'importe quelle touche » reprend la main ; 17:20 : « oui le téléphone doit se désactiver dans tous les cas »). | dr_sesRecu |
| `dr_sesPrio` | chemin | 138 o | (sans commentaire ni indice) | dr_sesEcouter, dr_sesEcouterIci |
| `dr_sesQuand` | ts | 396 o | (sans commentaire) affiche/emploie : « , { weekday:  · , month:  » | dr_sesRefuser |
| `dr_sesRange` | v | 1518 o | les trois états rangés COMME LE HUB LES RANGE avant d'être comparés (le hub ne garde ni valeur nulle, ni liste ou objet vides) : l'état reçu est passé par lui, l'état d'ici non — sans cela, `reps: | dr_sesAppliquer, dr_sesFus3, dr_sesPoserAutour |
| `dr_sesRecu` | v | 3939 o | un champ où l'on a commencé à écrire (la palette, que le pilote garde sous le curseur, vide : non) | dr_crPrendre, dr_sesPremierVerifier, dr_sesVeiller |
| `dr_sesRefuser` | h, d, lancer | 3703 o | (sans commentaire) affiche/emploie : « )]).then(([sc, v]) => {     const S2 = v && typeof v ===  · heure et l » | dr_sesGarder |
| `dr_sesReprendreEssai` | p, fini | 1694 o | (sans commentaire) affiche/emploie : « ); } catch (e) {} try { atInfo( · ); } catch (e) {} }   dr_sesLireHub(DR_TT.chemin +  » — hub /site/cours_actif | dr_sesReprendreTenant, dr_tcRejoindre, m8EssaiGarde, sesReprendre |
| `dr_sesReprendreRepetition` | p | 1022 o | LA RÉPÉTITION (§3.5) : déclarée et repilotable comme l'heure L'annonce existait (`/site/repetition/pointeur` ; en mode test `/site/tableau_test/pointeur`, `quoi: 'repetition'`) ; | dr_sesReprendreTenant, dr_tcRejoindre, sesReprendre |
| `dr_sesReprendreTenant` | h | 615 o | (sans commentaire) affiche/emploie : « ) dr_reprendreCours(h.p); else if (h.sorte ===  » | dr_sesRefuser |
| `dr_sesScene` | — | 799 o | la scène de l'heure, écrite tout de suite (ce que fait `dr_sceneAuto` après son minuteur, dr-tableau.js) : | dr_sesEmettreScene |
| `dr_sesSig` | p | 83 o | (sans commentaire ni indice) | dr_sesAppliquer, dr_sesEnvoyerMaintenant, dr_sesVeiller |
| `dr_sesSuivreFin` | — | 539 o | suivre : dès que cette page pilote une session, elle écoute son état vivant ; elle se tait quand la session s'arrête ici | dr_sesClosAilleurs, dr_sesVeiller |
| `dr_sesTaire` | h | 174 o | (sans commentaire ni indice) | chsAbonner, dr_apVeiller, dr_feuillesSuivre, dr_partChefMaj (+6) |
| `dr_sesTenant` | cb | 1582 o | (sans commentaire) affiche/emploie : «  + r.seance) H.push({ sorte:  ·  + t.seance) H.push(t.quoi ===  » — hub /site/cours_actif | dr_sesGarder |
| `dr_sesTest` | — | 94 o | (sans commentaire ni indice) | dr_crAJour, dr_crCompleterClos, dr_crJournalReuni, dr_hhVoir (+7) |
| `dr_sesTexte` | c | 341 o | le texte du bandeau, selon ce qui joue | sesReprisePeindre |
| `dr_sesVeilleDemarrer` | — | 455 o | LE BANDEAU, PARTOUT : abonné aux annonces du hub (l'heure, l'essai), sur tout appareil où le professeur est connecté | sesReprisePoser |
| `dr_sesVeiller` | — | 833 o | (sans commentaire ni indice) | — |
| `dr_sesVerifPeindre` | V, offre | 1703 o | « L'heure se lance… » ne reste pas à l'écran quand rien ne part | dr_sesGarder |
| `dr_sessionEtat` | ok | 923 o | le témoin « ● session » (relance F8 : `sesBandeau`/`sesBandeauEtat` tombent ; E1 pose `#dr-session` dans `.haut`, je le remplis) | dr_hlRendre, dr_hlReussi, dr_sceneAuto, dr_sesEcrire (+2) |
| `dr_setDev` | v | 47 o | (sans commentaire ni indice) | dr_mkPanneau |
| `dr_setSupport` | v | 66 o | (sans commentaire ni indice) | dr_mkPanneau |
| `dr_son` | quoi | 605 o | (sans commentaire ni indice) | dr_minuteurTic |
| `dr_sonPreparer` | — | 194 o | le son, du pilote (Paul, 10:36 : « si, de mon pilote ») — Web Audio, préparé au geste de « Départ » (le navigateur l'exige) | dr_minuteurDepart, dr_minuteurPause |
| `dr_sonneCahier` | — | 702 o | « Ouvrir le cahier de textes » : tout ce qui est ouvert se ferme, la vue Pilotage revient, la classe passe sur ① — sans garde | — |
| `dr_sonneEnrTexte` | x | 558 o | (sans commentaire) affiche/emploie : « ) return  · ) return  » | dr_sonneMaj |
| `dr_sonneEnvoyer` | force | 174 o | tout part tout de suite : la copie (même inchangée si `force`), le journal, l'état, la trace (`dr_copieAuto(true)` : les minuteurs du fil, sans attendre) | dr_sonneEtat, dr_sonneOuvrir, dr_sonneRenvoyer |
| `dr_sonneEtat` | — | 1012 o | l'état de l'enregistrement, mesuré (jamais supposé) | dr_sonneMaj |
| `dr_sonneFermer` | pourquoi | 150 o | C17 BX : l'écart au hub mesuré dès la sonnerie, pour le décompte | dr_sonneCahier, dr_sonneMaj, dr_sonneOuvrir |
| `dr_sonneFin` | — | 158 o | (sans commentaire ni indice) | dr_sonneVeille |
| `dr_sonneHm` | t | 191 o | (sans commentaire) affiche/emploie : « ); } catch (e) { return  » | dr_sonneEnrTexte |
| `dr_sonneIci` | — | 948 o | (sans commentaire) affiche/emploie : « Cahier de textes · ));   const ici = (r ?  » | dr_sonneMaj |
| `dr_sonneMaj` | — | 988 o | (sans commentaire) affiche/emploie : «  && !DR_SON.okVu) DR_SON.okVu = dr_nowCase(); if (x.k !==  · ).map(c => Object.assign({ c }, DR_ENR.ch[c]));   /* l » | dr_sonneOuvrir, dr_sonneVeille |
| `dr_sonneOuvrir` | fin | 1660 o | (sans commentaire) affiche/emploie : « ; g.setAttribute( · ); g.setAttribute( » — touche #dr-sonne | dr_sonneVeille |
| `dr_sonneRenvoyer` | ko | 644 o | ce qui n'a pas pu partir repart (toutes les 3 s, fenêtre ouverte) : la copie, le journal, l'état, la trace avec leurs valeurs d'aujourd'hui ; | dr_sonneMaj |
| `dr_sonneSig` | — | 237 o | tout ce qui doit partir, signé : ce que la copie, le journal, l'état et la trace portent (la signature du fil, `dr_clSig`), plus le travail écrit, les dévoilements, les décisions | dr_sonneEnvoyer, dr_sonneEtat |
| `dr_sonneSurCahier` | — | 97 o | (sans commentaire ni indice) | dr_sonneVeille |
| `dr_sonneVeille` | — | 780 o | (sans commentaire) affiche/emploie : « ; try { H = dr_cheminH() ··  · ; } catch (e) {} const k = H +  » | — |
| `dr_sourceSeance` | — | 3017 o | E1 (§12.38-1, registres 13 · 79, 13 · 81 ; Paul 27/10 23:03 « jouer en avance prend toujours les Dylan ») : | dr_atRetours, dr_cahierHorsClasse, dr_classe, dr_classeProposee (+5) |
| `dr_sourceTexte` | src | 218 o | (sans commentaire) affiche/emploie : « ; return src.aEdt ? ( ·  + src.heure + (src.sur && +src.heure > +src.sur ?  » | dr_hclasseMaj |
| `dr_suiteContinue` | h | 983 o | ㊲ (C16, mandat de la fin d'heure §3.5) : L'HEURE DE LA SUITE — la séance a joué ses heures prévues (`DR_CL.sur`, celles de la case) et sa dernière heure a reporté des diapos : | dr_heureContinue |
| `dr_suiteDe` | l | 260 o | nuit B (§1.2) : une réponse du journal (data-j) ou retrouvée dans une diapo (data-cle) | troisTemps |
| `dr_suiteDevoiles` | h, t | 1072 o | (sans commentaire) affiche/emploie : « la réponse attendue vue en classe était : «  · on a dévoilé «  » | suiteDepuis |
| `dr_suivreBarre` | v | 175 o | la barre du site suit la vue de la maquette (voir() est appelée aussi par la répétition, la clôture…) | voir |
| `dr_suivreHauteurs` | — | 607 o | E1 (relecture continue d'E4) : | dr_tout |
| `dr_suivreP` | di, f | 453 o | E1 (R13) la mise en forme (e.forme) vise un élément par « bloc.élément » : elle suit le geste comme les notes | p8NotesBloc, p8NotesElement |
| `dr_suivreSeance` | — | 271 o | la séance de la colonne devient celle du déroulé (ATVUES.snum ↔ S.si) | atVuesPoser, dr_creneauApres, dr_demarrer, dr_relireTrace |
| `dr_supMk` | k, bi | 73 o | (sans commentaire ni indice) | dr_mkPanneau |
| `dr_syncBase` | o, H | 573 o | (sans commentaire ni indice) | dr_lireSousObjets, dr_syncComparer, dr_syncEcrire, dr_syncHubLu |
| `dr_syncBaseVue` | B, H | 218 o | (sans commentaire ni indice) | dr_syncComparer, dr_syncEcrire |
| `dr_syncCleHub` | rv, eid | 64 o | la place d'une diapo au hub (le hub n'est pas rangé comme ici : la lecture range) | — |
| `dr_syncCles` | d | 212 o | (sans commentaire ni indice) | dr_syncCleHub, dr_syncComparer, dr_syncEcrire, dr_syncHubLu |
| `dr_syncComparer` | k, rv, appliquer | 1899 o | la lecture : ce que le hub a de neuf pour la séance k (comparé au hub lu), et ce qu'on a changé ici (comparé à la base) | dr_syncEcrire, dr_syncLire |
| `dr_syncConflit` | k, eid, distante | 59 o | (sans commentaire ni indice) | dr_syncComparer |
| `dr_syncDire` | — | 1880 o | (sans commentaire) affiche/emploie : « ; z.style.cssText =  · margin:4px 0 » — touche #dr-conflit | dr_syncConflit |
| `dr_syncDireStructure` | — | 243 o | (sans commentaire ni indice) | dr_syncEcrire |
| `dr_syncEcrire` | k, o, depart | 4474 o | l'écriture : relire, reprendre ce qui a changé ailleurs, puis n'écrire que nos changements | dr_sauveMaintenant |
| `dr_syncGeste` | — | 522 o | (sans commentaire) affiche/emploie : « #dr-zone, #volet · )) return true; return !!(typeof DR_VOLET !==  » — ECRIT au hub | dr_classeSuitAtelier, dr_syncLire |
| `dr_syncH` | o | 126 o | l'heure par défaut (dr_heureParDefaut) n'est pas une donnée : elle ne s'écrit pas | dr_syncComparer, dr_syncEcrire |
| `dr_syncHubLu` | k, d | 166 o | deux références par séance : DR_MEM.hubLu[k] (le hub tel qu'on l'a lu ou écrit — ce qui change ailleurs s'y compare) et DR_MEM.base[k] (la séance ici après lecture — ce qui change ici s'y compare). | dr_trameDe |
| `dr_syncLire` | — | 1154 o | (sans commentaire ni indice) | — |
| `dr_syncListe` | v | 160 o | (sans commentaire ni indice) | dr_syncBase, dr_syncComparer, dr_syncEcrire, dr_syncH |
| `dr_syncPoser` | k, eid, distante | 568 o | pose une diapo venue du hub à la place de la nôtre (même eid) | dr_syncComparer, dr_syncDire, dr_syncEcrire |
| `dr_tabAdresse` | — | 1184 o | (sans commentaire) affiche/emploie : « ); d.className =  · ;   d.innerHTML =  » — touche #dr-tab-adr-boite | — |
| `dr_tabAncrer` | mur, et | 480 o | (sans commentaire) affiche/emploie : « :scope > table.p8-grille · :scope > table.p8-grille » | rendre |
| `dr_tabAnnee` | d | 96 o | (sans commentaire ni indice) | dr_tabAttendre |
| `dr_tabAttendre` | — | 916 o | (sans commentaire) affiche/emploie : «  && (p.classeNom ·· p.classe);     dr_tabDireClasse(c ?  ·  + String(p.creneau ··  » — hub /site/edt/calendrier/ | dr_tabDemarrer, dr_tabRetourAttente |
| `dr_tabAttenteSuit` | d | 1615 o | C16 mandat T : les anneaux suivent le centre de l'heure (comme la maquette : | dr_tabPoser, dr_tabReducAppliquer |
| `dr_tabAvecEtiquette` | et | 158 o | §12.74 (2) : l'étiquette entière part avec l'état (le tableau n'a pas les activités du chapitre) | dr_tabVignetteNourrir, dr_versMur |
| `dr_tabCaseDuMoment` | grille, cal, classes, d, niveau | 1255 o | (sans commentaire ni indice) | dr_tabAttendre |
| `dr_tabCheminC` | c | 313 o | le distant : le cours trouvé, on lit la copie jouée, puis la scène toutes les 900 ms et le pointeur toutes les 3 s | dr_tabFluxOuvrir, dr_tabFluxTombe, dr_tabMonter, dr_tabSceneRecue (+1) |
| `dr_tabCibles` | — | 267 o | C16 677 (Paul, 04/11 18:57) : | dr_tabPoste, dr_versMur |
| `dr_tabCle` | classes, nom | 818 o | §12.31 (13 · 51) : une classe se trouve par son nom comme par sa clé. Une seule règle, celle d'`edtCleClasse` (E1) : le nom s'il est une clé ; sinon la clé dont `nom` est égal ; | dr_tabCaseDuMoment |
| `dr_tabCleMaj` | — | 1043 o | CK (13 · 100, captures CJ 5a-apres) : au tableau, devant la classe, deux mots seulement — « USB ✅ » (la clé est lue) ou « USB ⌛ » (pas encore) ; | dr_tabPoser |
| `dr_tabDefauts` | i, bi | 4853 o | (sans commentaire) affiche/emploie : « ; z.setAttribute( · ); dr_zone().appendChild(z); } z.className =  » | alertesForme |
| `dr_tabDemarrer` | — | 693 o | l'entrée de la page tableau — appelée par `sesBootTableau` | sesBootTableau |
| `dr_tabDireClasse` | t | 126 o | la ligne du bas de l'attente : la classe attendue, ou celle du cours trouvé ; vide, elle disparaît (appelée par `sesTabChercherCours`, `sesTabVeillePointeur`) | dr_tabAttendre, dr_tabRetourAttente, sesTabChercherCours, sesTabVeillePointeur |
| `dr_tabEnPages` | mur, et, t | 385 o | (sans commentaire) affiche/emploie : «  && l.closest( » | dr_tabAncrer |
| `dr_tabFeuillesDe` | et | 189 o | (sans commentaire ni indice) | dr_tabVignetteNourrir, dr_versMur |
| `dr_tabFiger` | t | 709 o | C16 (les dernières dettes, ⑮ ; MANDAT-DERNIERES-DETTES §3.1) — D'UNE PAGE À L'AUTRE D'UN MÊME TABLEAU, L'EN-TÊTE EST AU MÊME ENDROIT, À LA MÊME HAUTEUR, AVEC LES MÊMES COLONNES ; | dr_tabAncrer, dr_tabPages |
| `dr_tabFluxFermer` | — | 344 o | (sans commentaire ni indice) | dr_tabFluxOuvrir, dr_tabFluxTombe, dr_tabRetourAttente |
| `dr_tabFluxOuvrir` | chemin | 1912 o | (sans commentaire) affiche/emploie : « ouvre dès qu · ); } catch (e) { if (typeof dr_fluxRendre ===  » | dr_tabFluxTombe, dr_tabMonter |
| `dr_tabFluxPoser` | v, chemin, data, patch | 754 o | (sans commentaire ni indice) | dr_sesEcouterIci, dr_tabFluxOuvrir |
| `dr_tabFluxTombe` | chemin | 306 o | BB : la place rendue au gardien des flux | dr_tabFluxOuvrir |
| `dr_tabIso` | d | 122 o | (sans commentaire) affiche/emploie : «  + String(d.getMonth() + 1).padStart(2,  ·  + String(d.getDate()).padStart(2,  » | dr_tabCaseDuMoment |
| `dr_tabLignes` | tr | 1455 o | C16 (les correctifs, ⑭ ; tranché par la conscience, proposé à Paul) — UNE RANGÉE PLUS HAUTE QU'UNE PAGE NE CACHE RIEN À LA CLASSE. Mesuré avant (la NOTE des dernières dettes, §3.5 : | dr_tabTranchePoser, dr_tabTranches |
| `dr_tabLire` | chemin, cb | 145 o | la lecture : `dr_lire` du socle (secuLire, mode test) — `sesGet` tombe (relance C5) | dr_tabAttendre, dr_tabLirePointeur, dr_tabLireSeance, dr_tabMonter (+4) |
| `dr_tabLirePointeur` | cb | 550 o | §12.66 (1) : puis le mode test (`/site/tableau_test/pointeur`) — il se suit comme une répétition (rien n'y est d'une classe ; retiré → l'horloge) | dr_tabPointeur |
| `dr_tabLireSeance` | c | 529 o | la séance du chapitre (relance M2), lue par `dr_lire(B)` : ses `items` (les documents par référence d'E4) ; | dr_tabMonter |
| `dr_tabMaintenant` | m | 263 o | ㊵ : l'heure à laquelle compter la fin reçue — avec h (la fin à l'heure du hub) : la fenêtre locale prend l'écart du pilote (même montre), le tableau distant le sien, mesuré au hub (pas encore mesuré : | dr_tabMinutReste |
| `dr_tabMinutPastille` | el, m, reste, txt | 1236 o | §12.70 bis : la pastille, à la place et à la taille que Paul lui donne sur sa diapo (parts de la diapo, mesurées sur #mur2) | dr_tabMinutTic |
| `dr_tabMinutRecevoir` | m, tsPilote, local | 688 o | §12.70 (1)-(4)(7) — LE MINUTEUR AU TABLEAU Reçu avec la scène (ou par message, pour la fenêtre locale) : { d durée, e état, f fin à l'horloge du pilote, r reste }. | dr_tabRecevoir, dr_tabRetourAttente, dr_tabSceneRecue |
| `dr_tabMinutReste` | — | 164 o | (sans commentaire ni indice) | dr_tabMinutTic |
| `dr_tabMinutTic` | — | 1080 o | (sans commentaire) affiche/emploie : « ) el.style.display =  · ; return; }   const reste = m.e ===  » — touche #dr-tab-minut | dr_tabMinutRecevoir, dr_tabReducAppliquer |
| `dr_tabMonter` | — | 1185 o | (sans commentaire) affiche/emploie : « à 3 s après qu » | sesTabChercherCours, sesTabVeillePointeur |
| `dr_tabMontrer` | o | 407 o | l'identité fait foi : si le rang reçu ne désigne pas la même diapo dans MA copie, on la retrouve par son eid | dr_tabSceneRecue |
| `dr_tabMur` | — | 43 o | CÔTÉ TABLEAU (`?vue=tableau`, `&local=1`) | dr_rendreMur |
| `dr_tabNormaliser` | o | 346 o | §12.71 : ce que le hub a retiré d'une scène (une liste vide) et que le rendu attend | dr_tabSceneRecue |
| `dr_tabPages` | mur, et, corps, els, pages, trop | 2310 o | (sans commentaire) affiche/emploie : «  && l.closest( » | paginer |
| `dr_tabPeutEcrire` | — | 587 o | la scène au hub : `C/scene` = `et` + {eid, origine, ts, trameMaj} (mandat point 3) | dr_sceneAuto, dr_sesScene, dr_tabVeiller |
| `dr_tabPleinEcran` | ev | 600 o | §12.72 (Paul, 29/10 10:41 : « tu fais en sorte que le tableau distant s'affiche en plein écran (autorisation google évidemment) ») : Chrome n'ouvre le plein écran que sur un geste de l'utilisateur. | — |
| `dr_tabPleinEcranFini` | — | 117 o | (sans commentaire ni indice) | dr_tabPleinEcran |
| `dr_tabPointeur` | — | 179 o | (sans commentaire ni indice) | dr_tabMonter |
| `dr_tabPoser` | — | 6273 o | la page tableau : on cache le site, on pose l'attente, le mur et le témoin « interrompu » | dr_tabDemarrer |
| `dr_tabPoserBoutons` | — | 510 o | (sans commentaire) affiche/emploie : « ; q.type =  · ; q.textContent =  » — touche #bvideoproj, #dr-tab-adr | dr_tabVeiller |
| `dr_tabPoserEcran` | et, ecran | 354 o | l'écran reçu (avec l'état, ou relu dans `C/ecrans`) devient celui que le rendu du socle lit (dans la maquette : `DATA.seances[si].ecrans[di]`, que la fenêtre écrivait elle-même, l. 1810) | dr_rendreMur |
| `dr_tabPoste` | msg | 83 o | (sans commentaire ni indice) | dr_minutGlisser, dr_minuteurEnvoyer, dr_versMur |
| `dr_tabRecevoir` | ev | 844 o | la fenêtre locale : elle reçoit l'état du pilote par `postMessage` et ne lit jamais le hub | — |
| `dr_tabReducAppliquer` | — | 328 o | (sans commentaire) touche #ses-tab | dr_tabPoser, dr_tabReducRecevoir |
| `dr_tabReducGarder` | cle, v | 70 o | (sans commentaire ni indice) | dr_tabReducPas, dr_tabReducRecevoir |
| `dr_tabReducItems` | — | 897 o | C16 mandat AO (dette 18) : « Le tableau déborde : réduire » — deux lignes du menu « ⋯ », un réglage occasionnel ; le pourcentage dit où il en est | — |
| `dr_tabReducLire` | cle | 210 o | (sans commentaire ni indice) | dr_tabPoser, dr_tabReducPilote |
| `dr_tabReducPas` | sens | 536 o | (sans commentaire) affiche/emploie : « heure lancée ; le mode test et la répétition repartent d » | — |
| `dr_tabReducPilote` | — | 67 o | au pilote : le réglage envoyé (celui de cet appareil de pilotage), et le pas − / + | dr_scene, dr_tabReducItems, dr_tabReducPas |
| `dr_tabReducRecevoir` | v | 308 o | (sans commentaire ni indice) | dr_tabSceneRecue |
| `dr_tabRetourAttente` | — | 613 o | E1 (§12.41) : le pointeur d'une répétition retiré (« ■ Arrêter ») → l'horloge d'attente ; une heure lancée retirée garde son image (relance C3, inchangé) | dr_tabSceneOubliee, dr_tabSceneRecue, sesTabVeillePointeur |
| `dr_tabSansEcranDuProf` | — | 296 o | (sans commentaire ni indice) | — |
| `dr_tabSansEntree` | et | 94 o | (sans commentaire ni indice) | dr_tabVignetteNourrir |
| `dr_tabSceneOubliee` | o, c | 215 o | §12.68 : une scène de CE cours déjà montrée, puis retirée (ou remise à celle d'avant le cours) : l'heure a été annulée — le tableau revient à l'horloge | dr_tabSceneRecue |
| `dr_tabSceneRecue` | o, c | 2718 o | une scène arrivée (par le flux ou par la lecture) | dr_tabFluxOuvrir, dr_tabSonder |
| `dr_tabSonder` | — | 136 o | (sans commentaire ni indice) | dr_tabMonter, sesTabPoll |
| `dr_tabTemoin` | — | 88 o | (sans commentaire) affiche/emploie : « <span class= · ></span> tableau ouvert » | — |
| `dr_tabTemoinMaj` | — | 485 o | (sans commentaire) affiche/emploie : « ; t.title = DR_TAB_TEMOIN_BULLE; t.innerHTML =  · pt-cnx vert » — touche #dr-tab-temoin, #vue-temoin | dr_tabVeiller |
| `dr_tabTemoinVrai` | — | 95 o | (sans commentaire ni indice) | dr_tabTemoin, dr_tabTemoinMaj |
| `dr_tabTrame` | — | 96 o | (sans commentaire ni indice) | dr_seances, dr_trame |
| `dr_tabTrancheOter` | tr | 235 o | (sans commentaire) affiche/emploie : « :scope > .p8-tr-out · :scope > .p8-tr-in » | appliquerPages, dr_tabTranchePoser, dr_tabTranches |
| `dr_tabTranchePoser` | tr, de, a | 703 o | (sans commentaire) affiche/emploie : « ); o.className =  · ; const i = document.createElement( » | appliquerPages |
| `dr_tabTranches` | t, tr, place | 638 o | (sans commentaire) affiche/emploie : « ); if (cache) tr.classList.remove( » | dr_tabPages |
| `dr_tabTrop` | corps | 242 o | C16 (mandat AQ, Paul 08/11 20:29) : une fiche ne se met pas en pages — c'est une longue feuille qui défile (dr_ficheDefile) ; ses puces ne sont plus des lignes de page (avant : | paginer |
| `dr_tabVeiller` | — | 1217 o | (sans commentaire) affiche/emploie : « appelle pas `pousser` — « qui a participé », s · ; try { const t = (typeof dr_trame ===  » | — |
| `dr_tabVignette` | boite, inner, on | 1085 o | posée par `vueDroite` (dr-socle.js) : la vignette, créée une fois, gardée vivante ; on = la montrer à la place du dessin de la diapo suivante | vueDroite |
| `dr_tabVignetteNourrir` | — | 638 o | la vignette dit `pret` : on lui envoie ce que voit la classe (ou rien), et le chrono | — |
| `dr_tableauLie` | lire, ecrire, longueur, couper | 1120 o | dr_blocLu : le bloc du site lu TEL QUEL par le rendu de la maquette (qui lisait {t, bid, txt, el}). Un seul sens, à la lecture : des accesseurs non énumérables posés sur l'objet du site lui-même ; | dr_blocLu |
| `dr_tailleRef` | — | 95 o | (sans commentaire ni indice) | dr_pagesImport, dr_paginerReference, p85hPages |
| `dr_taxo` | — | 781 o | la taxonomie du site (CH.taxo, chargée par chChargerTaxo), lue sous la forme de la maquette {id, prof, eleve, familles[{…, notions[]}]} | choixNotion, dr_demarrer, dr_donneesVues, dr_invNotionLib (+5) |
| `dr_tcAccueil` | h | 164 o | (sans commentaire) affiche/emploie : « ; DR_TC.bas.style.display =  · ; DR_TC.tab.style.display =  » | dr_tcDemarrer, dr_tcMaj, dr_tcReseau |
| `dr_tcAppelHtml` | L | 926 o | C16 (㊱, Paul 258) : la liste de l'appel à la télécommande — les noms en entier (c'est Paul qui lit, jamais la classe), l'allure de « QUI A PARLÉ » | dr_tcMaj |
| `dr_tcBouton` | — | 553 o | côté ordinateur : le bouton, dans la barre des actions rapides, tant que cette page pilote une session | — |
| `dr_tcChemin` | nonce, test | 70 o | (sans commentaire ni indice) | dr_tcDemarrer, dr_tcQrOuvrir |
| `dr_tcClos` | v | 55 o | (sans commentaire) affiche/emploie : « ; DR_TC.murCle =  » | dr_sesClosAilleurs |
| `dr_tcDemarrer` | — | 2022 o | le démarrage : le nonce vérifié au hub, le scan écrit, la séance reprise — sans rien choisir | — |
| `dr_tcEcrire` | ch, v, test | 449 o | (sans commentaire) affiche/emploie : « ) === 0 && typeof dr_ttEcrire ===  · adresse d » — ECRIT au hub | dr_tcDemarrer, dr_tcQrFermer, dr_tcQrOuvrir |
| `dr_tcGeste` | a, ini | 2353 o | chaque bouton : le geste du pilote | dr_tcPoser |
| `dr_tcLire` | ch, cb, n | 271 o | (sans commentaire ni indice) | dr_tcRejoindre |
| `dr_tcMaj` | — | 10107 o | le dessin : seulement ce qui a changé (§12.56 (1)) ; pendant un appui, rien ne bouge | dr_tcClos, dr_tcRejoindre |
| `dr_tcMinut` | a | 997 o | (sans commentaire) affiche/emploie : « ) { const t = document.getElementById( · ); if (t) t.checked = true; if (m && m.etat ===  » — touche #dr-minut-in, #dr-minut-tab | dr_tcGeste |
| `dr_tcPoser` | — | 1241 o | (sans commentaire) affiche/emploie : « ); DR_TC.mur.className =  · ; DR_TC.tab.appendChild(DR_TC.mur);   DR_TC.bas = mk( » — touche #tc-haut | dr_tcDemarrer |
| `dr_tcPoserSi` | z, h | 52 o | (sans commentaire ni indice) | dr_tcAccueil, dr_tcMaj |
| `dr_tcPrendreMain` | — | 238 o | « Reprendre avec la télécommande » (et le QR scanné) : la télécommande prend la main ; l'ordinateur ferme son champ tel qu'il est et lui envoie son dernier état | dr_sesRecu, dr_tcGeste |
| `dr_tcQrFermer` | scanne | 754 o | (sans commentaire) affiche/emploie : « autre ne s » — touche #dr-tc-qr | dr_tcQrOuvrir |
| `dr_tcQrOuvrir` | — | 1862 o | (sans commentaire) affiche/emploie : « ;   const url = location.href.split(/[?#]/)[0] +  ·  + encodeURIComponent(niv) +  » — touche #dr-tc-qr | dr_tcBouton |
| `dr_tcRejoindre` | — | 968 o | (sans commentaire) affiche/emploie : « ; const s = DR_TC.rec.sorte; try { if (typeof dr_hhVoir ===  · elle rejoint (son « Départ » pose la fin à l » — hub /site/cours_actif | dr_tcDemarrer, dr_tcPoser |
| `dr_tcReseau` | n | 222 o | C16 (le QR) : une lecture du téléphone qui échoue (le réseau) se réessaie et le dit ; elle ne passe jamais pour « aucune séance » ni « plus valable » | dr_tcDemarrer, dr_tcLire |
| `dr_temoinEnregistre` | — | 224 o | E1 (relecteur neuf 1) : le témoin dit ce que le hub a reçu — « ✔ enregistré » quand dr_sauve a été accepté (son rappel), jamais à une minuterie | dr_copieDepuisAtelier, dr_etatAtelierMaintenant, dr_sauveMaintenant, dr_syncEcrire |
| `dr_temoinHub` | — | 489 o | E1 (réveil n°3, 3) : le déroulé écrit souvent (la classe toutes les 900 ms) — le bandeau « Enregistré à … » du site, posé à chaque écriture acceptée, couvrait les pastilles et ne disparaissait plus. | dr_ecrire, dr_enchLancer, dr_etatAtelierMaintenant, dr_filePomper (+1) |
| `dr_temoinIntegre` | em | 636 o | (sans commentaire) affiche/emploie : « ; const t = document.getElementById( · ● déroulé intègre » — touche #dr-integre | dr_copieAuto, dr_temoinPoser |
| `dr_temoinPoser` | — | 416 o | (sans commentaire) affiche/emploie : « ); if (!h ·· document.getElementById( · )) return; const t = document.createElement( » — touche #dr-integre, #hou | — |
| `dr_temoinTest` | — | 900 o | (sans commentaire) affiche/emploie : « « Enregistré à … » */ const t = document.getElementById( · ); const test = typeof m8TestOn ===  » — touche #dr-enr | dr_temoinHub |
| `dr_tempsUtile` | creneau, debut | 119 o | le temps utile : la fin, moins le début, moins les cinq minutes d'agenda (CADRAGE-TEMPS §4) | dr_lancer, dr_paquetHeure, ouvrirOuverture, recitHtml0 |
| `dr_texteEcrit` | el | 271 o | C16 (㉙) : ce que Paul a écrit dans un texte de la diapo, sans aucun élément de l'interface qui s'y trouverait (la barre du bloc ; un élément marqué non écrivable) | ecrireDansDiapo, p8EcrireCopie |
| `dr_tirer` | poignee, cote | 1217 o | (sans commentaire) affiche/emploie : « ); document.body.style.cursor =  · ; });   dr_ecouteDoc( » | — |
| `dr_titrePoser` | e | 1603 o | (sans commentaire) affiche/emploie : «  · activité  · } · ${dr_esc(e.role ===  » | dr_tout |
| `dr_tout` | — | 8730 o | (sans commentaire) affiche/emploie : « état de l · heure dans l » | ajouterBloc, alerteVideo, aller, allerAuCahier (+137) |
| `dr_toutLire` | — | 242 o | (sans commentaire ni indice) | dr_activites, dr_demarrer, dr_notes, dr_trameDe (+1) |
| `dr_toutRelireDebut` | — | 67 o | « Relire cette heure » : | dr_relireTrace |
| `dr_toutRelireFin` | — | 28 o | (sans commentaire ni indice) | dr_relireTrace |
| `dr_toutRelireQuitter` | v | 184 o | (sans commentaire ni indice) | voir |
| `dr_toutReprendre` | r | 310 o | (sans commentaire ni indice) | dr_enchAbsents, dr_enchLancer, dr_enchainer, dr_lancerNeuf (+1) |
| `dr_toutSuspendre` | r | 128 o | (sans commentaire ni indice) | dr_enchLancer, dr_enchainer |
| `dr_toutSuspendu` | — | 62 o | (sans commentaire ni indice) | dr_tout, dr_toutReprendre |
| `dr_toutVide` | — | 507 o | CM (16/11, conscience) : une séance neuve, sans aucune diapo — l'Atelier s'ouvre sans erreur de page (avant : 3 erreurs, le rendu supposait une diapo courante : | dr_tout |
| `dr_traceAuto` | vite | 715 o | CR (617) : relu d'abord | _drTraceAuto, dr_copieAuto |
| `dr_traceReprendre` | cb | 749 o | la relance dans le même créneau reprend la trace (`_drTraceReprendre`) : le début réel revient ; une trace d'une autre classe ou d'un autre créneau n'est pas reprise (elle se dit, l'heure part à neuf) | _drTraceReprendre, dr_lancerNeuf |
| `dr_trame` | — | 465 o | (sans commentaire ni indice) | _drEidDuRang, _drRangDeLEid, _drRangPere, dr_tabVeiller |
| `dr_trameDe` | sk | 728 o | la trame d'une séance : B/deroule.ecrans, identifiée (eid) et lue par le rendu (dr_preparer) — jamais copiée | atSomEcransDe, dr_dejaPosee, dr_toutLire, dr_trame (+1) |
| `dr_trameJouee` | — | 23 o | (sans commentaire ni indice) | dr_trame |
| `dr_trameSansClasse` | — | 499 o | (sans commentaire) affiche/emploie : « [CX] la trame de la page n’a pas pu être nettoyée » | dr_changerDeClasse |
| `dr_travail` | — | 41 o | (sans commentaire ni indice) | dr_cahierDeja, dr_cahierHorsClasse, dr_donneesVues, dr_travailHeure (+4) |
| `dr_travailHeure` | h | 644 o | `H.travail` (contrat §12.9) depuis les décisions de l'heure — relecteur neuf n°3 (1) : | dr_paquetHeure |
| `dr_travailPrevuTape` | texte, ou, fin | 799 o | (sans commentaire) affiche/emploie : «  + h; const t = String(texte == null ?  ·  : texte).replace(/\r/g,  » — touche #dc-tp | brancherDeclare, brancherFin |
| `dr_ttDebut` | quoi, p | 1233 o | quoi : 'heure' (l'heure lancée en mode test) ou 'repetition' ; p : { niveau, chapitre, seance, classeSlug, classeNom } | dr_repTableauDebut, dr_ttHeureDebut |
| `dr_ttEcrire` | sous, valeur, retrait | 447 o | (sans commentaire) affiche/emploie : « , { method:  · , headers: {  » — ECRIT au hub | dr_sesEcrire, dr_tcEcrire, dr_ttDebut, dr_ttEmettre (+2) |
| `dr_ttEmettre` | — | 979 o | (sans commentaire) affiche/emploie : « éteint : ce qui est à nous se retire */   if (typeof S !==  ·  ·· !S) return;   if (DR_TT.quoi ===  » | dr_minuteurEnvoyer, dr_sesEmettreScene |
| `dr_ttFin` | — | 580 o | C16 (㉘) : le mode test aussi (l'image du tableau, au vrai hub) | dr_repTableauFin, dr_ttEmettre, dr_ttHeureFin, m8EssaiGarde |
| `dr_ttHeureDebut` | c | 178 o | l'heure lancée en mode test : son pointeur part avec celui du cours (`dr_coursEcrire`), il se retire à la clôture (`dr_coursFermer`) | dr_coursEcrire |
| `dr_ttHeureFin` | — | 43 o | (sans commentaire ni indice) | dr_annulerHeure, dr_coursFermer, dr_lanceAnnuler |
| `dr_ttLireHub` | chemin, cb | 184 o | une lecture du hub lui-même (un GET), pas du magasin du mode test : savoir si le pointeur est encore le nôtre, si une heure tourne ailleurs | dr_ttFin, m8EssaiGarde |
| `dr_ttOn` | — | 114 o | (sans commentaire ni indice) | dr_sceneAuto, dr_sesScene, dr_ttDebut, dr_ttEcrire (+2) |
| `dr_ttTrame` | force | 275 o | (sans commentaire ni indice) | dr_sesAppliquer, dr_ttDebut, dr_ttEmettre |
| `dr_typo` | html | 269 o | (sans commentaire) affiche/emploie : «  + t.replace(/[ \u00a0]+([?!:;»])/g,  · ).replace(/«[ \u00a0]+/g,  » | papierHtml, relecture |
| `dr_versHub` | x | 1187 o | (sans commentaire) affiche/emploie : «  && (x.type != null ·· x.eid != null) && typeof S ===  ·  && typeof v ===  » | dr_etatHeure, dr_paquetHeure |
| `dr_versMur` | et, x | 1534 o | le crochet du socle (relance F7 / C1) : `pousser` (après le journal), `fermerFiche`, la sortie de l'atelier et la répétition appellent `dr_versMur(et)` — ou `dr_versMur(null, {sortie:true})`. | dr_annulerHeure, dr_auMur, dr_feuilleRedessiner, dr_sesClosAilleurs (+1) |
| `dr_versReponse` | bi | 684 o | (sans commentaire ni indice) | — |
| `dr_versementDansLOrdre` | — | 439 o | réveil n°13 (E4 ligne 165) : l'étape 5 liste les diapos modifiées dans l'ordre de l'heure (la liste d'E1 suit l'ordre du tableau des écrans : la diapo 5 avant la diapo 1) | — |
| `dr_videoBrancher` | mur, et | 1838 o | la vidéo dans la diapo, avec le lecteur du navigateur (4b.2) : ▶ lit de `videoDe` jusqu'au repère `videoPos` et s'arrête ; ◀ revient au précédent. | rendre |
| `dr_vifAbsent` | v | 453 o | le VIF (le pont L16417-16498) : les pastilles candidates s'allument ; un seul élève ouvre sa fiche et le curseur va dans la note ; Entrée ouvre la fiche du premier ; Échap vide ; « posé : | — |
| `dr_vifChoisir` | m | 239 o | (sans commentaire) affiche/emploie : « ); pop.querySelectorAll( · ).forEach(b => b.classList.toggle( » | — |
| `dr_vifDire` | — | 429 o | (sans commentaire) affiche/emploie : « ;   d.innerHTML = m ?  · 1, 2, 3… choisit le motif · Entrée pose <b>«  » | dr_vifChoisir, ouvrirPart |
| `dr_vifMontrer` | — | 702 o | (sans commentaire) touche #droite, #part, #vif | — |
| `dr_voletApres` | — | 36 o | (sans commentaire ni indice) | dr_tout |
| `dr_voletHeure` | hh | 234 o | E4 (§12.36 (3)(5)(6), A84) : sous la séance ouverte, son réglage, ses heures et ses diapos — plus de doublons (ni « Chapitre · … » ni « Séance n — … ») ; | voletAtelier |
| `dr_voletRelu` | — | 503 o | (sans commentaire) touche #volet | relecture |
| `dr_voletReluTaille` | — | 434 o | CV (SF2-03, même dette) : la barre verticale tirée, les miniatures de la Relecture suivent la largeur de la colonne en gardant leurs proportions de diapo (1096 × 616). La cause : | — |
| `dr_vueSeance` | k | 499 o | (sans commentaire) affiche/emploie : « , { get: () => sce.title ·· sce.titre ··  · , enumerable: true }); Object.defineProperty(v,  » | dr_seances |
| `dr_zone` | — | 61 o | la zone : #dr-zone, créée une fois (dr-gabarit.js), garée dans <body> tant que le déroulé n'est pas montré. Le site peut effacer sa zone (`at-zone`) quand il veut : | dr_actif, dr_dimensionnerZone, dr_monter, dr_pagesImport (+7) |


## EMPLOI DU TEMPS — grille, calendrier, créneaux, cases, lancement (8.73.0 → 8.75.0)

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `edtAReprendre` | H,ecrans,trame | 645 o | (sans commentaire ni indice) | dr_atRetours, edtAReprendreSeance, edtProjeter, edtSeanceEtat |
| `edtAReprendreSeance` | seance,nomClasse | 394 o | la même liste pour une séance et une classe : après sa dernière heure close | edtProjeter |
| `edtAbsence` | cle,nomEleve | 32 o | la case d'une heure jouée (en cours ou close) : le même geste | — |
| `edtAbsencesHtml` | cle,c | 593 o | (sans commentaire) affiche/emploie : « <div class= · >Aucun élève dans cette classe.</div> » | edtPeindreModale |
| `edtAjouterHeure` | cle,cible | 283 o | (sans commentaire) affiche/emploie : « heure ajoutée sur un créneau libre \u2014  » | edtChoisirOu |
| `edtAlerteInjection` | — | 368 o | (sans commentaire ni indice) | edtPeindrePanneau |
| `edtAller` | n | 169 o | BW (C17) : l'emploi du temps fermé, plus aucun abonnement | edtTeteHtml |
| `edtAmorce` | famille,el,classe | 293 o | L'AMORCE — préfixe + condensé du contenu au moment de la pose, suffixé par la classe quand l'élément en dépend. | edtPoserIds |
| `edtAnneeColonnes` | — | 251 o | (sans commentaire ni indice) | edtPeindreAnnee |
| `edtAnneeDetail` | b | 275 o | (sans commentaire) affiche/emploie : «      +escapeHtml(edtJourEnClair(b.getAttribute( » | edtPeindreAnnee |
| `edtAnneeEvenements` | — | 556 o | (sans commentaire ni indice) | edtPeindreAnnee, elfEssDuNiveau |
| `edtAnneeFerie` | iso | 120 o | (sans commentaire ni indice) | edtPeindreAnnee |
| `edtAnneeHauteurs` | — | 613 o | la hauteur d'un bandeau se calcule APRÈS la peinture : elle dépend des lignes qu'il couvre, et les jours aplatis n'ont pas la même hauteur que les autres. | edtAnneeZoom, edtPeindreAnnee |
| `edtAnneeVacance` | iso | 134 o | (sans commentaire ni indice) | edtPeindreAnnee |
| `edtAnneeZoom` | on | 162 o | (sans commentaire) touche #edt-ecran | — |
| `edtAnnulerDecision` | cle | 1209 o | (sans commentaire) affiche/emploie : « état d · retour arrière —  » | edtPeindreModale |
| `edtApercu` | voie,o | 479 o | (sans commentaire) affiche/emploie : «  semaines,  ·  périodes sans cours,  » | edtPeindrePanneau |
| `edtApparier` | entrants,existants,famille,classe | 1823 o | APPARIEMENT — quatre temps, dans cet ordre, et biunivoque. Rend {fort:[…], faible:[…], arrivent:[…], disparaissent:[…], ambigus:[…]} Le FAIBLE n'est jamais appliqué : il est PROPOSÉ. | edtReconduire |
| `edtApparierNom` | nomGrille,nomHub | 498 o | apparier toutes les cases qui portent le même nom de grille, d'un seul geste | edtPeindrePanneau |
| `edtAppelAvantBasculer` | cle,nomEleve | 32 o | (sans commentaire ni indice) | — |
| `edtAppelAvantHtml` | cle,c | 515 o | la case d'une heure à venir : l'appel d'abord (la maquette acquise, C16 254, planche 1) | edtPeindreModale |
| `edtAppelAvecMes` | ch,v | 356 o | mes gestes pas encore revenus du hub, par-dessus ce que le hub rend (rien ne clignote, rien ne se perd) | edtAppelListeDe |
| `edtAppelBaseDe` | cle | 377 o | la base de l'appel de la case ouverte : l'appel d'avant l'heure, ou l'heure jouée (et sa trace, pour ce que disaient les versions d'avant) | edtAbsencesHtml, edtAppelAvantHtml, edtAppelFaitHtml, edtAppelGeste (+2) |
| `edtAppelBoutonsHtml` | el,abs,fn,cle,lu | 1782 o | les boutons de l'appel (la case à venir et la case jouée : le même geste) | edtAbsencesHtml, edtAppelAvantHtml |
| `edtAppelCheminAvant` | cle | 115 o | (sans commentaire ni indice) | edtAppelBaseDe, edtLancer |
| `edtAppelCheminDe` | iso,creneau,nomClasse | 86 o | (sans commentaire ni indice) | dr_apCheminAvant, edtAppelCheminAvant |
| `edtAppelCleSure` | k | 60 o | C16 (㊱, la conscience 23:40 : « deux gestes croisés, aucun ne se perd ») : L'APPEL S'ÉCRIT PAR ÉLÈVE ET PAR APPAREIL — `<base>/absentsPar/<élève>/<appareil>` = {a: 1 absent · 0 présent, t: | dr_apCle, edtAppelCheminDe, edtAppelGeste, edtAppelListe |
| `edtAppelDerniers` | par | 542 o | le dernier geste de chaque élève : {clé d'élève: {a, t, dev}} | dr_absentsDeLaCase, dr_apVerser, edtAppelListe |
| `edtAppelDuPilote` | trace | 660 o | l'appel du pilote gardé dans le paquet d'une heure (`H/appel`, les clés échappées pour le hub) : les élèves « absents de l'heure » | edtAppelListe |
| `edtAppelFaitHtml` | cle,c | 211 o | (sans commentaire) affiche/emploie : « ;   return  · tous présents » | edtPeindreModale |
| `edtAppelGeste` | cle,nomEleve | 925 o | un geste dans la case (à venir, en cours, close) : l'entrée de CET appareil pour CET élève, et rien d'autre | edtAbsence, edtAppelAvantBasculer, edtAppelIniChoisir |
| `edtAppelIniChoisir` | n | 389 o | (sans commentaire) affiche/emploie : «  : présent(e) de nouveau ·  : absent(e) » — touche #edt-appel-ini | edtAppelIniSaisie |
| `edtAppelIniSaisie` | ai | 256 o | (sans commentaire ni indice) | edtPeindreModale |
| `edtAppelListe` | trace | 501 o | LA liste d'une heure (ou de l'appel d'avant l'heure) : ce que disaient les versions d'avant (`absents` ; | dr_absentsDeLaCase, dr_apFondreRelecture, edtAppelListeDe |
| `edtAppelListeDe` | b | 325 o | (sans commentaire ni indice) | edtAbsencesHtml, edtAppelAvantHtml, edtAppelFaitHtml, edtAppelGeste (+2) |
| `edtAppelListeNette` | v | 200 o | (sans commentaire ni indice) | dr_apNette, edtAppelListe |
| `edtAppelRedessiner` | — | 310 o | le redessin de la case : jamais pendant une saisie (un champ, un menu déroulé de la case) — il attend qu'on l'ait quittée | edtAppelGeste, edtAppelVeiller, edtVifPeindreGarde |
| `edtAppelSlugDeCle` | k | 13 o | (sans commentaire ni indice) | edtAppelListe |
| `edtAppelSrc` | — | 130 o | AV (C17) : la recherche par initiales — la case des initiales du pilotage réutilisée telle quelle (dr_iniListe, dr_caseSeul, dr_caseListe, avec `src` = la classe de la case) ; | edtAppelIniSaisie |
| `edtAppelVeiller` | — | 736 o | l'abonnement de la case ouverte à son appel (le flux du hub ; en mode test, le magasin de cette page, qui ne change que par elle) | edtPeindreModale |
| `edtAppliquerCreneaux` | — | 414 o | ② LES CRÉNEAUX — l'EDT devient la source, le dur devient le repli | edtCharger, edtCreneauPoser, edtInjInjecter, edtInjecterAvecLaGrille |
| `edtArchiver` | motif,chemin,data | 177 o | (sans commentaire) affiche/emploie : « +motif),     {_meta:{motif: » | edtEcrireArchive, edtMettreANiveau |
| `edtArriveeProf` | — | 408 o | LA PORTE ① : L'ARRIVÉE DU PROFESSEUR « j'arrive en classe, je me connecte sur le site, et là, je dois aller vite. » L'EDT s'ouvre PAR-DESSUS l'accueil, jamais à la place : | loginAsProf |
| `edtAujourdhui` | — | 95 o | (sans commentaire ni indice) | dr_ouvDates, edtAlerteInjection, edtAller, edtCasesCourantes (+19) |
| `edtAujourdhuiAller` | — | 37 o | (sans commentaire ni indice) | edtTeteHtml |
| `edtAutreBasculer` | cle | 220 o | (sans commentaire) touche #edt-modale | edtAutreSeanceHtml |
| `edtAutreSeanceHtml` | cle,c | 1954 o | une séance commencée en tête (C16 764), puis l'ordre | edtPeindreModale |
| `edtAutresSeances` | c | 932 o | C16 mandat AN (NOTE-Z dette 17 ; C16 342, 348, 764) : | edtAutreSeanceHtml, edtLancer |
| `edtAvancement` | nomClasse | 997 o | (sans commentaire) affiche/emploie : « avant compris (dans l » | edtDivergence |
| `edtBandeauHtml` | lundi,lettre | 1365 o | (sans commentaire) affiche/emploie : « <span class= · >calendrier non injecté</span> » | edtPeindreSemaine |
| `edtBasculable` | v | 66 o | (sans commentaire ni indice) | edtBasculerClassement, edtBasculerStatut |
| `edtBasculerClassement` | cle | 428 o | [⑤c] LES DEUX BASCULES. Le choix de Paul est ÉCRIT : il survit à tout, et il ne se rediscute pas au chargement suivant. | edtPeindreModale |
| `edtBasculerStatut` | cle | 422 o | (sans commentaire) affiche/emploie : « déclarée justifiée · déclarée non justifiée » | edtPeindreModale |
| `edtBlocBanaliser` | cle | 580 o | [⑨a] LE BLOC « BANALISER », SORTI DE LA MODALE POUR SERVIR DEUX FOIS : sur une case vierge, et sur une case qui porte déjà une décision. | edtPeindreModale |
| `edtBlocDatesAnnee` | — | 1827 o | (sans commentaire) affiche/emploie : « ;   return  ·  class= » — touche #edt-date-debut | edtSectionPanneau |
| `edtCarteClic` | nom | 107 o | (sans commentaire) affiche/emploie : « Profil de la classe  ·  \u2014 il arrive au lot suivant. » | edtCartesHtml |
| `edtCartesHtml` | lundi | 1442 o | (sans commentaire) affiche/emploie : « <div class= ·  onclick= » | edtPeindreMois, edtPeindreSemaine |
| `edtCaseClic` | cle | 139 o | (sans commentaire ni indice) | edtPeindreMois, edtPeindreSemaine |
| `edtCasesA` | iso | 569 o | (sans commentaire) affiche/emploie : « ESSAI n » | edtCasesCourantes, edtCasesDuJour, edtDecisionsOrphelines |
| `edtCasesCourantes` | — | 38 o | (sans commentaire ni indice) | edtCartesHtml, edtDivergence, edtNiveauxConnus, edtPeindreAnnee |
| `edtCasesDuJour` | iso | 1139 o | (sans commentaire) affiche/emploie : « );     if(lettre&&s!== » | dr_echeanceEnClair, edtCreneauxLibresLe, edtCreneauxOu, edtHeuresDeLEvenement (+7) |
| `edtCellule` | cle | 45 o | (sans commentaire ni indice) | dr_edtRelire, dr_edtReprendre, edtAjouterHeure, edtAnnulerDecision (+19) |
| `edtCelluleCorps` | c | 3106 o | (sans commentaire) affiche/emploie : « <div class= ·  title= » | edtCelluleHtml |
| `edtCelluleHtml` | c | 448 o | BW (C17) : un redessin vivant garde la fenêtre ouverte | edtPeindreSemaine |
| `edtChangementsDe` | existant,entrant,famille | 477 o | [③b] CE QUI CHANGE ENTRE DEUX OBJETS APPARIÉS, nommément. La comparaison se fait sur la valeur normalisée, mais Paul lit SON texte, pas le normalisé. | edtDifferentielHtml, edtPhraseFaible |
| `edtChangerEmploiDuTemps` | cleSource,iso,creneau,effet | 1463 o | ① le geste durable : une version datée, et RIEN d'autre | edtValiderDepot |
| `edtChapitreEnCours` | nomClasse,fil,depuis | 830 o | (sans commentaire ni indice) | edtFileDAttente |
| `edtChargeInscrire` | nom,fn | 38 o | (sans commentaire ni indice) | — |
| `edtCharger` | apres | 1326 o | (sans commentaire) affiche/emploie : « affiche sans identité), puis n · attend pas le réseau : l » | dr_edtAssurer, edtArriveeProf, edtOuvrir, edtSectionPanneau |
| `edtChargerChapitres` | niveaux,apres | 1092 o | (sans commentaire ni indice) | dr_edtAssurer, edtOuvrir |
| `edtChargerClasses` | apres | 79 o | /classes, lu par l'EDT lui-même : il ne dépend d'aucun chargement fait ailleurs dans le site (mesuré au banc : `classesData` peut être vide quand l'EDT s'ouvre). | dr_edtAssurer, edtOuvrir, edtSectionPanneau |
| `edtChargerDatesAnnee` | apres | 592 o | (sans commentaire) affiche/emploie : « exception ① du contrat,      et la garde n · être élargie d » — hub /site/config/brevetDates/debutAnnee | edtBlocDatesAnnee, edtCharger |
| `edtChemin` | objet,annee | 51 o | (sans commentaire) hub /site/edt/ | edtApparierNom, edtAppelCheminDe, edtBlocDatesAnnee, edtCharger (+11) |
| `edtCheminTrace` | nomClasse,iso,creneau | 802 o | LA TRACE D'UNE HEURE, ET SON CHEMIN (pour y écrire les absents) | dr_edtRelire, dr_edtReprendre, edtAppelBaseDe |
| `edtChercherTrace` | nomClasse,iso,creneau | 274 o | (sans commentaire ni indice) | edtPeindreAnnee, edtProjeter, edtTraceExiste |
| `edtChoisirOu` | cle,valeur | 279 o | BW (C17) : après la première image | edtPeindreModale |
| `edtCibleSous` | x,y | 237 o | (sans commentaire ni indice) | edtGlisserDebut |
| `edtClassementDe` | categorie | 264 o | (sans commentaire ni indice) | edtSansSeance |
| `edtClassesDuHub` | — | 202 o | L'APPARIEMENT — la grille nomme « 3 FRANKLIN Aretha », le hub ne la connaît pas encore (les classes n'arrivent qu'en tout dernier). Tant que le champ est vide, la case s'affiche mais ne projette rien : | edtPeindrePanneau |
| `edtCleClasse` | nom | 559 o | E1 (§12.31-1, dette 13 · 51) : | atP2NormaliserSeances, atSeancePourHtml, chValiderChapitre, dr_classe (+13) |
| `edtCleHeure` | iso,creneau,nomClasse | 96 o | (sans commentaire ni indice) | edtAjouterHeure, edtAnnulerDecision, edtAppelCheminDe, edtBasculerClassement (+11) |
| `edtClesDuHub` | x | 64 o | (sans commentaire ni indice) | edtCharger |
| `edtClesHeureTrace` | iso,creneau,nomClasse | 226 o | E1 (§12.31-1 ter) : LA CLÉ D'UNE HEURE JOUÉE — le déroulé l'écrit sous la CLÉ de la classe (`_drCleHeureDe` : `classeSlug`, [.#$[]/ et blancs] → « _ ») ; | edtCheminTrace, edtProjeter, edtSeanceDeTrace, edtSeancesDeTrace (+1) |
| `edtClesVersHub` | x | 68 o | C16 (les correctifs, ㉘) — LE VRAI HUB REFUSE (HTTP 400) TOUTE CLÉ QUI PORTE . # $ [ ] / : la photo du prévu range ses cases par « date·créneau·libellé du cours » (« 2026-09-14·10:07-11:02·X Français X. | edtArchiver, edtEcrireArchive, edtMettreANiveau |
| `edtCochesDeLEvenement` | id | 289 o | [②] TOUTES LES COCHES POSÉES PAR UN ÉVÉNEMENT, où qu'elles soient, même si l'événement ne recouvre plus ces heures-là. Rien n'est jamais supprimé en silence : ce qui n'est plus à sa place est NOMMÉ. | edtCochesDeplacees, edtDifferentielHtml, edtInjInjecter, edtReconduire |
| `edtCochesDeplacees` | ev | 248 o | [②] LES COCHES QUI NE SONT PLUS SOUS L'ÉVÉNEMENT : il a bougé, ou la grille a changé sous lui. Elles restent au magasin, et le site les compte à voix haute. | edtPeindreCalendrier |
| `edtCondense` | txt | 137 o | condensé déterministe (FNV-1a 32 bits, base 36) — identique sur tous les appareils de Paul. Il ne sert QU'À LA POSE. | edtAmorce |
| `edtContinuer` | E,h,vu,decidee | 122 o | l'heure h : ce que la classe n'a pas vu (`vu`), sans décision (`decidee`), revient dans l'heure h | dr_heureContinue, edtHeuresClasse |
| `edtCopierPrompt` | voie | 977 o | [④a] UN SEUL BOUTON, UN SEUL COLLAGE. Si le presse-papier refuse, le site le DIT et ouvre le texte à sélectionner — jamais un bouton qui ne fait rien. | edtPeindrePanneau |
| `edtCoutParNiveau` | ev | 233 o | (sans commentaire ni indice) | edtPhraseCout |
| `edtCreneauMaintenant` | — | 177 o | (sans commentaire ni indice) | edtPeindreSemaine, edtTeteHtml |
| `edtCreneauPoser` | id,champ,valeur | 475 o | (sans commentaire) affiche/emploie : « état d · );   edtEcrireArchive( » | edtPeindrePanneau |
| `edtCreneauxLibresLe` | iso,c | 330 o | (sans commentaire ni indice) | edtDepot |
| `edtCreneauxOu` | c,jours | 1808 o | (sans commentaire) affiche/emploie : « arrête à la fin d · )<=edtMaintO)return;       if(sien[k])out.push({v:iso+ » | edtDestinationsPour, edtOuMemo |
| `edtDateCourte` | iso | 182 o | (sans commentaire) affiche/emploie : « ];   var d=new Date(iso+ · ); if(isNaN(d))return iso;   return J[(d.getDay()+6)%7]+ » | edtCreneauxOu, edtPeindreSemaine, edtPoserQuestionDepot |
| `edtDateLisible` | iso | 325 o | (sans commentaire ni indice) | edtPeindreModale, edtPeindreSemaine, edtTeteHtml |
| `edtDatePose` | v | 112 o | (sans commentaire) affiche/emploie : « ;   var d=new Date(v.pose);   return d.getDate()+ » | edtPeindreCalendrier |
| `edtDatesEnClair` | debut,fin | 268 o | (sans commentaire) affiche/emploie : « );   if(a[1]===b[1])return Number(a[2])+ · );   return edtJourEnClair(debut)+ » | edtPeindreCalendrier |
| `edtDebutAnnee` | — | 78 o | (sans commentaire ni indice) | edtEcheancesPhoto, edtNormaliserGrille, edtVersions |
| `edtDecisionPour` | nomClasse,iso,creneau | 125 o | (sans commentaire ni indice) | edtBasculerClassement, edtBasculerStatut, edtEvenementJustifie, edtHeurePerdue (+7) |
| `edtDecisions` | — | 77 o | les décisions au hub | edtAnnulerDecision, edtCochesDeLEvenement, edtDecisionsOrphelines, edtEcrireDecision (+17) |
| `edtDecisionsOrphelines` | — | 622 o | [③b] LA CLASSE RENOMMÉE. Mesuré en ② : la clé d'une décision porte le nom de la classe ; si Paul renomme, ses décisions restent lisibles sous l'ancien nom et la nouvelle en compte zéro. | edtPeindrePanneau |
| `edtDeplacerVers` | cle,cible | 552 o | (sans commentaire) affiche/emploie : « Reprise ou rattrapage · heure déplacée vers le  » | edtChoisirOu, edtValiderDepot |
| `edtDepot` | cleSource,dst | 497 o | (sans commentaire) affiche/emploie : « Dépôt refusé :  · Aucun créneau libre le  » | edtGlisserDebut |
| `edtDestinationsPour` | nomClasse,iso,creneau | 394 o | [⑥c] REPLACER POUR DE BON. L'heure à replacer est POSÉE sur une destination : elle est ajoutée là-bas, et elle cesse de compter comme heure perdue ici — pas seulement de figurer au rappel. | edtRappelAReplacerHtml |
| `edtDiffPeriodes` | neuves | 505 o | Ce que la réinjection ferait aux périodes — DIT AVANT le geste, jamais après. Le site ne perd rien en silence : « tu vois exactement ce qui sera écrit ». | edtPhraseDiffPeriodes |
| `edtDifferentielHtml` | diff | 3055 o | [③b] LE DIFFÉRENTIEL NOMINATIF — Paul voit AVANT d'appuyer : ce qui arrive, ce qui a seulement bougé, ce qui disparaît (et ce que ça emporte de coches), et ce qui garde ses décisions. | edtPeindrePanneau |
| `edtDireJalon` | texte | 48 o | (sans commentaire ni indice) | — |
| `edtDivergence` | nomClasse | 1291 o | (sans commentaire) affiche/emploie : « est ce que CETTE classe a perdu et pas l · dans les temps » | edtCartesHtml |
| `edtEchangerHeures` | cleSource,dst | 1048 o | [⑥a] L'ÉCHANGE — quatre décisions, UNE seule écriture, archive avant. Les deux départs portent `deplaceeVers` : ni l'une ni l'autre classe ne perd d'heure. | edtTroisIssues |
| `edtEcheanceDue` | — | 147 o | LA SEULE ÉCHÉANCE QUI COMPTE : la dernière échue. On ne rattrape pas le passé — ouvrir le site en janvier ne fabrique pas après coup la photo de la rentrée. | edtPhotoAuto |
| `edtEcheancesPhoto` | — | 474 o | [⑧a] LES ÉCHÉANCES — la rentrée, puis chaque début de période. Elles sont DÉCLARÉES, jamais déduites : la date de l'année d'un côté, le magasin des périodes de l'autre. Aucune période saisie : | edtEcheanceDue |
| `edtEcraserHeure` | cleSource,dst | 992 o | [⑥a] L'ÉCRASEMENT — Paul prend le créneau, et l'heure évincée devient une heure À REPLACER : motif déclaré en ⑤b, statut non justifié, basculable. Elle n'est pas perdue : le rappel arrive en ⑥b. | edtTroisIssues |
| `edtEcrireArchive` | motif,chemin,avant,valeur,libelle,apres | 770 o | [③] ARCHIVER AVANT D'ÉCRASER — pour TOUTE écriture qui remplace un état existant. Le modèle est celui de la mise à niveau : on archive, et si l'archivage échoue on n'écrit RIEN et on le dit. | edtApparierNom, edtCreneauPoser, edtEcrireDecision, edtEcrireDecisionsGroupe (+6) |
| `edtEcrireBrevet` | cal | 812 o | (sans commentaire) affiche/emploie : « ,edtV.slice(0,10),        · )return;     var d=String(b[niv]·· » — hub /site/config/brevetDates/ — ECRIT au hub | edtInjInjecter |
| `edtEcrireDecision` | nomClasse,cleHeure,valeur,quoi | 2229 o | (sans commentaire) affiche/emploie : « archive et le journal sont le filet de Paul : c · ARCHIVE PORTE L » | edtAjouterHeure, edtAnnulerDecision, edtBasculerClassement, edtBasculerStatut (+5) |
| `edtEcrireDecisionsGroupe` | entrees,quoi,libelle | 829 o | [②a] PLUSIEURS HEURES, UNE SEULE ÉCRITURE. Un événement couvre souvent plusieurs heures : les poser une par une ferait autant d'écritures du même nœud. | edtEchangerHeures, edtEcraserHeure, edtHeurePerdue, edtJustifier (+2) |
| `edtEcrireGrille` | o,quoi,apres,avant | 399 o | [⑤c-bis] `edtNormaliserGrille` rend la référence VIVANTE, déjà mutée : la photo ne peut pas se prendre ici, elle vient de l'appelant, avant qu'il ne touche à quoi que ce soit. | edtChangerEmploiDuTemps, edtVersionAjouter, edtVersionPoser, edtVersionSupprimer |
| `edtEcrireObjet` | nom,valeur,libelle,apres | 73 o | un archivage qui LÈVE est un archivage échoué | edtInjInjecter, edtInjecterAvecLaGrille |
| `edtElevesDe` | nomClasse | 206 o | (sans commentaire ni indice) | edtAbsencesHtml, edtAppelAvantHtml, edtAppelSrc |
| `edtEnEssai` | — | 95 o | [③bis-a] LE MODE TEST, VU DU BLOC EDT — une lecture, jamais une écriture. | edtCasesA, edtCharger, edtOuvrir, edtPhotoAuto (+2) |
| `edtEntre` | iso,a,b | 24 o | (sans commentaire ni indice) | edtJourSansCours |
| `edtEstExperimentale` | nomClasse | 111 o | (sans commentaire ni indice) | edtCartesHtml |
| `edtEtatLigne` | nom,objet,compte | 171 o | (sans commentaire) affiche/emploie : « <div class= ·      +(ok?escapeHtml(compte): » | edtPeindrePanneau |
| `edtEtiquette` | el | 137 o | (sans commentaire) affiche/emploie : « ;   var t=String(el.libelle··el.nom··el.titre·· · );   var d=el.debut··el.date·· » | edtDifferentielHtml, edtPhraseFaible, edtReconduire |
| `edtEtiquettesOrphelines` | — | 339 o | les étiquettes que la grille cite, et que les périodes ne déclarent pas | edtPeindrePanneau |
| `edtEvenementJustifie` | ev | 239 o | [②a] L'ÉVÉNEMENT EST-IL MARQUÉ ? La réponse ne vient plus de l'objet injecté — où elle disparaissait à chaque réinjection — mais du magasin des décisions. | edtPeindreAnnee |
| `edtFermer` | — | 301 o | (sans commentaire) affiche/emploie : « ;   document.documentElement.classList.remove( · ); document.body.classList.remove( » — touche #edt-ecran | dr_adrRetomber, dr_edtReprendre, dr_ouvrirClasse, dr_relireTrace (+8) |
| `edtFermerQuestion` | — | 67 o | (sans commentaire) touche #edt-question | edtPoserQuestionDepot, edtToucheEchap, edtValiderDepot |
| `edtFileAvancer` | f,nomClasse | 221 o | (sans commentaire ni indice) | edtProjeter |
| `edtFileDAttente` | nomClasse,fil,ordreSeul | 1283 o | (sans commentaire) affiche/emploie : « `ordre`, comme avant. `ordreSeul` : la file      dans l » | dr_enchSuivante, edtAvancement, edtCartesHtml, edtLancer (+1) |
| `edtFileDuChapitre` | c,nomClasse,ordreSeul | 303 o | BL (C17, Paul 11/11 05:59 « un chapitre en suit un autre, comme une séance suit une autre ») : la file ne s'arrête plus au chapitre en cours. | edtFileDAttente |
| `edtFiltrerOu` | txt | 837 o | (sans commentaire) affiche/emploie : « )        o.hidden=(o.getAttribute( · )!==edtQ.v);     else if(edtQ.quoi=== » — touche #edt-ou | edtOuRemplir, edtPeindreModale |
| `edtFinAnnee` | — | 76 o | (sans commentaire ni indice) | edtCreneauxOu, edtDestinationsPour, edtHeuresJamaisReplacees |
| `edtFusionnerPeriodes` | neuves | 916 o | Réinjecter la grille ne perd JAMAIS les dates déjà saisies : une période dont le nom existe déjà garde les siennes. | edtInjecterAvecLaGrille |
| `edtGlisserDebut` | ev,cle | 2445 o | {cle, x0, y0, actif} | edtPeindreMois, edtPeindreSemaine |
| `edtGlisserMarquer` | cle | 974 o | (sans commentaire) affiche/emploie : « #edt-ecran [data-iso] · ; edtE.style.webkitUserSelect= » — touche #edt-ecran | edtGlisserDebut |
| `edtGlisserNettoyer` | — | 324 o | (sans commentaire) affiche/emploie : « )     .forEach(function(n){ n.classList.remove( · ; edtE.style.webkitUserSelect= » — touche #edt-ecran | edtGlisserDebut, edtToucheEchap |
| `edtGrilleA` | iso | 158 o | la version en vigueur à cette date : la dernière dont `debut <= iso` | edtBandeauHtml, edtCasesA, edtChangerEmploiDuTemps, edtPeindrePanneau (+1) |
| `edtHeureCourante` | — | 97 o | (sans commentaire ni indice) | edtCreneauMaintenant, edtCreneauxOu, edtPeindreSemaine, edtProjeter |
| `edtHeurePerdue` | rang,coche | 1489 o | [⑤a] UNE HEURE, UNE CASE. Cochée : cette heure a bien été perdue — et une heure perdue à cause du calendrier est justifiée, sans bascule, c'est la règle de Paul. | edtPeindreCalendrier |
| `edtHeureReplacee` | nomClasse,cle | 266 o | [⑥b] Paul l'a reposée : elle sort du rappel et des heures perdues. | edtRappelAReplacerHtml |
| `edtHeureTrouvee` | h,ks | 93 o | (sans commentaire ni indice) | edtCheminTrace, edtSeanceDeTrace, edtSeancesDeTrace, edtTraceDe |
| `edtHeuresAReplacer` | nomClasse | 575 o | [⑥b] LES HEURES À REPLACER — celles qu'une autre classe a prises. Tant que Paul ne les a pas reposées, ou déclarées perdues, le site les lui rappelle : dans la vue de la classe, et au bandeau. | edtRappelAReplacerHtml, edtTeteHtml |
| `edtHeuresAjoutees` | iso | 812 o | Une HEURE AJOUTÉE n'est pas un déplacement : c'est une heure de plus, posée sur un trou de l'emploi du temps. | edtProjeter |
| `edtHeuresApres` | fin | 458 o | [⑥] LES HEURES POSÉES AU-DELÀ DE LA NOUVELLE FIN : elles ne disparaissent pas, elles redeviennent des heures à replacer, et elles sont NOMMÉES. | edtPoserDateAnnee |
| `edtHeuresClasse` | seance,creneau,nomClasse,N0 | 2774 o | N pour une classe qui a clos des heures de la séance : | edtHeuresPour |
| `edtHeuresDeLEvenement` | ev | 952 o | [②a] LES HEURES QU'UN ÉVÉNEMENT RECOUVRE. Une décision est une décision D'HEURE, pas d'événement : l'événement dit seulement QUI l'a causée. | edtCochesDeplacees, edtCoutParNiveau, edtEvenementJustifie, edtJustifier (+1) |
| `edtHeuresJamaisReplacees` | — | 444 o | [⑨] LA BASCULE DE FIN D'ANNÉE. Passé la fin de l'année déclarée, une heure restée « à replacer » ne le sera plus jamais : | — |
| `edtHeuresJouees` | seance,nomClasse | 304 o | (sans commentaire ni indice) | dr_enchSuivante, dr_heureProposee, dr_ouvHeuresJouees, edtAutresSeances (+3) |
| `edtHeuresJustifiees` | nomClasse | 604 o | LA DIVERGENCE — alerte progressive, jamais un blocage | edtDivergence |
| `edtHeuresPour` | seance,creneau,nomClasse | 2166 o | (sans commentaire) affiche/emploie : « injection §1.2, ou le geste de Paul dans l · heures que le pilote n » | dr_enchSuivante, dr_heuresDeLaClasse, dr_proposer, edtAutresSeances (+2) |
| `edtHorodatage` | el | 193 o | photo : horodatage complet à la seconde, jamais la seule date | edtAmorce |
| `edtHorsAnnee` | iso | 331 o | [2ter 14a] LA BORNE DE L'ANNEE - UN SEUL ENDROIT DECIDE. « je dois pouvoir déclarer mon début d’année tel jour et puis le reste se cale ». | edtHeuresDeLEvenement, edtPeindreAnnee, edtProjeter, edtRefusDepot |
| `edtIdMenteur` | el,famille | 128 o | [③bis-b] UN IDENTIFIANT DIT SA FAMILLE. La règle de ① ne change pas : un identifiant en service n'est JAMAIS recalculé. | edtReconduire |
| `edtInjInjecter` | voie | 2800 o | (sans commentaire) affiche/emploie : « Rien à injecter : vérifie d\u2019abord le texte collé. · écrit tant que Paul n » | edtPeindrePanneau |
| `edtInjOuvrir` | voie | 68 o | L'INJECTION — même flow que partout : coller, vérifier, voir, injecter ─ | edtPeindrePanneau |
| `edtInjVerifier` | voie | 879 o | (sans commentaire) affiche/emploie : « )); }   catch(err){ EDT_INJ={voie:voie,objet:null,messages:[ » — touche #edt-inj-coller | edtPeindrePanneau |
| `edtInjecterAvecLaGrille` | o | 930 o | les deux autres nœuds que la grille apporte, écrits dans la foulée | edtInjInjecter |
| `edtJoueeTexte` | c,sansFin | 731 o | ㊳ (C16) : ce que dit une case jouée — la case de la semaine et sa fenêtre, les mêmes mots | edtCelluleCorps, edtPeindreModale |
| `edtJourEnClair` | iso | 192 o | (sans commentaire) affiche/emploie : « ); if(edtP.length!==3)return String(iso·· · );   var edtJ=edtNomDuJour(iso)·· » | dr_heuresDeLaClasse, edtAnneeDetail, edtCelluleCorps, edtDatesEnClair (+11) |
| `edtJourSansCours` | iso | 371 o | (sans commentaire ni indice) | edtCreneauxOu, edtPeindreMois, edtProchainesDe, edtProjeter (+2) |
| `edtJournalEdtHtml` | — | 582 o | (sans commentaire) affiche/emploie : « <div class= · >Aucun changement d\u2019emploi du temps cette année.</div> » | edtPeindrePanneau |
| `edtJournalHtml` | nomClasse | 699 o | (sans commentaire) affiche/emploie : « <div class= · >Aucune modification horaire pour cette classe.</div> » | edtPeindreModale |
| `edtJoursDepuis` | iso | 198 o | [⑤] L'ALERTE MENSUELLE — AVEUGLE, SANS RÉSEAU. Le site ne va rien lire dehors : il compte les jours depuis la dernière injection. Un mois, et il le dit une fois, sans bloquer. | edtAlerteInjection |
| `edtJustifier` | id,valeur | 2281 o | (sans commentaire) affiche/emploie : « Aucune heure de cours sur ces dates : rien à marquer. · écart justifié retiré —  » | — |
| `edtLancer` | cle,preparer,rattraper,autre | 3694 o | la liste ouverte se voit : la case défile jusqu'au lien (le geste de Paul) | edtAutreSeanceHtml, edtPeindreModale |
| `edtLignesVues` | E,paquets | 411 o | C16 mandat AJ2 (c) : LES DIAPOS VUES D'APRÈS LES PAQUETS DES HEURES, une seule lecture — la case (`edtHeuresClasse`) et le pilotage (`dr_marquerJoues`). | dr_marquerJoues, edtHeuresClasse |
| `edtListe` | x | 176 o | (sans commentaire ni indice) | dr_atRetours, dr_creneauInfo, dr_enchSuivante, dr_joueeIci (+15) |
| `edtListesFamilles` | nom,o | 691 o | [③a] LES LISTES D'UNE FAMILLE DANS UN OBJET. L'entrant vient toujours en forme simple ; | edtReconduire |
| `edtLundiCourant` | — | 54 o | (sans commentaire ni indice) | edtPeindreSemaine, edtPhotoPrendre |
| `edtLundiDe` | iso | 153 o | LE CALENDRIER, EN LECTURE — la lettre de semaine, les jours sans cours ─ | edtCreneauxOu, edtLundiCourant, edtPeindreMois, edtPoserQuestionDepot (+3) |
| `edtMettreANiveau` | apres | 2866 o | L'ÉCRITURE UNIQUE DE MISE À NIVEAU — une seule, quelles que soient les charges. Elle ARCHIVE avant d'écrire. Si l'archivage OU l'écriture échoue, RIEN n'est écrit : | edtCharger |
| `edtMinutes` | hhmm | 86 o | le temps utile d'une heure : fin − début − 5 minutes (la trace du hub le confirme) | edtTempsUtile, edtValiderCreneaux |
| `edtModaleFermer` | — | 304 o | (sans commentaire) affiche/emploie : « ; } try{ if(typeof dr_caseListe=== » — touche #edt-modale | dr_edtReprendre, dr_relireTrace, dr_sesReprendreEssai, dr_sesReprendreRepetition (+6) |
| `edtModaleSaisir` | ev | 767 o | déplaçable : poignée, pointer events, contenue dans la zone | edtPeindreModale |
| `edtMotifDe` | v | 218 o | (sans commentaire ni indice) | edtBasculable, edtHeurePerdue, edtMotifEnClair, edtPeindreCalendrier (+1) |
| `edtMotifEnClair` | v | 597 o | (sans commentaire) affiche/emploie : « ;   var t=EDT_MOTIFS[m].libelle;   if(m=== · +v.libelle;   if(m=== » | edtAnnulerDecision, edtHeurePerdue, edtPeindreCalendrier, edtSansSeance |
| `edtNiveauDe` | nomClasse | 167 o | (sans commentaire ni indice) | dr_enchSuivante, dr_proposer, edtAutresSeances, edtAvancement (+12) |
| `edtNiveauxConnus` | — | 197 o | le coût d'un événement, NIVEAU par NIVEAU. Les événements portent un niveau et `classes: []` : nommer une classe ici serait inventer une donnée. | edtCoutParNiveau |
| `edtNomCritere` | c | 53 o | (sans commentaire ni indice) | edtChangementsDe |
| `edtNomDuJour` | iso | 86 o | (sans commentaire ni indice) | edtCasesDuJour, edtChangerEmploiDuTemps, edtCreneauxOu, edtJourEnClair (+2) |
| `edtNomsDeGrille` | — | 164 o | (sans commentaire ni indice) | edtPeindrePanneau |
| `edtNormaliser` | t | 161 o | libellé normalisé : minuscules, accents retirés, espaces réduits, ponctuation ôtée | edtAmorce, edtEcheancesPhoto, edtValeurCritere, elfEssDuNiveau (+3) |
| `edtNormaliserGrille` | — | 244 o | passer à la forme datée sans rien demander à Paul : la grille actuelle devient la première version, à la date du 1er août. | edtChangerEmploiDuTemps, edtVersionAjouter, edtVersionPoser, edtVersionSupprimer |
| `edtOccupantDe` | c,dst | 364 o | [⑥a] QUI OCCUPE LA CASE VISÉE ? Une classe appariée, et une autre que la sienne : c'est le cas où le site proposait un refus sec, et où il propose maintenant trois sorties. | edtDepot, edtEchangerHeures, edtEcraserHeure, edtRefusDepot (+1) |
| `edtOptionsOu` | l | 585 o | (sans commentaire) affiche/emploie : « <optgroup label= · ; sem=x.sem; }     var edtIso=String(x.v).split( » | edtOuMemo, edtRappelAReplacerHtml |
| `edtOuMemo` | cle,c,deja | 332 o | (sans commentaire ni indice) | edtOuRemplir, edtPeindreModale |
| `edtOuOptionsHtml` | m | 111 o | (sans commentaire) affiche/emploie : « <option value= · >\u2014 choisir parmi  » | edtOuRemplir, edtPeindreModale |
| `edtOuRemplir` | — | 352 o | remplit la liste de la fenêtre ouverte (le filtre tapé s'applique) | edtPeindreModale |
| `edtOuvrir` | — | 2421 o | L'ÉCRAN DE LA SEMAINE | atClasseFermer, dr_adrRetomber, dr_annulerHeure, dr_apresCloture (+3) |
| `edtPaquetPour` | sl,b,nomClasse | 209 o | C16 (lot 1, 359 ; Paul, 03/11 14:43) : UN PAQUET JOUÉ COMPTE-T-IL POUR CETTE CLASSE ? — `deroule_joue/<clé>` porte d'ordinaire le nom de sa classe (`classe`, écrit au lancement par `atDrJouer`) : | dr_atDerniereClose, dr_heureProposee, edtAReprendreSeance, edtCheminTrace (+7) |
| `edtPartagerHeures` | E,utile | 355 o | la frontière par les durées : l'heure de chaque diapo = 1 + (minutes avant elle ÷ temps utile), la fin d'heure sautée. C16 mandat AJ3 (pas d'heure vide) : | dr_partagerHeures, edtHeuresClasse, edtHeuresPour |
| `edtPeindre` | — | 203 o | (sans commentaire) affiche/emploie : « )return edtPeindreMois();   if(EDT_VUE.mode=== · )return edtPeindreAnnee();   if(EDT_VUE.mode=== » | edtAller, edtAujourdhuiAller, edtChangerEmploiDuTemps, edtEcrireDecision (+5) |
| `edtPeindreAnnee` | — | 4770 o | (sans commentaire) affiche/emploie : « mon année  · <div class= » — touche #edt-ecran | edtPeindre |
| `edtPeindreCalendrier` | — | 3326 o | (sans commentaire) affiche/emploie : « heures perdues · <div class= » — touche #edt-ecran | edtEcrireDecisionsGroupe, edtHeurePerdue, edtJustifier, edtPeindre |
| `edtPeindreModale` | — | 11618 o | (sans commentaire) affiche/emploie : « ; m.className= · ;     (document.getElementById( » — touche #edt-ecran, #edt-modale | edtAppelRedessiner, edtAutreBasculer, edtCaseClic, edtEcrireDecision (+1) |
| `edtPeindreMois` | — | 2343 o | LE MOIS | edtPeindre |
| `edtPeindrePanneau` | — | 13487 o | (sans commentaire) affiche/emploie : « <p class= · >Année <b> » — touche #edt-panneau | edtApparierNom, edtCopierPrompt, edtCreneauPoser, edtEcrireGrille (+9) |
| `edtPeindreSemaine` | — | 2350 o | (sans commentaire) affiche/emploie : « en-tête : où je suis, et ce qui m · année */   h+= » — touche #edt-ecran | edtPeindre, elfPremieresCases |
| `edtPeriodeA` | iso | 370 o | (sans commentaire ni indice) | edtBandeauHtml, edtCasesDuJour |
| `edtPeriodeAjouter` | nom | 360 o | (sans commentaire) affiche/emploie : « ).trim();   if(!n){ var i=l.length+1; n= · +i; while(l.some(function(p){return p.nom===n;})){ i++; n= » | edtPeindrePanneau |
| `edtPeriodeDeplacer` | id,sens | 333 o | (sans commentaire) affiche/emploie : « Périodes — ordre » | edtPeindrePanneau |
| `edtPeriodePoser` | id,champ,valeur | 275 o | (sans commentaire) affiche/emploie : « );   edtPeriodesEcrire(l, » | edtPeindrePanneau |
| `edtPeriodeSupprimer` | id | 103 o | (sans commentaire) affiche/emploie : « Périodes — retrait » | edtPeindrePanneau |
| `edtPeriodes` | — | 127 o | LES PÉRIODES — un objet, comme les créneaux AUCUN NOM DE PÉRIODE N'EST ÉCRIT ICI. Le découpage d'une année est déclaré, pas déduit : | edtCasesDuJour, edtDiffPeriodes, edtEcheancesPhoto, edtEtiquettesOrphelines (+9) |
| `edtPeriodesEcrire` | liste,libelle,apres,avant | 754 o | [⑤c-ter] même raison que pour la grille : `edtPeriodes()` rend la liste VIVANTE, et trois gestes la mutent avant d'appeler ici. La photo vient de l'appelant. | edtPeriodeAjouter, edtPeriodeDeplacer, edtPeriodePoser, edtPeriodeSupprimer |
| `edtPeriodesSaisies` | — | 74 o | (sans commentaire ni indice) | — |
| `edtPerteSeche` | nomClasse,cle | 349 o | [⑥b] PERTE SÈCHE : Paul déclare que l'heure ne sera pas rendue. | edtRappelAReplacerHtml |
| `edtPhoto` | — | 209 o | la photo à la main : elle porte sa date, et le bouton ne bouge pas | edtTeteHtml |
| `edtPhotoAuto` | — | 757 o | [⑧a] LA PHOTO SE PREND TOUTE SEULE — au passage d'une échéance, UNE fois. Deux chargements le même jour ne font pas deux photos. Le mode test n'écrit jamais au hub : | edtOuvrir |
| `edtPhotoDe` | nom | 146 o | [⑤c-bis] LA PHOTO D'UN OBJET AVANT QU'UN GESTE LE MUTE. `EDT[nom]` est la référence vivante : muter d'abord et archiver ensuite, c'est archiver l'état d'après. Objet absent au hub : | edtApparierNom, edtChangerEmploiDuTemps, edtCreneauPoser, edtPeriodeAjouter (+8) |
| `edtPhotoDecisions` | — | 35 o | (sans commentaire ni indice) | edtEcrireDecision, edtEcrireDecisionsGroupe, edtRattacherDecisions |
| `edtPhotoFaite` | edtCle | 148 o | le site sait laquelle il a déjà prise : la photo porte son échéance | edtPhotoAuto |
| `edtPhotoPrendre` | edtNom,edtEcheance,edtApres | 764 o | [⑧a] LE GESTE COMMUN — à la main ou toute seule, c'est la même photo : l'état du prévu de la semaine en cours, nommé, identifié, archivé avant d'écrire. Plusieurs photos le même jour sont normales : | edtPhoto, edtPhotoAuto |
| `edtPhraseCout` | ev | 233 o | (sans commentaire ni indice) | edtPeindreCalendrier |
| `edtPhraseDiffPeriodes` | neuves | 851 o | (sans commentaire) affiche/emploie : «  Périodes :  ·  déclarée » | edtApercu |
| `edtPhraseFaible` | q | 240 o | (sans commentaire) affiche/emploie : «  semble être devenu «  » | edtQuestionsFaibles |
| `edtPlusJour` | iso,n | 102 o | (sans commentaire ni indice) | edtAller, edtBandeauHtml, edtCreneauxOu, edtHeuresDeLEvenement (+6) |
| `edtPoserCss` | — | 17396 o | (sans commentaire) affiche/emploie : « ;   s.textContent= ·    /* C16 mandat AN : « une autre séance… » */    + » — touche #edt-css | edtOuvrir, edtPeindrePanneau |
| `edtPoserDateAnnee` | champ,valeur | 1340 o | (sans commentaire) affiche/emploie : « Date refusée —  · );     return edtRefus;   }   var edtAu=(champ=== » — hub /site/config/brevetDates/ — ECRIT au hub | edtSaisirDateAnnee |
| `edtPoserEcran` | e,h | 378 o | l'écran de l'emploi du temps réécrit ; pendant un redessin de `edtVifRepeindre`, la fenêtre de la case (et la question) ne sont pas touchées | edtPeindreAnnee, edtPeindreMois, edtPeindreSemaine |
| `edtPoserIds` | liste,famille,classe,dejaPris | 434 o | POSE — un élément sans id en reçoit un à sa PREMIÈRE RENCONTRE. Un id existant n'est JAMAIS recalculé. Collision → #2, à la pose seulement. Rend {poses:n, collisions:[…]} ; ne touche à rien d'autre. | edtPoserIdsObjet |
| `edtPoserIdsObjet` | nom,o | 2769 o | POSE SUR UN OBJET ENTIER — le chemin réel de la rentrée est la PREMIÈRE INJECTION (le hub est vide) : les id naissent là, avant la première écriture. | edtChangerEmploiDuTemps, edtInjInjecter, edtInjecterAvecLaGrille, edtPeriodesEcrire (+1) |
| `edtPoserQuestionDepot` | cleSource,iso,creneaux | 1916 o | (sans commentaire) affiche/emploie : « ; q.className= · ;   (document.getElementById( » — touche #edt-ecran | edtDepot |
| `edtProchainesDe` | slug, n | 885 o | `edtProchainesDe(slug, n)` (plan §3, « une fonction du module EDT ajoutée en une » ; le socle la lit pour `dr_classe().prochaines`) : | dr_classe, dr_echeanceHorsClasse, dr_prochainesEch |
| `edtProjeter` | isoDebut,nbJours | 8849 o | (sans commentaire) affiche/emploie : « ,                salle:c.salle·· · ,                /* [2ter ⑪b] la case retient qu » | dr_heuresDeLaClasse, dr_ouvDates, dr_proposer, dr_sourceSeance (+3) |
| `edtProjeterJour` | iso | 798 o | (sans commentaire ni indice) | edtVerifierCoherence |
| `edtPromptComplet` | voie | 548 o | [④a] LE PROMPT COMPLET : la consigne, puis l'existant tel qu'il est au hub. Le hub vide est le cas COURANT (rien n'y a encore été écrit) : | edtCopierPrompt |
| `edtQuandPilotagePret` | apres,essai | 503 o | sonde bornée : le bandeau du déroulé, ses trois champs, et le moteur monté | dr_enchRepetition, dr_ouvrirClasse, dr_ouvrirLaClasse, dr_relireTrace (+1) |
| `edtQuestionsFaibles` | liste,apres | 442 o | [③a] LES FAIBLES SE POSENT EN QUESTION, UNE PAR UNE. Rien ne s'écrit tant que Paul n'a pas répondu ; « non » laisse l'entrant arriver comme un objet neuf. | edtInjInjecter |
| `edtQuiEstEn` | iso,creneau,c | 225 o | [⑥c] qui occupe ce créneau, si c'est une classe appariée autre que la sienne | edtCreneauxOu, edtReplacerHeure |
| `edtQuoiChercher` | t | 374 o | [⑨b] UN SEUL CHAMP, QUATRE RECHERCHES. Le mandat ⑥ §③.1 demandait le mois, le numéro de semaine et le type A/B ; le filtre par date existait déjà. Quatre champs auraient encombré la modale : | edtFiltrerOu |
| `edtRappelAReplacerHtml` | nomClasse | 1363 o | (sans commentaire) affiche/emploie : « ;   return  · edt-rappel edt-mo-bloc » | edtPeindreModale |
| `edtRappelPlusTard` | — | 76 o | (sans commentaire ni indice) | edtPeindrePanneau |
| `edtRattacherDecisions` | ancien,nouveau | 1350 o | (sans commentaire) affiche/emploie : « état d · rattachée depuis «  » | edtRattacherGeste |
| `edtRattacherGeste` | ancien,nouveau | 719 o | (sans commentaire) affiche/emploie : « Rattacher à «  ·  heure » | edtPeindrePanneau |
| `edtRecalerAnnee` | — | 227 o | [⑥] EDT_ANNEE cesse d'être deviné : quand la date de début est connue, il en découle. Tant qu'elle ne l'est pas, la déduction d'avant reste. | edtChargerDatesAnnee, edtEcrireBrevet, edtPoserDateAnnee |
| `edtReconduire` | nom,entrant | 1298 o | [③a] LA RECONDUCTION DES IDENTITÉS À LA RÉINJECTION — avant toute écriture. Les FORTS sont appliqués sans un mot : même objet, même identité. Les FAIBLES ne sont JAMAIS appliqués ici : | edtInjInjecter, edtInjVerifier, edtInjecterAvecLaGrille |
| `edtRefaireHeures` | E,h,utile,glissee | 306 o | puis le reste, redécoupé depuis l'heure h : la réactivation de l'heure h et ce qui glisse (`glissee`) ouvrent l'heure, leurs minutes d'abord | dr_refaireHeures, edtHeuresClasse |
| `edtRefusDepot` | c,dst | 1705 o | ce qu'un dépôt ne peut jamais faire — dit avec des mots | edtCreneauxLibresLe, edtCreneauxOu, edtDepot, edtGlisserMarquer |
| `edtReglagePoser` | nom,valeur | 359 o | (sans commentaire) affiche/emploie : « état d · Réglages de l\u2019emploi du temps » | edtPeindrePanneau, edtRappelPlusTard |
| `edtReplacerHeure` | nomClasse,cle,cible | 1524 o | (sans commentaire) affiche/emploie : « +escapeHtml(edtP[1])       + ·        +escapeHtml(nomClasse)+ » | edtRappelAReplacerHtml |
| `edtReportees` | H,choix | 424 o | ㊲ (C16, mandat de la fin d'heure §3.4) : | dr_reactApresCloture, dr_reactivationConstruire |
| `edtReprend` | e,E,decDe,finieDe,h | 394 o | (sans commentaire) affiche/emploie : « )return false;   if(e.role=== » | edtAReprendre, ordreHeureCalc0, ouvrirOuverture |
| `edtRienDePret` | c | 435 o | (sans commentaire) affiche/emploie : « Aucune séance prête pour la  · ); return; }   atModaleChoix( » | edtLancer, edtPeindreModale |
| `edtSaisirDateAnnee` | edtChamp,edtValeur,edtInput | 795 o | (sans commentaire ni indice) | edtBlocDatesAnnee |
| `edtSansSeance` | cle | 1210 o | (sans commentaire) affiche/emploie : « ,pose:Date.now()},        · il soit — symétrique de l » — touche #edt-cat, #edt-prec | edtBlocBanaliser |
| `edtSeanceDeTrace` | nomClasse,iso,creneau | 620 o | (sans commentaire ni indice) | edtProjeter |
| `edtSeanceDerniere` | seance | 656 o | la séance est-elle la dernière de son chapitre (hors sommaire, dans l'ordre de l'Atelier, `atSeances`) — la règle de `dr_invDerniere`, pour toute séance | edtTrameRangee |
| `edtSeanceEtat` | seance,nomClasse | 1735 o | ㊲ (C16) : | edtAutresSeances, edtProjeter, edtSeanceJouee |
| `edtSeanceJouee` | seance,nomClasse | 497 o | (sans commentaire) affiche/emploie : « heure 2/3 n » | dr_ouvTerminee, edtChapitreEnCours, edtFileDAttente, edtFileDuChapitre |
| `edtSeancePour` | se,nomClasse | 186 o | E1 (§12.35-1, dette 13 · 67) : UNE SÉANCE RÉSERVÉE À UNE OU PLUSIEURS CLASSES — `classes` : la liste des clés qui la jouent ; absente ou vide = toutes les classes du niveau. | _pubCtrl, _visiblePourSession, dr_ouvSeances, dr_sourceSeance (+3) |
| `edtSeancesDeTrace` | nomClasse,iso,creneau | 1124 o | C16 mandat V : TOUTES les séances jouées sur une même case (la séance 1, puis la suivante dans cette heure), dans l'ordre du jeu (le début réel de chaque trace) | dr_creneauAvantLire, dr_creneauParts, dr_edtReprendre, edtProjeter |
| `edtSectionPanneau` | edtQuoi | 596 o | LA PORTE ② : LE PANNEAU PROF | _blocBrevet, _renderProfSection |
| `edtSemaineDe` | iso | 181 o | [⑨b] CE QUE CHAQUE DESTINATION PORTE POUR ÊTRE CHERCHÉE : son mois, son numéro de semaine et sa lettre A/B. | edtOptionsOu |
| `edtSemaineLettre` | iso | 194 o | La lettre NE SE DÉDUIT JAMAIS d'une parité : le numéro de semaine repart à 1 au 1er janvier et 2026 compte 53 semaines ISO — la parité s'y retourne. On lit la table du calendrier, ligne à ligne. | edtCasesDuJour, edtPeindreSemaine |
| `edtSlugEleve` | nom | 131 o | (sans commentaire ni indice) | dr_apSlug, edtAppelBoutonsHtml, edtAppelDuPilote, edtAppelGeste (+1) |
| `edtSortirJson` | objet | 1617 o | sortir l'état réel d'un objet, pour relire, archiver, ou le donner à une IA | edtPeindrePanneau |
| `edtSurClos` | seance,nomClasse | 421 o | CE (C17) : le N que le pilote a écrit (`sur`) à la dernière heure close de cette classe pour cette séance — 0 sans heure close ou sans `sur` (un paquet ancien) | edtHeuresPour |
| `edtTempsUtile` | creneau | 168 o | (sans commentaire ni indice) | edtHeuresClasse, edtHeuresPour, edtPeindrePanneau |
| `edtTeteHtml` | mode,titre | 1332 o | (sans commentaire) affiche/emploie : « <div class= ·     +(mode=== » | edtPeindreAnnee, edtPeindreCalendrier, edtPeindreMois, edtPeindreSemaine |
| `edtTotauxPerdues` | — | 522 o | le total, par classe : ce que l'année a coûté jusqu'ici | edtPeindreCalendrier |
| `edtToucheEchap` | ev | 355 o | (sans commentaire) touche #edt-ecran, #edt-question | — |
| `edtToutesLesCases` | — | 102 o | (sans commentaire ni indice) | edtApparierNom, edtEtiquettesOrphelines, edtNomsDeGrille, edtOuvrir (+1) |
| `edtTraceDe` | seance,nomClasse,iso,creneau | 327 o | (sans commentaire ni indice) | edtChercherTrace |
| `edtTraceExiste` | nomClasse,iso,creneau | 55 o | [⑨b] LA TRACE D'UNE HEURE — le seul critère qui interdit de la déplacer. Relue à chaque appel : une trace supprimée rend l'heure déplaçable aussitôt. | edtGlisserDebut |
| `edtTrameRangee` | seance,ecrans | 1116 o | C16 mandat AJ2 : la trame comme le site la range pour la découper (`dr_normaliserTrame`) — pas de réactivation ; | edtHeuresClasse, edtHeuresPour |
| `edtTroisIssues` | cleSource,dst | 862 o | [⑥a] LES TROIS ISSUES. Paul ne reçoit plus un refus : il reçoit le prix, puis il choisit. Échanger ne coûte rien à personne ; | edtChoisirOu, edtDepot |
| `edtValeurCritere` | el,champ | 188 o | (sans commentaire ni indice) | edtAmorce, edtApparier, edtChangementsDe |
| `edtValiderCalendrier` | o | 1103 o | (sans commentaire) affiche/emploie : « Le texte collé n\u2019est pas un objet. · );     else if(s.lettre!== » | — |
| `edtValiderCreneaux` | o | 649 o | LES VALIDATEURS — un refus est toujours NOMMÉ, jamais silencieux | edtValiderGrilleComplete |
| `edtValiderDatesAnnee` | debut,fin | 1258 o | [⑥] LES TROIS REFUS, nommés et chiffrés. | edtPoserDateAnnee |
| `edtValiderDepot` | quoi,cleSource,iso | 576 o | (sans commentaire) affiche/emploie : « ;   var effet=(document.getElementById( · )··{}).value··iso;   edtFermerQuestion();   if(quoi=== » — touche #edt-q-creneau, #edt-q-effet | edtPoserQuestionDepot |
| `edtValiderGrille` | o | 1864 o | (sans commentaire) affiche/emploie : « Le texte collé n\u2019est pas un objet. · Il manque « creneaux » : la liste des cases de la grille. » | edtValiderGrilleComplete |
| `edtValiderGrilleComplete` | o | 232 o | la grille apporte TROIS objets : les cases, les horaires, les périodes | — |
| `edtValiderPeriodes` | l,ou | 1132 o | (sans commentaire) affiche/emploie : « ];   var noms={};   l.forEach(function(p,i){     var d= · ;     if(!p··!String(p.nom·· » | edtPeriodesEcrire, edtValiderGrilleComplete |
| `edtValiderVersions` | l | 920 o | LES VERSIONS : écrire, valider, journaliser | edtEcrireGrille |
| `edtVerifierCoherence` | depuis,jours | 1069 o | [⑥④] AUCUN TÉLESCOPAGE — vérifié, jamais supposé. Rend la LISTE des télescopages trouvés sur une période : | — |
| `edtVersionAjouter` | debut,libelle | 511 o | (sans commentaire) affiche/emploie : « nouvelle version · version créée \u2014  » | edtVersionAjouterGeste |
| `edtVersionAjouterGeste` | — | 447 o | (sans commentaire) affiche/emploie : « ,fn:function(){}},        {lib: · ,prim:true,fn:function(){ edtVersionAjouter(d, » | edtPeindrePanneau |
| `edtVersionPoser` | debut,champ,valeur | 406 o | (sans commentaire ni indice) | edtPeindrePanneau |
| `edtVersionSupprimer` | debut | 443 o | (sans commentaire) affiche/emploie : « version retirée » | edtPeindrePanneau |
| `edtVersions` | — | 482 o | [⑧a] la déclaration de `edtDebutAnnee` qui se trouvait ici était MORTE : une seconde, en L18734, l'écrasait au chargement. | edtBandeauHtml, edtGrilleA, edtPeindrePanneau, edtToutesLesCases |
| `edtVifDeja` | — | 236 o | l'emploi du temps est-il déjà lu dans cette page, dans ce monde (vrai hub ou mode test), avec les chapitres de chaque classe de la grille ? | edtOuvrir |
| `edtVifDuCours` | c | 297 o | la trace de l'heure qu'annonce `/site/cours_actif` | edtVifSuivre, edtVifVoulues |
| `edtVifEffectif` | H | 601 o | ce que l'emploi du temps doit croire de `H` : le hub, sauf ce que cette page vient de faire et que le hub n'a pas encore suivi | edtVifIci, edtVifReappliquer, edtVifRecu |
| `edtVifIci` | H,etat | 166 o | une heure lancée, close ou annulée DANS CETTE PAGE (dr-classe.js : `dr_joueeIci`, `dr_joueeOublier`) | dr_joueeIci, dr_joueeOublier |
| `edtVifOu` | H,creer | 712 o | la trace `H` dans `EDT_CHAP` : {b: le paquet de la classe (créé si `creer`), k: la clé de l'heure} ou null (niveau, chapitre ou séance pas lus) | edtVifPoser |
| `edtVifPeindreGarde` | — | 289 o | (sans commentaire) touche #edt-modale | edtOuvrir, edtVifRepeindre |
| `edtVifPoser` | H,v | 483 o | poser dans `EDT_CHAP` ; rend vrai si la case change | edtVifIci, edtVifReappliquer, edtVifRecu |
| `edtVifReappliquer` | n | 221 o | après une relecture du niveau `n` : ce que les abonnements et cette page savent passe par-dessus | cnEdtFondre, edtChargerChapitres, edtOuvrir |
| `edtVifRecu` | H,v | 270 o | le hub dit `v` de la trace `H` (null : pas de trace) | edtVifSuivre |
| `edtVifRepeindre` | — | 164 o | la semaine redessinée (une fois, même si plusieurs traces arrivent ensemble) ; la fenêtre ouverte et la saisie en cours restent | cnEdtFondre, edtVifIci, edtVifRecu |
| `edtVifSig` | t | 125 o | ce qui, d'une trace, se voit dans la case (jouée, close, n diapos, reportées, séance faite, heure n) | edtVifPoser |
| `edtVifSuivre` | — | 849 o | (sans commentaire) hub /site/cours_actif | edtFermer, edtOuvrir, edtVifIci, edtVifRecu |
| `edtVifTest` | — | 86 o | (sans commentaire ni indice) | cnEdtTemoin, edtVifSuivre |
| `edtVifTourneIci` | H | 127 o | l'heure tourne dans cette page (le hub n'a peut-être pas encore sa trace) | edtVifEffectif |
| `edtVifVisible` | — | 87 o | (sans commentaire) touche #edt-ecran | cnEdtTemoin, edtOuvrir, edtVifRepeindre, edtVifSuivre |
| `edtVifVoulues` | — | 1087 o | les heures à suivre : celles qui peuvent encore changer, tant que l'emploi du temps est à l'écran | edtVifSuivre |
| `edtVue` | mode | 36 o | (sans commentaire ni indice) | edtTeteHtml |


## PONT DÉROULÉ — cadre, adaptateur, trame, identités, trace

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `_drBaseHeure` | — | 266 o | (sans commentaire ni indice) | — |
| `_drBaseHeureDe` | c,ts | 264 o | (sans commentaire ni indice) | _drHeureCloseAu, dr_cloreHeureRestee |
| `_drCleHeure` | — | 480 o | (sans commentaire) affiche/emploie : « exige : \u00ab le d\u00e9roul\u00e9 de      l » | _drBaseHeure |
| `_drCleHeureDe` | c,ts | 529 o | hors emploi du temps : le cr\u00e9neau reste ce qu'il est | _drBaseHeureDe, _drCleHeure, dr_cheminH, dr_heurePoser (+6) |
| `_drCloreHeureRestee` | slugNeuf,nomNeuf | 42 o | (sans commentaire ni indice) | — |
| `_drCopieAuto` | — | 19 o | [classe · copie au fil de l'eau] atDrEnrAuto protège la préparation (« en classe, rien ne remonte ») — mais LA COPIE de la classe doit, elle, suivre chaque geste : | — |
| `_drCoursActifEffacerSi` | sig | 32 o | `cours_actif` CESSE D'\u00caTRE UNE SECONDE SOURCE : il ne peut \u00eatre que le REFLET de la trace ouverte. Toute cl\u00f4ture le retire \u2014 mais SEULEMENT s'il d\u00e9signe encore l'heure close : | — |
| `_drCreneauDe` | c | 246 o | [LOT C3a \u2460] LE CR\u00c9NEAU ET LA CL\u00c9 D'UNE HEURE \u2014 UNE SEULE FABRIQUE, pour `AT_DR_COURS` comme pour le pointeur `cours_actif` lu au hub. | _drCleHeureDe, _drCreneauHeure |
| `_drCreneauHeure` | — | 37 o | [E2] par dr_lire : le mode test lit sa copie | — |
| `_drEidDuRang` | n,ecrans | 391 o | l'identité D'USAGE d'un rang : celle du PÈRE si le rang désigne un fils du zoom. | — |
| `_drEidNeuf` | — | 77 o | [LOT C2 ①] L'IDENTITÉ DES ÉCRANS — le principe du 08/08 enfin étendu « chaque bloc porte un identifiant propre ; | _drIdentifierEcrans |
| `_drEmpreinteTrame` | ecrans | 325 o | [LOT A ③] L'EMPREINTE DE TRAME — le jeton disait le LIEU, jamais le CONTENU (level·chnum·snum·classe·joué) : | — |
| `_drHeureCloseAu` | c,cb | 149 o | LA TRACE FAIT FOI : une heure close ne se reprend plus, par aucun chemin. | dr_sesBandeau, dr_sesTenant, dr_tcRejoindre, sesReprendre (+1) |
| `_drIdentifierEcrans` | ecrans | 275 o | (sans commentaire) affiche/emploie : « a JAMAIS d » | atDrJouer, atP2DerouleNormalise, dr_syncComparer, dr_trameDe |
| `_drInitialesDe` | nom | 255 o | [reléve-en-dur · les trois branchements] la maquette n'a plus le dernier mot : | — |
| `_drPaquetHeure` | clos | 32 o | le paquet de l'heure — EXACTEMENT celui que composait atVecuEcrire, extrait pour être poussé au fil de l'eau comme à la clôture. Rien n'y est inventé. | — |
| `_drPrenomsDeLaClasse` | slug | 700 o | NOM Prénom → P+N ? non : prénom d'abord au moteur | — |
| `_drRangDeLEid` | eid,ecrans | 241 o | le rang LOCAL d'une identité — chaque appareil a le sien, et c'est tout l'objet du lot. | dr_tabMontrer |
| `_drRangPere` | n,ecrans | 253 o | le rang du PÈRE : le vécu, la participation et les décisions s'y ancrent toujours. | — |
| `_drSignatureCours` | c | 100 o | la SIGNATURE d'une heure : ce qui la distingue de toute autre. Elle sert au compare-et-efface du pointeur (\u2460) et \u00e0 la banni\u00e8re (\u2461). | dr_annulerHeure, dr_cloreHeureRestee, dr_coursActifEffacerSi, dr_heurePartie (+7) |
| `_drTraceAuto` | — | 19 o | [LOT C1 \u2461] LA TRACE S'\u00c9CRIT AU FIL — sur le m\u00e9canisme de `_drCopieAuto` : m\u00eame d\u00e9bounce de 900 ms, m\u00eame fonction d'\u00e9criture, m\u00eame chemin de base. | — |
| `_drTraceReprendre` | — | 24 o | la RELANCE dans le m\u00eame cr\u00e9neau REPREND la trace en cours (patron du chrono accumul\u00e9 de worktrack, CADRAGE-TEMPS \u00a72) : | — |


## PONT DÉROULÉ — pilotage, lancement, clôture, reprise

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `atDrEnrConfirme` | ok | 407 o | [E2] | dr_syncEcrire |
| `atDrJouer` | classeSlug, classeNom | 3385 o | (sans commentaire) affiche/emploie : « heure de d\u00e9part, et      RIEN d · ici les `eid` ne      naissaient qu » — ECRIT au hub | dr_lancerNeuf |
| `atDrTrame` | snum | 266 o | (sans commentaire ni indice) | atDrJouer |


## SESSION — les trois appareils (pilote, tableau, téléphone)

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `sesArreter` | — | 62 o | [E2] par dr_ecrire (13 · 25) | sesCoursFermer |
| `sesBootTableau` | — | 386 o | LA VUE TABLEAU (?vue=tableau) — un terminal muet : elle PEINT, elle n'écrit JAMAIS | — |
| `sesChemins` | c | 294 o | (sans commentaire) hub /site/cours_actif | — |
| `sesCoursEcrire` | — | 21 o | CÔTÉ PILOTE — le cours annoncé, la scène émise, les gestes des autres appliqués | — |
| `sesCoursFermer` | — | 35 o | [E2] par dr_ecrire (13 · 25) ; la scène neuve est celle d'E3 | — |
| `sesIncident` | ou,err | 669 o | [LOT A ②] LA CEINTURE — un échec se DIT, il ne s'avale pas Le 24/08, un défaut de données a rendu le pilotage muet en pleine classe : l'exception était absorbée par les try/catch, zéro erreur remontée. | — |
| `sesOuvrirTableau` | — | 30 o | [LOT B \u2461] LE CHEMIN D'ACC\u00c8S AU TABLEAU \u2014 au patron d'evaluation-qcm La page autonome `?vue=tableau` ne change pas : | — |
| `sesReprendre` | — | 1910 o | (sans commentaire) affiche/emploie : « HEURE ENTIÈRE à l · &&typeof dr_sesReprendreEssai=== » — hub /site/cours_actif | sesReprisePeindre |
| `sesRepriseDecaler` | — | 1552 o | [E2] §12.28-3 (d), garde L d'E3 : le bandeau ne recouvre rien — tout ce qui est fixe ou collant en haut de l'écran (le bouton du panneau prof, l'en-tête du niveau, les écrans pleins : | sesReprisePeindre |
| `sesReprisePeindre` | c | 1564 o | (sans commentaire) affiche/emploie : « Heure en cours avec les <b> · ;   /* C16 (㉞) : ce qui joue, en clair (l » — touche #ses-reprise, #ses-reprise-oui, #ses-reprise-txt | dr_ongletEntendre, dr_sesBandeau, sesReprisePoser |
| `sesReprisePoser` | — | 2044 o | (sans commentaire) affiche/emploie : « AUCUN onglet de ce navigateur ne tient l · onglet de l » — hub /site/cours_actif | — |
| `sesRepriseRemettre` | — | 257 o | (sans commentaire ni indice) | sesRepriseRetirer |
| `sesRepriseRetirer` | — | 191 o | [LOT C3a \u2461] LA BANNI\u00c8RE V\u00c9RIFIE \u00c0 CHAQUE PASSAGE, et DISPARA\u00ceT D'ELLE-M\u00caME d\u00e8s que l'heure qu'elle propose n'est plus ouverte. | dr_ongletEntendre, dr_sesArreterTenant, dr_sesBandeau, dr_sesReprendreTenant (+3) |
| `sesTabChercherCours` | — | 604 o | (sans commentaire) hub /site/cours_actif | dr_tabDemarrer, dr_tabRetourAttente |
| `sesTabCle` | c | 108 o | [LOT B \u2462] LE TABLEAU SURVIT \u2014 il TIENT, puis il REPREND La demande de Paul (v\u00e9rifi\u00e9e, et longtemps prise \u00e0 l'envers) : | dr_tabPointeur, sesTabChercherCours, sesTabVeillePointeur |
| `sesTabPoll` | — | 19 o | la composition du mur : on repart TOUJOURS du père recollé, on pose le dévoilement, on laisse le moteur scinder à sa boîte, puis on va au bon morceau. | — |
| `sesTabVeillePointeur` | — | 859 o | E1 (§12.41) : une répétition n'est jamais « le même cours » qu'une heure lancée | dr_tabMonter |


## SOCLE — hub, écriture, lecture

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `mjpcAttendreEnLigne` | url,cb | 250 o | le fichier répond-il ? GitHub Pages le sert environ une minute après le dépôt : on regarde toutes les 10 s, trois minutes au plus | dr_brancherDepotImage |
| `mjpcBandeauEl` | — | 183 o | (sans commentaire) touche #mjpc-echecs-bandeau | mjpcRendreBandeau, mjpcSucces |
| `mjpcBasculerDetail` | — | 124 o | (sans commentaire) touche #mjpc-echecs-detail | mjpcRendreBandeau |
| `mjpcChargerOutils` | base,cb | 565 o | La source : ce que les apps DÉCLARENT, publié au hub par publierManifeste. Rien n'est inventé : une app absente du hub n'apparaît pas, une app sans usage apparaît en le disant. | atChargerOutils |
| `mjpcChiffrer` | cle,texte | 201 o | Chiffre un texte. → Promise<"v1."+b64(iv)+"."+b64(chiffré)> — IV aléatoire par appel. | _elfChif, _putCode, eliChiffrerEnAttente, eliEcrire (+2) |
| `mjpcCryptoDispo` | — | 84 o | (sans commentaire ni indice) | _secuVerifCodeEleveSite, doLogin, secuBoot, secuEncartHtml (+1) |
| `mjpcDechiffrer` | cle,paquet | 280 o | Déchiffre un paquet "v1.iv.ct". → Promise<texte> — REJETTE si la clé est fausse (AES-GCM est authentifié : c'est ce qui rend le canari fiable) ou le paquet corrompu. | _allCodesTaken, _elfDech, _printCodesClasse, eliOpsRetrait (+4) |
| `mjpcDeleteJson` | url,ou,onAccepte | 259 o | (sans commentaire ni indice) | atChapPartir, atSeancePartir, deleteClass, deleteImageInGallery (+2) |
| `mjpcDeposerEnLigne` | fichiers,niveau | 988 o | (sans commentaire) affiche/emploie : « Aucun fichier reçu. » | dr_brancherDepotImage, uploadFileForChapterItem, uploadFileForNewItem |
| `mjpcDepotB64` | blob | 279 o | (sans commentaire) affiche/emploie : « );}; r.onerror=function(){rej(new Error( » | mjpcDeposerEnLigne |
| `mjpcDepotLire` | blob,n | 291 o | (sans commentaire ni indice) | mjpcDepotVerifier |
| `mjpcDepotReduire` | blob,type | 756 o | l'image réduite avant l'envoi : 1920 px de large au plus (le même rendu au tableau) ; un GIF reste tel quel (il peut être animé) | mjpcDeposerEnLigne |
| `mjpcDepotType` | octets | 445 o | (sans commentaire) affiche/emploie : « ;   if(b.length>=8&&b[0]===0x89&&s(1,3)=== · )return  » | mjpcDepotVerifier |
| `mjpcDepotVerifier` | f | 453 o | la vérification d'avant l'envoi : le type par les premiers octets, 25 Mo au plus, internet, le relais posé | mjpcDeposerEnLigne |
| `mjpcDeriverCle` | secret | 346 o | Dérive la clé AES-GCM 256 du secret saisi. → Promise<CryptoKey> | secuValiderSecret |
| `mjpcEcrireRest` | url,options,cb | 2269 o | Le classeur d'issues pour le transport REST (fetch) — la SEULE source de vérité : | _siteDelete, _sitePut, dr_enchLancer, dr_filePomper (+8) |
| `mjpcEmpreinte` | texte,selHex | 352 o | Empreinte d'un texte : PBKDF2-SHA-256, sel PAR ENTRÉE, 32 octets hex. → Promise<hex> Vérifiable par toute app (le sel est lisible) SANS la clé du coffre. | _cpConcordance, _cpFiche, _estCodeProf, _putCode (+4) |
| `mjpcFetchOk` | url,options | 1872 o | Le fetch à verdict pour les chaînes de promesses existantes : REJETTE sur refus (fetch ne le fait pas) et convertit la panne en message français. | _fbDeletePath, _fbPutPath, ensureEleveUuid |
| `mjpcHeure` | ts | 106 o | consultable console — le bloc DIAGNOSTIC (commentaire) reste intact | mjpcRendreBandeau, mjpcSucces |
| `mjpcInjecterAvecArchive` | opts,cb | 842 o | L'INJECTION : archive AVANT s'il y a quelque chose à remplacer, ABANDON si l'archive échoue, écriture ensuite, verdict rendu. Rien n'écrit sans que l'appelant ait confirmé. opts : | — |
| `mjpcLot` | ecritures,ou,onTousAcceptes,onEchecs | 809 o | LE LOT À VERDICTS — pour les gestes en plusieurs écritures (cascade de publication, LIER, upload multi-champs) : on attend TOUS les verdicts, l'écran ne parle qu'ensuite ; | _applyLinkEcrire, _applyPubCascade, _deleteEleveCls, _swapOrdre (+7) |
| `mjpcManifesteAJour` | publie,versionSocle,app,manifeste,purge | 676 o | [C5-M16a] ④ `purge` entre dans la comparaison (4e argument, optionnel : aucun appelant existant n'est cassé). | fichesMajUne |
| `mjpcPromptAvecPresentation` | texte,options | 216 o | Le texte d'un prompt, précédé de la présentation. Un seul point d'entrée pour les neuf apps et le site : la pièce ne se recopie nulle part. | atPromptTexte |
| `mjpcPromptCharger` | base,app,produit,defauts,cb | 513 o | (sans commentaire) affiche/emploie : « ;     var fini=function(v){       res[piece]=(typeof v=== » | — |
| `mjpcPromptChemin` | app,produit,piece | 75 o | La persistance : chemin par app ET par produit, défaut en dur qui fait foi si la base est muette. Lecture REST (le mode test de l'app la court-circuite si elle en a un). | mjpcPromptCharger, mjpcPromptEnregistrer |
| `mjpcPromptComposer` | pieces | 631 o | L'assemblage à la volée. pieces : {directives, vocabulaire, format, donnees:{JETON:valeur}} Les jetons {{NOM}} sont remplacés en dernier, dans le texte entier. | — |
| `mjpcPromptEnregistrer` | base,app,produit,piece,texte,cb | 398 o | L'écriture passe par les verdicts du socle (§9) : trois issues, jamais un succès supposé. | — |
| `mjpcPromptOutils` | entrees | 1260 o | (sans commentaire) affiche/emploie : « );       return;     }     var l= · +e.usage;     if(e.quandPas)l+= » | mjpcPromptPresentation |
| `mjpcPromptPresentation` | options | 169 o | La pièce assemblée. NE MODIFIE JAMAIS le texte persisté d'un prompt : elle se place devant, à la composition. | mjpcPromptAvecPresentation, mjpcPromptComposer |
| `mjpcPromptVocabulaire` | source, options | 1152 o | Le vocabulaire, GÉNÉRÉ depuis une source fournie par l'app (jamais écrit à la main). source : { id: { libelle, champs:[{k,l,kind}], reserve, groupe, note } } options : | chVocabulaireCompetences, chVocabulaireEntrees, chVocabulaireTaxo, chVocabulaireTypes |
| `mjpcPutJson` | url,valeur,ou,onAccepte | 332 o | L'ÉCRITURE NOMMÉE — le geste commun de toutes les écritures REST du site. ou : libellé français du geste (pour le bandeau) onAccepte : | _importEleves, _putCode, addChapter, addSeance (+19) |
| `mjpcRelais` | paquet | 1843 o | la petite fenêtre du relais : elle dit « prêt », reçoit le paquet, répond « fait » (ou une erreur en clair) ; le site la ferme | mjpcDeposerEnLigne |
| `mjpcRendreBandeau` | — | 1748 o | (sans commentaire) affiche/emploie : « ;return;}   b.style.display= · ;     }else{       h= » | dr_enchLancer, dr_enrFin, dr_sonneRenvoyer, mjpcSignalerIssue (+1) |
| `mjpcSelAleatoire` | — | 66 o | Sel aléatoire d'empreinte (16 octets, hex) — un par entrée, stocké à côté d'elle. | _cpFiche, _putCode, secuMigrerCodes |
| `mjpcSignalerIssue` | issue,contexte | 288 o | Signaler une issue non acceptée. contexte = { ou: libellé français du geste, retenter: function·null } | _secuPurgerClair, dr_enchLancer, dr_filePomper, dr_hlRendre (+7) |
| `mjpcSucces` | — | 469 o | (sans commentaire) affiche/emploie : « ;   b.innerHTML= » | dr_enchLancer, dr_filePomper, dr_paquetPatch, mjpcDeleteJson (+2) |
| `mjpcToutRetenter` | — | 133 o | Ré-émission PONCTUELLE : chaque écriture rejouée avec sa valeur courante. | mjpcRendreBandeau |
| `mjpcValidation` | max | 697 o | LA VALIDATION — un accumulateur. Les refus s'ADDITIONNENT, chacun CITE l'élément fautif et dit QUOI CORRIGER. (validateChapter et validateItems s'arrêtent au premier ; | chValiderChapitre, chValiderDeclaration |
| `mjpcVerdictOk` | issue | 57 o | Le verdict, lu d'UNE façon partout : accepté, ou pas. | mjpcInjecterAvecArchive, mjpcPromptEnregistrer |


## SÉCURITÉ — coffre, clé, empreintes (M-SÉCU) — corps à ne jamais modifier

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `secuBoot` | — | 564 o | restauration au chargement : la clé mémorisée revient SANS ressaisie | — |
| `secuCodeAffiche` | nom | 1245 o | le code affiché : déchiffré prioritaire, repli clair (pré-migration), masqué sans clé | _profSectionEleves |
| `secuCodeProfOuvrir` | — | 56 o | M-SÉCU-4 — CHANGER LE CODE PROFESSEUR. L'écran qui rend la rotation possible. Derrière la clé (secuExigeCle). Trois gestes nommés : ajouter, retirer, remplacer. GARANTIE : | secuEncartHtml |
| `secuCpAjouter` | — | 1357 o | (sans commentaire) affiche/emploie : « ,false);return;}             _cpMsg( · +new Date().toLocaleDateString( » — touche #cp-c1, #cp-c2 | _profSectionCodeProf |
| `secuCpInfo` | — | 744 o | (sans commentaire) affiche/emploie : « Code professeur · <div class= » | _profSectionCodeProf |
| `secuCpRafraichir` | — | 656 o | (sans commentaire) affiche/emploie : « ;return;}     var h= ·  actif » — touche #cp-etat | secuCpAjouter, secuCpRemplacer, secuCpRetirer |
| `secuCpRemplacer` | — | 2780 o | (sans commentaire) affiche/emploie : « Remplacer tout par ce code · <div class= » — touche #cp-c1, #cp-c2 | _profSectionCodeProf |
| `secuCpRetirer` | sel | 1703 o | (sans commentaire) affiche/emploie : « ,false);secuCpRafraichir();return;}     _showConsoleModal( · ,       [{label: » | secuCpRafraichir |
| `secuDechiffrerCache` | cb | 501 o | le cache des déchiffrés : rendu synchrone, chaîne prouvée à chaque affichage | _profSectionEleves |
| `secuEcrire` | chemin,valeur | 108 o | (sans commentaire ni indice) | _corbChapRangerExec, _cpArchive, _edLierEcrire, _itemDeposeEcrire (+29) |
| `secuEcrireCanari` | cle | 284 o | (sans commentaire) affiche/emploie : « Pose du t\u00e9moin de cl\u00e9 » | secuBoot, secuPoserCle |
| `secuEncartHtml` | — | 2019 o | l'encart de l'écran Élèves & codes | _profSectionEleves, secuMajEncart |
| `secuEnregistrerAppareil` | — | 238 o | fiches d'appareils : que Paul sache ce qu'il a laissé derrière lui | doLogin, secuPoserCle |
| `secuExigeCle` | — | 504 o | la garde des gestes qui écrivent un code : cohérence chiffre/clair (Q5) | _printCodesClasse, _putCode, _resetAllCodesClasse, secuCodeProfOuvrir (+4) |
| `secuFinMigration` | verdicts,dejaFaits,vestiges | 846 o | (sans commentaire) affiche/emploie : «  ancienne ·  ignor\u00e9e » | secuMigrerCodes |
| `secuIdAppareil` | — | 169 o | (sans commentaire ni indice) | secuEnregistrerAppareil, secuOublier, secuVoirAppareils |
| `secuInfo` | — | 610 o | (sans commentaire) affiche/emploie : « La cl\u00e9 de chiffrement · <div class= » | secuEncartHtml |
| `secuLS` | k,v | 156 o | consultable en console — le bloc DIAGNOSTIC commenté renvoie ici | doLogin, secuBoot, secuIdAppareil, secuOublier (+1) |
| `secuLire` | chemin | 76 o | _siteGet promisifié localement (signature cb conservée au socle du site) | _cpLireFiches, _estCodeProf, chAfficherInventaire, chAlerteGraphies (+15) |
| `secuMajEncart` | — | 154 o | (sans commentaire) touche #secu-encart | secuFinMigration, secuMigrerCodes |
| `secuMigrerCodes` | manuel | 1616 o | la migration : 120 codes préparés, dénombrés avant, verdicts TOUS collectés | secuEncartHtml, secuPoserCle |
| `secuNomAppareil` | — | 351 o | (sans commentaire) affiche/emploie : « ;var os=/Windows/.test(ua)? » | secuEnregistrerAppareil |
| `secuOublier` | — | 662 o | oubli local : les codes redeviennent illisibles ICI | secuEncartHtml |
| `secuPatchCode` | k,objet,cb | 452 o | PATCH fusionnant sur /codes/<k> — routé magasin en mode test (le PATCH y fusionne) | _secuPurgerClair, secuMigrerCodes |
| `secuPoserCle` | — | 2134 o | pose de la clé depuis l'encart (première fois ou nouvel appareil) | secuEncartHtml |
| `secuPoserEmpreintesProf` | — | 235 o | M-SÉCU-3 : plus de source claire pour les poser — CONSTAT seulement. Si les empreintes manquent au hub, la porte ne s'ouvre plus que par la clé, et le professeur doit le savoir. | secuPoserCle |
| `secuRetirerClair` | — | 3084 o | M-SÉCU-3 — LE RETRAIT DU CLAIR. Un seul geste, explicite, jamais automatique. Séquence de Paul : promotion → déploiement → vérification → CE bouton. | secuEncartHtml |
| `secuValiderSecret` | secret | 534 o | validation d'un secret contre le canari — la SEULE voie vers l'affichage | doLogin, secuBoot, secuPoserCle |
| `secuVoirAppareils` | — | 1053 o | (sans commentaire) affiche/emploie : « ;var ids=Object.keys(v··{});     if(!ids.length)lignes= ·  <b>(cet appareil)</b> » | secuEncartHtml |


## ÉDITEUR — arborescence, publication, liaisons

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `ed2AjusterFeuilles` | — | 547 o | (sans commentaire) affiche/emploie : « .ed2-pdoc .ed2-fcadre » | atEditerChapitreRendre, ed2MajZone, ed2Mesurer |
| `ed2Aller` | item,depuis | 2214 o | (sans commentaire) affiche/emploie : « à elle, aucun curseur n · );   if(el)ed2Poser(item);   else el=document.querySelector( » | ctxEntreesItem, ctxEntreesSeance, ed2Sommaire, edIARetourChapitre |
| `ed2ChampFHtml` | ref,id,ch,vals,idx | 800 o | [LOT3] LES CHAMPS DE LA FEUILLE DANS LE PANNEAU Pour chaque item-feuille : une ligne par CASE COCHÉE qui porte des champs (data-champ="c-<id>" — la cible du clic de zone). | ed2PanneauFeuille |
| `ed2CharteScopee` | — | 400 o | (sans commentaire) affiche/emploie : « @media print{ · );if(p<0)return  » | atEditerChapitreRendre |
| `ed2Cle` | item,comp,rang | 42 o | [LOT4-①] LA CLÉ DU POINTAGE — unique, calculée par UNE fonction, portée par l'item ET le rang d'occurrence : | ed2ClicPapier, ed2PanneauFeuille |
| `ed2CleLire` | champ | 898 o | [LOT4d] LA LECTURE D'UNE CLÉ — l'unique lectrice (règle du mandat : une seule fonction sait lire une clé). Deux motifs : · 'c-<item>-<comp>-<rang>' → {item,comp,rang} : | ed2ClicChamp, ed2Selectionner, ed2ZoneDe |
| `ed2CleSe` | j | 17 o | (sans commentaire ni indice) | atEditerChapitreRendre, ed2SelectionnerSeance |
| `ed2ClicChamp` | champ | 878 o | (sans commentaire) affiche/emploie : « est le cas même de la dette (« le bloc d » | atEditerChapitreRendre, ed2PanneauFeuille |
| `ed2ClicDocument` | item,champ | 133 o | ③b clic dans le document → le point d'édition ; ③c clic sur un champ → la zone | ed2ClicPapier, ed2ClicTrou |
| `ed2ClicPapier` | ev,item | 629 o | (sans commentaire) affiche/emploie : « .f-contenu [data-c= » | ed2Papier |
| `ed2ClicTrou` | ev,item,j | 166 o | [LOT9-\u2460] le clic d'un TROU du papier : les boutons du cadre gardent leurs gestes (on les laisse passer) ; | ed2Papier |
| `ed2CoupeBasculer` | a,b | 207 o | (sans commentaire ni indice) | ed2Papier |
| `ed2CoupeCle` | a,b | 29 o | (sans commentaire ni indice) | ed2CoupeBasculer, ed2CoupeRetirer, ed2Papier |
| `ed2CoupeRetirer` | a,b,ev | 215 o | (sans commentaire ni indice) | ed2Papier |
| `ed2CoutFeuilles` | docs,mode | 36 o | (sans commentaire ni indice) | ed2Papier |
| `ed2Documents` | level,chnum | 2143 o | le fil des documents du chapitre, dans l'ordre : ce qui EXISTE et ce qui est ATTENDU | atEditerChapitreRendre, atSommaireNatifHtml, ctxEntreesSeance, ctxSommaireOuvrir (+4) |
| `ed2FeuilleHtml` | doc,ref | 277 o | [LOT3] le contenu d'une feuille — le document tel qu'il sortira, RENDU RÉUTILISÉ | ed2MajZone, ed2Papier |
| `ed2HauteurDoc` | d | 671 o | estimation de hauteur : PREMIER JET avant mesure (patron maquette) | ed2Pages |
| `ed2IdDe` | docs,j,k | 138 o | EX (\u00a712.65 (1)) : l'identit\u00e9 de la ligne (s\u00e9ance j, cl\u00e9 k) \u2014 la m\u00eame que celle d'ed2Documents | atEditerChapitreRendre, ctxEntreesSeance, edIARetourChapitre |
| `ed2Imprimer` | — | 506 o | (sans commentaire) affiche/emploie : « Ouvre une feuille du chapitre pour l’imprimer. · Imprimer <b> » | ed2Papier |
| `ed2ImprimerChapitre` | — | 1383 o | (sans commentaire) affiche/emploie : « <div class= · }});}catch(e){}   /* [PONT-D] */   });   ed2ImprimerHTML( » | ed2Imprimer |
| `ed2ImprimerHTML` | html | 221 o | (sans commentaire) affiche/emploie : « Autorise les fenêtres pop-up pour imprimer. » | ed2Imprimer, ed2ImprimerChapitre |
| `ed2MajZone` | ref,comp | 671 o | la MAJ CIBLÉE : seul le cadre de CETTE feuille est re-rendu (une même feuille déposée deux fois se met à jour partout), la zone touchée pulse. | ed2SetBlocFeuille, ed2SetValeurFeuille |
| `ed2Mesurer` | — | 595 o | (sans commentaire) affiche/emploie : « .ed2-fcadre .feuille » | ed2Repaginer |
| `ed2OuvrirOnglet` | — | 400 o | (sans commentaire) affiche/emploie : « Ouvre une feuille du chapitre. · Autorise les fenêtres pop-up. » | ed2Papier |
| `ed2PagModeLu` | — | 170 o | (sans commentaire ni indice) | ed2Pages, ed2Papier, ed2Repaginer |
| `ed2PagPoser` | mode | 119 o | (sans commentaire ni indice) | ed2Papier |
| `ed2PagSignature` | docs,mode | 132 o | (sans commentaire ni indice) | ed2Repaginer |
| `ed2Pages` | docs,mode | 1192 o | [LOT9-\u2461] la hauteur du titre de s\u00e9ance dans la page (border 2 + marges 18 + ligne ~18) | ed2CoutFeuilles, ed2PagSignature, ed2Papier |
| `ed2PanVers` | el | 842 o | [C5-ED2] ③b/③c LES DEUX SYNCHRONISATIONS. Paul : « chaque endroit où je clique doit me montrer EXACTEMENT le point d'édition », et « ça ne devrait s'éteindre que lorsque je quitte cette ligne » : | ctxEntreesSeance, ed2Selectionner, ed2SelectionnerChap, ed2SelectionnerSeance |
| `ed2PanneauFeuille` | k,ref | 2770 o | (sans commentaire) affiche/emploie : « ;   var cases=doc.cases··{},vals=doc.valeurs··{};   var h= · <div class= » | atEditerChapitreRendre |
| `ed2Papier` | level,chnum,docs | 11637 o | l'atelier papier rendu : des feuilles A4, le folio, les en-têtes de séance, les lignes de partage et les emplacements toujours proposables. | atEditerChapitreRendre |
| `ed2PapierVers` | el | 222 o | (sans commentaire ni indice) | ed2Selectionner, ed2SelectionnerChap, ed2SelectionnerSeance |
| `ed2Poser` | item | 719 o | [LOT9-\u2466] ed2Pile RETIR\u00c9E \u2014 colonne remplac\u00e9e par le papier ; preuve d'inatteignabilit\u00e9 au rapport (0 appel direct, 0 appel par cha\u00eene). | ed2Aller, ed2ClicChamp, ed2ClicDocument, ed2Suivre |
| `ed2Repaginer` | — | 333 o | la repagination MESURÉE : si la découpe réelle diffère de celle à l'écran, UN rendu (changement de données de mise en page) — garde anti-boucle par signature cible. | atEditerChapitreRendre, ed2SauverFeuille |
| `ed2SauverFeuille` | ref | 1871 o | (sans commentaire) affiche/emploie : « écrase plus une version plus récente : rien si rien n · +ref,doc).then(function(r){       if(!r.ok){atInfo( » | cnRouvrirChoix, ed2SetBlocFeuille, ed2SetValeurFeuille |
| `ed2Selectionner` | item,champ,depuis | 1876 o | (sans commentaire) affiche/emploie : « #ed2-pan [data-champ= · );   if(ligne){     ligne.classList.add( » | ed2Aller, ed2ClicChamp, ed2ClicDocument |
| `ed2SelectionnerChap` | champ,depuis | 901 o | [LOT9-\u2462] LES CHAMPS DU CHAPITRE SE S\u00c9LECTIONNENT AUSSI : la ligne du panneau s'allume et re\u00e7oit le focus ; au papier, la page de garde s'allume (elle est leur correspondance visible). | ed2ClicChamp, ed2Papier, ed2Selectionner |
| `ed2SelectionnerSeance` | j,depuis | 1417 o | le point d'édition : la ligne du panneau qui porte ce champ, mise en valeur, curseur dedans — et la zone du document allumée. La sélection RESTE. | atSomInjecterEcrans, ed2ClicChamp, ed2ClicTrou, ed2Papier (+2) |
| `ed2SetBlocFeuille` | ref,i,k,v | 300 o | (sans commentaire ni indice) | — |
| `ed2SetValeurFeuille` | ref,id,k,v | 287 o | (sans commentaire ni indice) | — |
| `ed2Sommaire` | level,chnum,docs | 1980 o | le sommaire : pastille teint\u00e9e par s\u00e9ance, point plein (existant) ou creux (attendu, gris\u00e9 italique), et l'avancement en t\u00eate. | atEditerChapitreRendre, atSommaireNatifHtml |
| `ed2Suivre` | — | 711 o | (sans commentaire) ECRIT au hub | — |
| `ed2Teinte` | rang | 64 o | (sans commentaire ni indice) | ed2Documents |
| `ed2ZoneDe` | item,champ | 369 o | [LOT4c-⑦] LA ZONE VISÉE PAR UNE CLÉ — depuis la clé lue par ed2CleLire, l'élément [data-c] DANS LE BON document. | ed2MajZone, ed2Selectionner |
| `edAjouterItem` | j | 231 o | (sans commentaire) affiche/emploie : « Nouvel item · Titre de l\u2019item : » | atEditerChapitreRendre, ed2Papier |
| `edAjouterSeance` | — | 420 o | (sans commentaire ni indice) | atEditerChapitreRendre, ed2Papier, ed2Sommaire |
| `edCreerFeuilleIci` | j | 2112 o | (sans commentaire) affiche/emploie : « Nouvelle feuille · Titre de la feuille : » | atEditerChapitreRendre, ed2Papier |
| `edDeplacerItem` | j,k,sens | 525 o | (sans commentaire ni indice) | atEditerChapitreRendre |
| `edDeplacerSeance` | j,sens | 468 o | CM (16/11) : quand l'item est parti — avant : 1,2 s après le clic, la confirmation encore ouverte | atEditerChapitreRendre |
| `edDeplacerVersSeance` | j,k | 890 o | (sans commentaire) affiche/emploie : « Le chapitre n’a pas d’autre séance. · <option value= » | atEditerChapitreRendre |
| `edDeplacerVersSeanceFaire` | j,k,jc | 1208 o | (sans commentaire) affiche/emploie : « +i;i++;}   var base= · ;   mjpcLot([     {url:FIREBASE_BASE+base+jc+ » — ECRIT au hub | edDeplacerVersSeance |
| `edDupliquerVers` | j,k | 1835 o | (sans commentaire) affiche/emploie : « <option value= · ;   }).join( » | atEditerChapitreRendre, ctxEntreesItem |
| `edEditerFeuille` | j,k | 863 o | [LOT9-\u2466] edBarreFil RETIR\u00c9E \u2014 barre retir\u00e9e sur d\u00e9cision de Paul (LOT4-\u2461) ; preuve d'inatteignabilit\u00e9 au rapport. | atEditerChapitreRendre, ctxEntreesItem, edOuvrirItem |
| `edEnvoiInfo` | cas | 973 o | [LOT7b-③] le « i » des états : une phrase par cas, là où ça se règle. | atEditerChapitreRendre |
| `edEnvoyerManquantes` | — | 1383 o | (sans commentaire) affiche/emploie : « </b> de ce chapitre  · sont en place mais n\u2019ont » | atEditerChapitreRendre |
| `edFeuilleDepots` | level,ref | 295 o | [LOT2-⑫] PRENDRE UNE FEUILLE EXISTANTE — le geste inverse de l'adressage depuis la feuille. Le cache LINK_ATELIER_DOCS est chargé à l'ENTRÉE de l'écran (LOT ①) : | atStatutFeuille, atSupprimerDoc, ctxEntreesItem, edPrendreFeuille |
| `edFeuillesDuChapitre` | level,chnum | 768 o | les feuilles du chapitre, dans l'ordre des séances puis des items (`ordre` fait foi) | — |
| `edFeuillesJamaisEnvoyees` | — | 405 o | [LOT7b-③] les feuilles du chapitre EN PLACE mais jamais envoyées. | atEditerChapitreRendre, edEnvoyerManquantes |
| `edFicheDuChapitre` | r,level,chnum,ch | 209 o | la fiche est-elle rangée dans ce chapitre ? l'identité d'abord, le rang seulement sans identité | edToutLierTri |
| `edFicheSansChapitre` | r | 67 o | (sans commentaire ni indice) | edToutLierTri |
| `edHeriterSeance` | doc,se | 452 o | (sans commentaire ni indice) | atIAInjecterAvecDestination, edCreerFeuilleIci, edIAdepuisTrou |
| `edIARetourChapitre` | — | 1485 o | [LOT4-⑤] la sortie du mode chapitre : même place (position de pile reprise) | atIAInjecterNeuve, atIARemplacerConfirme, atIARendre |
| `edIAdepuisTrou` | j,k | 3022 o | (sans commentaire) affiche/emploie : « Séance  · ,                       chapitreUid:c.ch.uid·· » | ed2Papier |
| `edInsererSeanceAvant` | j | 1511 o | [LOT2-⑥] INSÉRER UNE SÉANCE ICI — à une place choisie, AVANT la séance j. Distinct de « + Séance » (fin de liste) et de « + Feuille ici » (séance existante). Le SOCLE ordre fait tout : | ed2Papier, ed2Sommaire |
| `edLibellesTaxo` | ids | 178 o | [LOT2-⑨] L'HÉRITAGE — une feuille créée DANS une séance reçoit ses notions et compétences, PRÉ-REMPLIES et modifiables, jamais imposées : | edHeriterSeance |
| `edLierConfirme` | level,chnum,lignes,apres,silencieux | 1478 o | (sans commentaire) affiche/emploie : « \u00e9crire, et le      remplac\u00e9 est TRAC\u00c9 sur l · ;     }).join( » | edIAdepuisTrou, edPrendreFeuille, edToutLierFenetre |
| `edLigneAppli` | j,k | 357 o | EX (§12.65 (3)) : la garde des lignes d'application — une feuille de l'atelier ne remplit jamais une dictée, une réécriture… : | edIAdepuisTrou, edPrendreFeuille |
| `edMemeNom` | a,b | 161 o | deux noms sont « le même » : titre entier ou cœur (sans le préfixe de produit), après normalisation | edToutLierTri |
| `edMotsCommuns` | a,b | 207 o | des mots en commun (plus de deux lettres) : l'ordre des documents proposés, du plus proche au moins proche | edToutLierTri |
| `edNomProche` | a,b | 102 o | proches : l'un des noms contient l'autre (« Feuille de vocabulaire du chapitre 2 » / « … : Le Horla ») | edToutLierFenetre |
| `edOuvrirItem` | j,k | 511 o | (sans commentaire ni indice) | atEditerChapitreRendre |
| `edPrendreFeuille` | j,k | 2278 o | (sans commentaire) affiche/emploie : « Je relis les feuilles de l’atelier… · L’atelier ne contient encore aucune feuille. » | atEditerChapitreRendre, ed2Papier |
| `edProduitDeclare` | se | 69 o | [LOT2-⑧] ÉCRIRE AVEC UNE IA DEPUIS UN TROU — la feuille se crée ADRESSÉE (rattachement complet), hérite de la séance (⑨), se LIE à l'item attendu par les MÊMES écritures que « Lier par les titres » (e | edIAdepuisTrou |
| `edPublierClasse` | j,k,slug,btn | 230 o | (sans commentaire ni indice) | edPublierItem |
| `edPublierItem` | j,k | 2797 o | (sans commentaire) affiche/emploie : « écran seulement, jamais écrite */     atModaleChoix( · ).join(new Date().toLocaleDateString( » | atEditerChapitreRendre |
| `edRetourChapitre` | — | 177 o | (sans commentaire ni indice) | atRendreEditeur, cnFermerFeuille |
| `edSupprimerItem` | j,k | 359 o | CL : la liste coch\u00e9e de ses fiches, la corbeille ; Structure se redessine quand la s\u00e9ance est partie | atEditerChapitreRendre, ctxEntreesItem |
| `edSupprimerSeance` | j | 283 o | (sans commentaire) affiche/emploie : « annulation tombe */   deleteSeance(c.ec.level,c.ec.chnum,j, » | atEditerChapitreRendre, ctxEntreesSeance |
| `edTexte` | — | 542 o | (sans commentaire) affiche/emploie : « ; const rs = $( » | dr_echeanceChoisir, dr_finDecBrancher, ouvrirFin |
| `edTitreCoeur` | t | 466 o | le préfixe de produit (« Fiche notion — », « Prépa brevet : »…) est ignoré | edMemeNom |
| `edTitreNorm` | t | 449 o | (sans commentaire) affiche/emploie : « :t);   s=s.normalize?s.normalize( · );   s=s.replace(/[.,;:!?\u2026]/g, » | _chSouche, chAfficherInventaire, chFeuillesEtLiaisons, chTitreDouble (+4) |
| `edToutLier` | level,chnum | 246 o | le geste : les fiches de l'atelier relues à chaque clic (jamais une liste d'avant), puis la fenêtre | atEditerChapitreRendre |
| `edToutLierFenetre` | level,chnum | 6652 o | (sans commentaire) affiche/emploie : « <div class= · >Lier les fiches du chapitre «  » — touche #at-modale, #ed-tl-choix | edToutLier |
| `edToutLierTri` | level,chnum | 4239 o | LE TRI — rien n'est écrit ici. {titre, liees, seules:[{id,t,j,rang,item,itemT}], cartes:[…], total} | edToutLierFenetre |
| `edUndoCourt` | v | 130 o | (sans commentaire) affiche/emploie : « :v);   return t.length>40?(t.slice(0,40)+ » | edUndoJouer |
| `edUndoJouer` | — | 206 o | (sans commentaire) affiche/emploie : « R\u00e9tabli :  » | atEditerChapitreRendre |
| `edUndoMaj` | — | 176 o | (sans commentaire) affiche/emploie : « R\u00e9tablir  · Rien \u00e0 annuler pour l\u2019instant » — touche #ed-undo | edUndoJouer, edUndoPoser, edUndoVider |
| `edUndoPoser` | desc,anc,rejouer | 65 o | (sans commentaire ni indice) | atChampChapitre, atChampItem, atChampSeance |
| `edUndoVider` | — | 27 o | (sans commentaire ni indice) | edDeplacerVersSeanceFaire, edIAdepuisTrou, edInsererSeanceAvant, edPrendreFeuille (+3) |
| `editNoteSeance` | level,chnum,snum | 579 o | M12-② · Texte libre de s\u00e9ance (c\u00f4t\u00e9 prof), lu par l'\u00e9l\u00e8ve \u00e0 la place des documents. Formulation par d\u00e9faut SOUMISE au rapport, jamais d\u00e9cid\u00e9e. | renderSeance |
| `editTitle` | level,chnum,snum,itemId | 983 o | (sans commentaire) affiche/emploie : « ;}   else{currentTitle=d[chnum].title·· · ;}   _modalePrompt( » — ECRIT au hub | ctxEntreesItem, ctxEntreesSeance, renderChapterCard, renderItem (+1) |


## ÉDITEUR — les quatre onglets (Structure, Déroulé, Relecture, Papier)

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `atVuesAller` | v,depuisOnglet | 682 o | (sans commentaire) affiche/emploie : « avant la 96 */   if(atClasseEnCours()&&v!== · )return;   /* E1 (§12.28-3a) : l » | atSomColonneAtelier, atVuesBarreHtml, dr_adrRetomber, dr_enchRepetition (+7) |
| `atVuesBarreHtml` | — | 4405 o | (sans commentaire) affiche/emploie : « ]];   var ids={atelier: · autre */     defs=[[ » | atVuesMonter, atVuesPoser |
| `atVuesEdition` | — | 99 o | AX (C17, Paul 09/11 « 48 ok ») : l'atelier s'ouvre toujours sur l'édition — jamais sur le Pilotage (répétition) ni la Relecture retenus par l'onglet ; | atVuesRappeler, atelierOuvrir |
| `atVuesMarquer` | v | 748 o | E1 (§12.27-4) : « Fermer l’atelier » sur la rangée des onglets, à droite — la bande de 60 px au-dessus tombe quand la rangée existe | atVuesAller, dr_suivreBarre |
| `atVuesMonter` | — | 810 o | (sans commentaire) affiche/emploie : « \u00e9diteur vient d · ); cadre.className= » — touche #at-zone | atEditerChapitreRendre |
| `atVuesPoser` | v | 1360 o | (sans commentaire) affiche/emploie : « ;   if(typeof dr_parquer=== · <div class= » — touche #at-vues-zone, #at-zone | atSomAllerEcran, atVuesAller, atVuesMonter, ctxEntreesSeance (+3) |
| `atVuesRappeler` | — | 141 o | (sans commentaire ni indice) | — |
| `atVuesRetenir` | — | 66 o | fonctions | atVuesAller, atVuesEdition, dr_suivreBarre |


## ÉDITEUR — sommaire natif

| fonction | args | taille | ce qu'elle fait | appelée par |
|---|---|---|---|---|
| `atSomAllerEcran` | n,seance | 1020 o | (sans commentaire) affiche/emploie : « #at-arbre .ed2-som · #at-arbre .ed2-som » — touche #at-arbre | atSomEcransHtml, atSomPlier, ouvrirARegler |
| `atSomColonneAtelier` | html | 744 o | E4 (§12.36 (1)(2), A84) : la colonne de l'Atelier a trois niveaux — le chapitre, les séances, et sous la séance ouverte son réglage, ses heures, ses diapos. En haut, le titre du chapitre ; | atSomInjecterEcrans |
| `atSomEcransDe` | seance | 380 o | (sans commentaire ni indice) | atSomEcransHtml |
| `atSomEcransHtml` | seance | 999 o | (sans commentaire) affiche/emploie : « <div class= · Diapo  » | — |
| `atSomInjecterEcrans` | html | 1916 o | (sans commentaire) affiche/emploie : « <div class= · <div class= » | atSommaireNatifHtml |
| `atSomOuverte` | seance | 575 o | (sans commentaire ni indice) | atSomInjecterEcrans, atSomPlier |
| `atSomPlier` | seance | 530 o | (sans commentaire ni indice) | atSomInjecterEcrans |
| `atSomRafraichir` | — | 465 o | (sans commentaire) touche #at-arbre | atSomPlier, chsRedessiner |
| `atSomSuivreCourant` | — | 1209 o | (sans commentaire) affiche/emploie : « );   for(var k=0;k<lst.length;k++){ lst[k].classList.toggle( · est pas repris) */   var cle=String(ATVUES.snum)+ » — touche #at-arbre | — |
| `atSommaireNatifHtml` | — | 467 o | (sans commentaire) affiche/emploie : « <div class= · <div class= » | atSomRafraichir, atVuesPoser |
## Ajout du 02/12/2026 — les mots du cours (MJPC 9.14.0-72, C17-QCM, section Taxonomie)
Famille `_taxoMots*` (index.html, section Taxonomie du Panneau prof) : lecture sûre de `/taxonomie/termes/<domaine>`, bloc « 📖 Les mots du cours », brouillon gardé sur l'appareil (`mjpc_taxo_mots`), écriture d'un seul domaine par `_taxoEcrire('/termes/'+id)`, écoute sans rechargement. Fonctions : _taxoMotsALEcran _taxoMotsAppliquer _taxoMotsApresLecture _taxoMotsBrouillon _taxoMotsBrouillonPoser _taxoMotsBrouillons _taxoMotsBrut _taxoMotsCompte _taxoMotsCompteBloc _taxoMotsDe _taxoMotsEcouter _taxoMotsEtat _taxoMotsEtatVue _taxoMotsFoyer _taxoMotsFusion _taxoMotsGarder _taxoMotsHeure _taxoMotsHtml _taxoMotsIdentiques _taxoMotsK _taxoMotsLignes _taxoMotsListe _taxoMotsMemes _taxoMotsNettoyer _taxoMotsPoser _taxoMotsRecu _taxoMotsSure _taxoMotsTexte _taxoMotsTrier 
QCM 8.2.7 (`evaluation-qcm.html`, sources au sas `code-qcm-827`) : `motsCoursNF` (lecture sûre de `taxonomie/termes`, `c5-format.js`), `longueListeNF` (ajoute les mots du cours), `manquesNF` (« N mots du cours à trancher »), `PHRASES_MANQUE` (`c3-evals.js`, l'infobulle de « ⚠️ À compléter »).


## Ajout du 08/12/2026 — `redaction.html` 1.4.33-RU (M1, C20-étude) : les 98 fonctions nouvelles

> Fichier `redaction.html` (pas `index.html`). Ligne = ligne dans `redaction.html` 1.4.33-RU (md5 `a58639bdb819e42f06a38bba9fa5ba59`). Sources au sas, branche `c20-dettes-ru-M1` : `MANDATS/REDACTION-UNIVERSELLE/maquette/` (recopie.js, eleve.js, grille-stickers.js, scan.js…) ; rapports `LIVRAISON-C20-M1-*.md`.

| fonction | arguments | ligne | ce qu'elle fait (commentaire du code) |
|---|---|---|---|
| `rcAjoutsVus` | l, t | 9282 | les jetons de t (ta recopie) que l'IA n'a pas vus, ou null |
| `rcArretDecision` | k, a | 10055 |  |
| `rcBandeCaseValider` |  | 10135 |  |
| `rcBandeChampsGarder` | B, a | 10175 |  |
| `rcBandeChoixClavier` | ev | 10122 |  |
| `rcBandeChoixRendre` | B, a | 10115 |  |
| `rcBandeFPerdue` | B, a, ctx, carte, touches | 8911 |  |
| `rcBandeNoteVoir` |  | 10182 |  |
| `rcBandeType` | t | 10089 |  |
| `rcBandeTypesRendre` | B, a, code | 10063 |  |
| `rcCadres` | k | 9618 |  |
| `rcCleLire` | c | 9228 |  |
| `rcCleSuitSesMots` | c | 8774 |  |
| `rcCompetencesLangue` |  | 8672 |  |
| `rcConstructionsSur` | k, a | 9971 |  |
| `rcCouperUnMot` | A, B, g, entiere | 9254 |  |
| `rcDejaBloc` | T, lettre, mot, fautif, ou, se | 9951 |  |
| `rcDejaMarque` | B, a, ch | 9943 |  |
| `rcDejaMarqueB` | B, a | 10001 |  |
| `rcDejaMarqueF` | B, a | 9965 |  |
| `rcEcartsAjouts` | a, b, l, AJ | 9293 |  |
| `rcEntreeChoix` | ch, dm | 10007 |  |
| `rcEstFaute` | a | 10057 |  |
| `rcFPerdueDecider` | k, a, v, m | 8896 |  |
| `rcFPerdueG` | a, m | 8893 |  |
| `rcFPerdueMot` | B, a | 8892 |  |
| `rcFPerduesArrets` | k | 8887 |  |
| `rcFSous` | k, a | 9960 |  |
| `rcFauteDeLigature` | m | 9185 |  |
| `rcFauteDuMot` | k, id, m, sauf | 9926 |  |
| `rcFautesDessus` | B, a | 9935 |  |
| `rcLettreM` | g | 10059 |  |
| `rcLettreSurFauteDuMot` | B, a, t, m | 10018 |  |
| `rcLettresSeules` | T | 9252 |  |
| `rcLibelleM` | g | 10060 |  |
| `rcMemeMot` | a, b | 9184 |  |
| `rcMemePlace` | mm, de, a, de2, a2 | 8748 |  |
| `rcMemesMots` | t | 8761 |  |
| `rcMots` | t | 8747 |  |
| `rcMotsAJour` | l | 8770 |  |
| `rcMotsBase` | l, defaut | 8769 |  |
| `rcMotsSuivre` | k, pid, id, o | 8775 |  |
| `rcNoteB` | tout | 10005 |  |
| `rcNoteF` | mot | 9922 |  |
| `rcNoteUneFaute` | mot, ann | 9921 |  |
| `rcOublierArret` | k, pid, id, cle, garderPourquo | 10082 |  |
| `rcPairesUnites` | X, TX, Y, TY | 9276 | les unités de X qui répondent à une unité de Y (r[i] = j, sinon -1) : un mot avec un mot, un signe avec un signe, les plus proches ensemble |
| `rcPassagesEntiers` | l, b, segsBruts | 9232 |  |
| `rcPassagesLettres` | segsBruts, typeDe | 9238 |  |
| `rcPhotoPrete` | pid | 9331 |  |
| `rcPhraseSegs` | k, a, b, W | 9393 |  |
| `rcPhraseSuivre` | k, PH, id, base, nouveau, quan | 8850 |  |
| `rcPhraseTexteSuivre` | k, id | 8872 |  |
| `rcPhraseTraverse` | k, ph, id | 8866 |  |
| `rcPlusieursSuivre` | o, types, m, n | 9308 |  |
| `rcPourquoiBilan` | P | 9177 |  |
| `rcPourquoiBrancher` | B, a | 10164 |  |
| `rcPourquoiComposer` | t, code, c, sansParenthese | 9153 | la phrase de l'élève n'a pas de parenthèse (l'exemple de Paul, point 43) |
| `rcPourquoiDe` | a | 10159 |  |
| `rcPourquoiDonneMot` | e, g | 9160 |  |
| `rcPourquoiEcrire` | k, a, champ, v | 10166 |  |
| `rcPourquoiHtml` | B, a, code | 10160 |  |
| `rcPourquoiLire` | L, texte, A, types | 9163 |  |
| `rcPrenom` | k | 10053 |  |
| `rcProches` | x, y | 9253 |  |
| `rcReunieDans` | k, a | 9977 |  |
| `rcReuniesSuivre` | k, id, map | 9999 |  |
| `rcReunionDefaire` | k, e | 9993 |  |
| `rcReunirConstructions` | k, a | 9984 |  |
| `rcSansLigature` | t | 9183 |  |
| `rcSuivreFautes` | anc, nouv, mmE, mmC, sauf | 8755 |  |
| `rcTypeFauteChanger` | k, x, t | 10009 |  |
| `rcTypesAJour` | l | 10085 |  |
| `rcUnites` | T, de, a | 9245 | les mots d'un écart : « j ’ ai » et « peut - être » font un mot ; chaque signe est à part |
| `ruPromptSujet` | taxo | 12128 |  |
| `ruPromptSujetCompetences` | taxo | 12124 |  |
| `ruPromptSujetCopier` |  | 12132 |  |
| `ruPromptSujetLire` |  | 12130 |  |
| `ruPromptSujetMsg` | ok, html | 12131 |  |
| `stBandeRemarque` | B, a, ctx, carte, touches | 11998 |  |
| `stDire` | k, st, texte | 11952 |  |
| `stRqARevoir` | k, e | 11948 |  |
| `stRqArrets` | k | 11957 |  |
| `stRqCleFaute` | st | 12032 |  |
| `stRqDecider` | k, i, v | 11941 | la dernière décidée : la relecture est faite |
| `stRqDecisionE` | e, r | 11936 |  |
| `stRqDejaMarque` | B, a | 12035 |  |
| `stRqEnFaute` | k, i, t, de, a | 12044 |  |
| `stRqFauteDecider` | k, a, v | 12046 |  |
| `stRqFauteEleve` | k, mk | 12069 |  |
| `stRqFautesGardees` | k | 12063 |  |
| `stRqFin` | k | 11940 |  |
| `stRqLangue` | r, mots | 11869 |  |
| `stRqPasRefaiteCar` | k, x, Rl | 11972 |  |
| `stRqPasRefaitePhrase` | k, a | 11986 |  |
| `stRqPlaceOublier` | k, e | 12041 |  |
| `stRqTitreEleve` | st | 12065 |  |
| `stRqVivante` | k, e | 11937 | « ✕ Retirer » était déjà un geste de Paul |


## Ajout du 09/12/2026 — `redaction.html` 1.4.34-RU (M5-A3, C20-étude) : les 8 fonctions nouvelles

| Fonction | Arguments | Ligne | Note |
|---|---|---|---|
| `scMemeSource` | a, b | 7318 |  |
| `scFormePage` | H, cv | 7320 |  |
| `scPageUn` | cv, H | 7329 |  |
| `scA3Debout` | cv | 7339 |  |
| `scA3` | cv, relire | 7346 |  |
| `scDeuxPages` | cv | 7370 |  |
| `scUneMoitie` | cv, P, V | 7358 |  |
| `scSeuilEncre` | d, W, k | 7294 |  |

## Ajout du 09/12/2026 — `redaction.html` 1.4.35-RU (R1, C20-étude)
| Fonction | Rôle |
|---|---|
| `scEstV7` | la page est-elle une feuille v7 (gabarit connu) |
| `rcMargePage`, `rcMargeObjet` | le trait rouge d'une page v7 neuve |
| `rcEncreAGauche` | l'écriture la plus à gauche de la page (place du trait) |
| `rcLignesCourtes` | les lignes courtes qu'Entrée ne saute plus ; un ajout ne compte pas pour deviner les ¶ |

## Ajout du 13/12/2026 — `redaction.html` 1.4.36-RU et `etude-de-texte.js` (l'onglet « Étude de texte », C20-étude)

| Fonction | Rôle |
| --- | --- |
| `ruEstEtude`, `ruGenreOnglet`, `ruGenreAller`, `ruGenresRendre`, `ruCompteSujets`, `ruEtudeFermee`, `ruTotalLigne`, `ruAdresse` (redaction.html) | les deux onglets, le genre d'un sujet (`config.genre === "etude"` ; sans genre : une rédaction), le retour à l'onglet de l'étude |
| `etListe`, `etQuestions`, `etTotal`, `etActif`, `etValiderSujet`, `etRanger`, `etNouveauMode`, `etVerifierNouveau`, `etPrompt`, `etPromptCopier` | les sujets prêts (`ET_SUJETS_PRETS`), la vérification et le rangement d'un sujet d'étude, la fenêtre « Nouvelle … » en mode étude, le prompt étude de texte |
| `etCrayonPreparer`, `etCrayonEcrire` | ✏️ : « Le genre » et « Les questions » |
| `etPreparer`, `etPrepRendre`, `etPrepCase`, `etPrepValider`, `etPrepReecriture`, `etReecriture`, `etCleQ`, `etAides` | « Préparer le sujet » question par question ; la Q10 en réécriture (modifs, `erreurCopie` {bareme, plafond}) |
| `etRepere`, `etQuestionDuRepere`, `etNumDe`, `etAnalyse`, `etDebutsCopie`, `etPoser`, `etGarderPropositions`, `etGarderPages`, `etMarquesPhoto`, `etDocsCopie`, `etRecopieRendre` | la rangée « Réponse à la question » de « Recopier », les débuts proposés par les numéros recopiés, « Garder » |
| `etRaisonExport`, `etExportArret`, `ET_RAISON_IA` | l'export pour l'IA grisé sur une étude, et sa raison |

## Ajout du 13/12/2026 — `redaction.html` 1.4.37-RU (le rangement des feuilles, C20-étude)

| Fonction | Rôle |
| --- | --- |
| `scFeuilles`, `scSoeurs`, `scPaireConnue`, `scEcartImages`, `scQuiSurFeuille`, `scFigerFeuilles` | la feuille de chaque page (moitiés d'une image, verso par l'ordre du livret, photo gardée), sans rien écrire |
| `scAttribuer`, `scDonnerPages`, `avDonnerPages`, `scFeuilleChez`, `scArretFeuille`, `scArretOui`, `scArretAnnuler` | donner une page : ses sœurs suivent ; l'arrêt quand une sœur est ailleurs |
| `scSignalFeuilles`, `scFeuillesPartagees` | le signalement d'une feuille partagée (liste des copies, panneau des initiales) |
| `scTransferer`, `scTransfertPrepare`, `scTransfertMemoire`, `scReprendreTransferts`, `scMarquesOuNote`, `scNotesSi`, `scDonneesPage` | une page qui change d'élève emporte recopie, marques, stickers et remarques ; notes avant / après ; reprise après une coupure |
| `scAbonner`, `scDesabonner` | les pages abonnées au site (un autre navigateur voit le changement) |

## Ajout du 13/12/2026 — 1.4.38-RU (N1, C20-étude)
| Fonction | Rôle |
| --- | --- |
| `etRepere`, `etQuestionDuRepere` (etude-de-texte.js) | la lecture du numéro en tête de ligne, élargie (chiffres romains, « 1.b) », « 1)b) », partie puis question, lettre seule, caractère devant) |

## Ajout du 14/12/2026 — 1.4.39-RU (E3, C20-étude)
| Où | Rôle |
| --- | --- |
| `etude-de-texte.js` (export, chargement, bande d'une étude, réponse commune, suite, début au milieu d'une ligne, compétences) et ses points d'entrée dans `redaction.html` | voir `LIVRAISON-C20-NUIT-N2.md` § 1 au sas (`c20-nuit`) pour la liste des fonctions |

## Ajout du 14/12/2026 — 1.4.40-RU (N3, C20-étude)
| Fonction | Rôle |
| --- | --- |
| `etAnalyse` (`doubles`, `horsOrdre`), `etGarderPropositions`, `etReponsesVides`, `etSansReponseOuvrir`, `etDebutsCarte` (etude-de-texte.js) ; `avCarteFlux` (redaction.html) | « à vérifier », « Pas de réponse », réponse vide, hors de l'ordre, deux fois la même question, « débuts : n/14 » |

## Ajout du 14/12/2026 — `index.html` 9.14.0-95 (C20-étude)
- Les images des miniatures (`#vue-mini`, `.img-sup img`, `.dr-ouv-mini`, colonne de la Relecture, Relecture en grand, aperçu d'une feuille) portent `draggable="false"` ; les fonctions de `.at-ecr` (code mort) sont retirées. Détail : sas `c20-miniatures-index`, `LIVRAISON-C20-MINIATURES-INDEX.md`.

## Ajout du 14/12/2026 — 1.4.42-RU (N4 et E4a, C20-étude)
- Le fichier élève et le bilan d'une étude, la note réelle, le contexte de l'étude, les textes d'étude : la liste des fonctions est dans les rapports au sas (`c20-n4`, `LIVRAISON-C20-N4.md` § code, `LIVRAISON-C20-E4A.md` § code).

## Ajout du 14/12/2026 — 1.4.45-RU (les doutes de l'extension, DT1, C20-étude)
| Fonctions | Ce qu'elles font |
|---|---|
| `dtSaisie`, `dtSuivreEdition`, `dtMiroirLigne`, `dtTexteN`, `dtListe`, `dtListeObj`, `dtId` (etude-de-texte.js) | `{{mot}}` et `[?]` tapés, collés ou entrés par l'extension : texte propre, place du doute gardée dans la case |
| `dtRendre`, `dtLeve`, `dtConfirmer`, `dtEchap` | le mot rouge clignotant ; levé par un clic ou en corrigeant |
| `dtCompte`, `dtCompteRendre`, `dtCarte`, `dtAllerCarte`, `dtAller`, `dtFluxRendre`, `dtCopiesAvecDoutes`, `dtDoutesCopie`, `dtDocsDe` | « ⚠ N doutes à lever » dans Recopier, sur la carte, dans le flux ; un clic mène au doute |
| `dtRaisonExport` | « Exporter pour l'IA » grisé, avec sa raison, tant qu'un doute reste |
| `dtFinie`, `dtFinieRendre`, `dtFinaliser`, `dtExtension` | « Recopie de l'extension finie » |
| `dtPromptOuvrir`, `dtPromptCopier`, `dtBoutons`, `dtLettre`, `dtActif` | « Copier le prompt de recopie » (lecture 1 / lecture 2) ; les boutons de la barre |

## Ajout du 14/12/2026 — 1.4.46-RU (le décalage de la recopie, D2, C20-étude)
| Fonctions | Ce qu'elles font |
|---|---|
| `rcDecalageTrouver`, `rcDecalages`, `rcDecCases`, `rcDecEncre`, `rcDecQuantile`, `rcDecSens`, `rcDecRefs`, `rcDecDoc`, `rcDecCle` (redaction.html) | le test sûr : la recopie colle-t-elle mieux à l'écriture de la photo une case plus bas ou plus haut, sur plusieurs lignes de suite (seuls les textes comptent) |
| `rcQuitterPage`, `rcRemettrePage`, `rcDecaler` | en quittant une page : la remise de chaque texte sur sa ligne, avec tout ce qui lui est attaché ; rien ne bouge dans le doute ; la trace `replacements` |
| `rcRemiseAnnuler` | « ↶ Annuler » défait la remise, même depuis la page ou la copie suivante ; elle ne se refait plus |

## Ajout du 14/12/2026 — 1.4.47-RU (deux fenêtres, F2, C20-étude)
| Fonctions | Ce qu'elles font |
|---|---|
| `ruF2Diff`, `ruF2Poser`, `ruF2Lire`, `ruF2Objet`, `ruF2Forme`, `ruF2Site` (redaction.html) | la forme du site de chaque copie, et la différence champ par champ entre elle et la copie d'ici (null pour une chose retirée) |
| `ruEcrirePatch`, `ruF2Envoyer` | l'écriture par PATCH, l'une après l'autre ; en mode test, rien ne part |
| `ruF2Fondre`, `ruF2Appliquer`, `rcF2Distant`, `rcF2Bande`, `ruF2Redessiner`, `rcF2Sans` | ce qui vient d'une autre fenêtre se fond avec ce qui n'est pas encore envoyé (la ligne la plus récente gagne), puis « Recopier » et la bande se redessinent sans toucher la case en cours |
| `rcLigneMaj`, `rcF2Estamper` | l'heure d'une ligne, posée seulement quand elle change |

## Ajout du 14/12/2026 — 1.4.48-RU (l'export au fil de la relecture, X, C20-étude)
| Fonctions | Ce qu'elles font |
|---|---|
| `etAvecDoute`, `etPretes` (etude-de-texte.js) | une copie garde-t-elle un doute (absents ignorés) ; les copies prêtes à partir (écrites, à corriger, débuts gardés, pas en attente, sans doute) |
| `etRaisonExport(renvoi)` | l'export attend tant qu'il reste un doute et que moins de 8 copies sont prêtes ; le renvoi n'attend pas les doutes |
| `etExportIA` | une copie qui garde un doute ne part pas, et le message le dit |


## Ajout du 17/12/2026 — 1.4.49-RU (l'écriture grise reconnue comme encre, G, C20-étude)
| Fonctions | Ce qu'elles font |
|---|---|
| `rcRepere(px, pas)` (redaction.html, source `recopie.js`) | les traits les plus foncés d'une zone (0,4 % des points, au moins 12) : leur luminance, leur écart bleu − rouge, le papier ; null si rien n'est nettement plus foncé que le papier |
| `rcEncreRepere(pid)` | le repère d'une page, lu une fois par photo (`RC.repere`, remis à zéro avec `RC.encre`), entre 14 et 97 % de la largeur et 10 et 90 % de la hauteur |
| `rcEncre(pid, L, d)` | page bleue ou noire : le critère d'avant ; page grise : les traits à la couleur du repère ; une ligne sans encre réessaie avec ses propres traits les plus foncés |

## Ajout du 23/12/2026 — 1.4.55-RU (les soulignés tombent sur le mot, P, P2, P3, P5, C20-étude)
| Fonctions | Ce qu'elles font |
|---|---|
| `rcIsoles`, `RC_ISOLE` (redaction.html, source `recopie.js`) | met de côté une queue d'encre isolée derrière un blanc en bout de ligne ; jamais en tête (1.4.54) ; jamais le seul groupe |
| `rcLettre(pid)`, `RC_COUPE` | la largeur d'une lettre de la page (médiane sur les lignes de 20 signes et plus) ; une coupe n'a lieu que si l'encre dépasse 1,2 fois la largeur attendue et en garde 0,6 (0,76 pour 30 signes et plus) |
| `rcPoidsLettre(ch)` | le poids d'une lettre (espace 1,3 ; iljtf.,;:'’!\|ïî- 0,55 ; mwMW 1,45 ; majuscules 1,25), une seule liste pour `rcPlaceSeg`, `rcCalerMots`, `rcLettre` |
| `rcSur(e, type, …)`, `RC_SUR`, `rcSansFins` | chaque cadre dit s'il est sûr, et pourquoi ; données seulement, rien ne change à l'écran |
| `rcCorpsDe(pid, d)`, `RC_CORPS` | où est le corps de l'écriture de la page : la fenêtre de 0,30 pas la plus chargée, cherchée de 0,55 pas au-dessus à 0,6 pas au-dessous de la ligne posée ; gardé avec le cache de l'encre |
| `rcLireBande`, `rcEncrePx` | lit les colonnes d'encre de la bande du corps et les ajoute à celles de la bande d'aujourd'hui ; `rcEncrePx` est le critère d'encre de la 1.4.49 en une seule fonction |

## Ajout du 27/12/2026 — 1.4.59-RU (les places des mots, la coupe des noms, les doutes, la consigne de l'IA, C20-étude)

- Places des mots et filigrane (1.4.56, 1.4.57) : `fil` / `filDe` sur chaque ligne, `rcFilCadre`, `rcSouligneY` ; règle 8 des prompts de l'extension (`DT_PROMPTS[1]`) ; sonde au sas `MANDATS/ETUDE-TEXTE/placement-sonde.js` (`filigraneCopie`, `filigraneJouer`).
- Coupe des noms (1.4.58) : bouton « ✂ Couper le haut des copies » / « Remettre les noms », marque `coupe: 1` sur les pages (photos du site inchangées, photo coupée gardée dans le navigateur) ; doutes : `dtFinaliser` au geste seulement, doute du début de réponse dans `etCoupes` ; démarrage au chargement complet de la page.
- Consigne de l'IA (1.4.59) : `etude-ia.js` (source sas), `RC_CONSIGNE_IA`, `ET_CONSIGNE_DIRE`, `ET_AVANT_JSON`, `cours` et `enClasse` dans l'export, commentaire en cinq parties, `envoi.com`, `grammaire` par question, `sujet.images` et le téléchargement de l'image à côté de l'export ; une seule lettre par mot (ordre G, L, C, E).
- Phrases de l'écran : `ruEtudeFermee`, l'infobulle de `ruTemoin`, `svProposer` (aucun renvoi vers la conscience) ; contrôle `banc/principe.mjs` (PR-1 à PR-5).

## Ajout du 29/12/2026 — 1.4.60-RU (le cadre « Maîtrise de la langue », C20-étude)

- `etude-de-texte.js`, `buildDiagnosticHtml` : le cadre de langue (`sim.applique` / information / `hideNotes`) ; la phrase de la note de service seulement si `sim.plafondSur20 < 10` ; les nombres lus par l'élève passent par `etPts` (malus, note conservée, note plafonnée, plafond sur 20, totaux, note finale). `ET.version` = `APP_VERSION` (sinon l'onglet « Étude de texte » se ferme).
- `etude_dugain.html` : le même cadre, ses nombres écrits avec `String(Math.round(x * 100) / 100).replace(".", ",")`, et `buildBaremeHtml` (la grille barème) ; ses plafonds y restent en dur (14/20 et 10/20).

## Ajout du 31/12/2026 — 1.5.0-RU (le fichier d'autocorrection de l'élève, C20-étude)

- `etude-de-texte.js`, la banque : `PA`, `PA_BANQUE_FICHIER` (`banque-questions.json`), `paBanque`, `paLireACote`, `paTaxo`, `paNotionRefus`, `paNotionsPermises`, `paLire`.
- Le corrigé : `coBoutons`, `coSujet`, `coPrompt`, `coVerifier`, `coOuvrir`, `coCharger` ; la case « Corrigé » de « Préparer le sujet ».
- Le parcours, prompt et import : `PA_FORMAT` (`mjpc-parcours-ia-1`), `PA_CONSIGNE`, `PA_CONSIGNE_INTERDITS`, `PA_EX` (les formes d'exercice permises), `PA_SANS`, `PA_NOMS_DECOUPE`, `paSujetIA`, `paCopieIA`, `paPrompt`, `paImportOuvrir`, `paImporter`, `paControler`, `paDemande`, `paCopierDemande`, `paParcoursLu`, `paEtat`, `paNomEnvoi`.
- Le fichier : `paSujetConnu` (le seul sujet connu, `PA_SUJET`), `paLignesTexte`, `paImage`, `paAvecLigatures`, `paCopie`, `paIncomplete`, `paSansForme`, `paTroisVersions`, `paDonnees`, `paPages`, `paScript`, `paFichier` ; la fenêtre : `paFenetre`, `paTester`, `paTelecharger`.
- `parcours-moteur.js` : le moteur du fichier de l'élève (maquette validée le 29/12, retouches : malus `malusFin`, commentaire d'un bloc, faute sans bonne forme, Oui / Non par le cadre vert, ligatures) ; `parcours.css` : sa feuille.
- `banque-questions.json` : fabriquée au sas par `MANDATS/BANQUE-QUESTIONS/fabriquer-banque-prod.py`, qui refuse si le contrôle complet ne rend pas 0 refus.

## Ajout du 31/12/2026 — 1.5.1-RU (C20-étude)

- Aucune fonction nouvelle. `parcours-moteur.js`, dans `exercice()` (forme `cit`), l. 306 : la case du texte descend à `depuis`, ou à la ligne de l'aide après 3 essais, par l'écart à l'écran entre la ligne et la case. `parcours.css` : `.pa-texte>div` (retrait des rangées qui continuent), `.pa-texte>div:nth-child(even)` (une bande par ligne, une ligne sur deux).

## Ajout du 31/12/2026 — 1.5.2-RU (C20-étude)

- Aucune fonction nouvelle. `etude-de-texte.js`, `etReComparer` : les mots se comparent par `rcMemeMot` (`redaction.html`), « oe » = « œ », « ae » = « æ ».

## Ajout du 31/12/2026 — 1.6.0-RU (C20-étude)

- `etude-de-texte.js` — le mode : `etMode`, `etModeTexte`, `etModeBoutons`, `etModeRendre`, `etModeChoisir` ; la note : `totalScore` (dans `ETD`) calcule les deux notes (brevet strict et contrôle continu) et rend celle du mode, avec `malusNonRedigees`, `etNrPhrase`, `etNoteCopie`, `etNoteTexte` (« note maintenant »), `etNoteDnbTexte` ; la valorisation : `etValo`, `etValoDonnee`, `etValoADecider`, `etValoADecidTexte`, `etValoTotal`, `etValoNote`, `etValoCadre`, `etValoBrancher`, `etValoDecider` ; l'aller-retour avec l'IA : `vaPrompt`, `vaAEnvoyer`, `vaCopieIA`, `vaNomEnvoi`, `vaNorm`, `vaControler`, `vaImporter`, `vaImportOuvrir`, `vaBoutons`.
- `parcours-moteur.js` — l'entrée : `coches`, `coche`, `toutCoche`, `apparaitre` (une coche toutes les 5 s, en fondu) ; la fin : `tesPoints`, `points`, `ptsDit`, `nrDit`, `plafondDit`, `valorisationDonnee`, `signe`, `enLettres`.

## Ajout du 01/01/2027 — 1.6.1-RU (C20-étude)

- `redaction.html` — l'interrupteur du filigrane : `rcFilMasqueLire`, `rcFilVoirPoser`, `rcFilVoirBrancher` ; `RC_FIL_CLE` (`mjpc_fil_masque`), `RC.filMasque`, `RC.filNonGarde` ; `rcAgrandir` ne dessine plus le filigrane quand il est masqué, `rcFilPrise` ne prend plus de poignée.
