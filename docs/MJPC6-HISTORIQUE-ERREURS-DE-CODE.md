# Pourquoi l'IA se trompe en codant MJPC : le relevé vérifié dans le code

Demande de Paul, le 18/11/2026 : « je voulais savoir comment c'était possible que l'ia se trompe sur du coding et que ça crée une cascade de dettes […] Et je veux l'historique, afin de pouvoir créer un skill anti-erreurs de codage ». Il a ajouté une condition : « ce relevé […] doit être vérifié dans le code aussi pour être sûr que le debug fait correspondait bien à un bug réel causé par une mauvaise pratique de l'IA ».

**Périmètre : tout l'historique, du 19/03/2026 au 17/11/2026.** Cela représente les 709 versions du code mises en ligne : le site, la correction de dictée, la rédaction, le QCM, le worktrack, le débat, l'applaudimètre et les petites applis.

Méthode, d'après les deux mandats du sas (`MANDATS/HISTORIQUE-ERREURS/`) : 19 lots, un exécutant par lot. Pour chaque correction, l'exécutant a :
- cherché le défaut dans le code d'avant et sa correction dans le code d'après ;
- retrouvé la version qui avait écrit les lignes fautives ;
- nommé la pratique de l'IA en cause.

Sans preuve dans le code, la correction est notée « non vérifié » et ne compte pas. Avant juillet, les versions s'appellent seulement « Update X.html » : un défaut n'y est compté que s'il se lit dans le code d'avant. Les relevés ligne par ligne sont au sas, dans `MANDATS/HISTORIQUE-ERREURS/out/`. Le relevé complet a coûté environ 5 millions de jetons.

## 1. Les chiffres

- **709 versions** : 683 défauts corrigés, 365 nouveautés, 32 changements de règle décidés par Paul et 69 « autre » (dépôts de documents, rangements). Un changement de règle n'est pas un défaut.
- **645 défauts réels, prouvés dans le code** : 309 en octobre-novembre et 336 de mars à septembre. 31 restent « non vérifiés » et 7 se sont révélés faux.
- **640 de ces 645 défauts viennent d'une pratique de l'IA.** Les 5 autres sont des fichiers déposés ou modifiés à la main dans GitHub.
- **Qui les a trouvés.** La source est connue pour 476 défauts. Paul en a trouvé 284, soit 60 %, dont 44 en classe. L'audit de la conscience en a trouvé 114, les exécutants 48, les bancs 30. En octobre-novembre, où presque tout est documenté, Paul en a trouvé 196 sur 309. **C'est Paul qui sert de banc.**
- **Les grosses versions écrites d'un coup.** En octobre-novembre, trois versions donnent un tiers des défauts : le déroulé intégré (8.75.0, 23/10), la réécriture du QCM (8.0.0, 12/10) et la dictée 6.5.0 (29/09). On retrouve la même chose avant : dans le QCM de mai à août, trois versions donnent 20 défauts sur 26 ; dans le débat, trois versions de plus de 900 lignes en donnent 10 sur 17.
- **Les mises en ligne qui cassent tout.** De mars à septembre, plusieurs versions ont mis en ligne une page qui ne marchait plus du tout : une accolade en trop, une variable ou une fonction qui n'existait pas (6 fois dans la correction de dictée, de 9 minutes à 13 heures de panne), un fichier coupé (3 016 lignes en moins pendant deux heures le 06/06), le fichier d'une autre appli déposé à la mauvaise adresse.
- **Les cascades les plus longues :**
  - la progression de l'élève quand Paul retouche une copie : 8 versions en deux jours (mai) ;
  - l'enchaînement de deux séances dans une heure : 7 versions ;
  - la lecture des classes dans les petites applis : 7 versions ;
  - les binômes de la correction de dictée : 6 versions, avec un retour en arrière en pleine séance des Turing ;
  - les envois bloqués qui ont figé le tableau le 17/11 : 6 versions ;
  - le zoom qui coupait les écrans : 5 versions en 17 heures, chaque correctif créant le défaut suivant.

## 2. Comment une erreur devient une cascade

1. L'IA part d'une idée fausse, ou écrit beaucoup de code d'un coup.
2. Elle teste avec ses propres idées, sur peu de données, en rechargeant la page entre deux gestes : le test passe.
3. C'est Paul qui tombe sur le défaut, en préparation ou en classe.
4. La correction se fait vite, sur ce qui se voit, parfois en plusieurs suppositions de suite. Douze défauts de novembre ont été corrigés moins de 24 h après avoir été écrits.
5. La correction ouvre un nouveau chemin dans le code, sans reprendre les protections de l'ancien. C'est ce chemin qui fait naître la dette suivante.

## 3. Les familles d'erreurs, comptées (sur 645 défauts réels)

| Famille | Défauts |
|---|---|
| **F6. Une fonction codée à moitié de la chaîne** : une règle de Paul jamais codée, un point d'entrée oublié | 124 |
| **F3. Une même chose rangée à deux endroits** : deux listes, deux rendus, un objet partagé en mémoire | 112 |
| **F1. Conclure sans lire** | 49 |
| **F8. Du nouveau code posé sur l'ancien** | 48 |
| **F4. Le réseau ou l'ordre cru parfait** | 46 |
| **F11. Les cas limites réels oubliés** | 46 |
| **F2. Corriger ce qui se voit, pas la cause** | 44 |
| **F5. Des tests qui ne ressemblent pas à la classe** | 42 |
| **F12. Recalculer ce qui devrait rester figé** | 12 |
| **F13. Une erreur laissée silencieuse** | 12 |
| **F14. Ne pas écrire dans la forme du hub** | 11 |
| **F17. Aller trop vite** | 8 |
| **F16. Fabriquer sans contrôle** | 7 |
| **F9. Réécrire d'un coup sans inventaire** (comme pratique nommée ; son poids réel est dans « les grosses versions », au point 1) | 6 |
| **F10. Inventer ce que Paul n'a pas donné** | 5 |
| **F18. Une consigne fausse de la conscience** | 4 |
| **F7. Une réparation à la main incomplète** | 2 |
| **F15. Une ouverture prise pour un geste** | 1 |
| Autres, hors familles (mauvais fichier déposé, rang pris pour une identité, sortie anticipée…) | 61 |
| Pas l'IA | 5 |

**Les nouvelles familles trouvées par le relevé :**
- **F9. Réécrire ou écrire une première version d'un coup, sans inventaire** de ce que faisait l'ancien code, puis la mettre en ligne sous une heure limite. La 8.0.0 du QCM a perdu la carte de l'app, le profil de l'élève et la correction du nom des classes.
- **F10. Inventer** des mots, des suffixes, un ordre ou des choix visuels que Paul n'a pas donnés : « appoint », « (proposition) », « Notre question », une œuvre recadrée, un ordre de blocs sans geste de classe.
- **F11. Oublier les cas limites réels** : 0 erreur, le même mot deux fois, une majuscule seule, un titre long, des homonymes, une date comparée à minuit au lieu de l'heure du créneau.
- **F12. Recalculer ce qui devrait rester figé** : l'élève choisi et les binômes recalculés à chaque dessin ; tout l'écran redessiné à chaque touche ou par une minuterie.
- **F13. Laisser une erreur silencieuse** : un `catch(e){}` vide qui a caché un défaut pendant deux mois ; un bouchon `return []` resté 17 jours en ligne ; du code écrit après un `//` qui ne s'exécutait jamais.
- **F14. Ne pas écrire dans la forme du hub** : des clés avec `. # $ [ ] /` ; des clés numériques qui reviennent sous forme de tableau ; des listes vides et des null que le hub efface ; un nœud entier réécrit au lieu d'ajouter une entrée.
- **F15. Prendre une ouverture automatique pour un geste de Paul** : elle compte du temps ou écrit des données sans qu'il ait rien fait.
- **F16. Fabriquer sans contrôle** : une proposition, une syllabe ou une phrase montrée à l'élève, ou un texte rendu par l'IA, affichés sans être vérifiés contre l'erreur réelle.
- **F17. Aller trop vite** : 43 versions de la rédaction en 14 jours, dont 30 correctives, avec la règle « pas de mise en ligne sur une dette » levée ; un micro mis en ligne juste avant une séance (la classe des Turing bloquée) ; un fichier périmé mis en ligne au lieu du fichier assemblé.
- **F18. Des consignes de la conscience fausses** : un mandat qui donne une mauvaise origine au défaut (le complément 8.0.16), ou qui perd une demande de Paul en route.

## 4. Ce qu'on en tire

1. **Paul ne doit plus servir de banc.** 65 % des défauts sont trouvés par lui. Chaque correction doit d'abord passer par un test qui rejoue son parcours réel.
2. **Plus de grosse version écrite d'un coup.** Un tiers des défauts vient de trois versions. On avance par petits morceaux, chacun avec l'inventaire de ce qu'il remplace.
3. **Une donnée a un seul propriétaire et une seule forme**, celle du hub. Cette règle s'attaque à F3, F4 et F14, et donc au point 6 de C18 (la trame et les copies, chacune avec son identité).
4. **Pas de supposition corrigée par une autre supposition.** Quand un défaut revient, on mesure le cas réel de Paul avant de toucher au code.
5. Le skill `mjpc-anti-erreurs-code` reprend ces gestes.

## 5. Les défauts encore en ligne trouvés en route (à vérifier, pour C18)

- Débat : le bouton de test « jeu de documents » colle un texte que la vérification refuse toujours (depuis le 19/07).
- Dictée universelle : « Accès professeur » ouvre la configuration sans code (revenu le 08/05).
- Réécriture du brevet blanc 4e : le suivi du professeur plante dans un cas rare (`verifyingRef`).
- Réécriture : l'outil de sauvegarde n'a plus de bouton.
- L'appli Plickers a été écrasée le 06/05 puis supprimée le 13/07 ; la vraie version est dans l'historique (`a6348e0`).

## 6. Le relevé précédent (fait à partir du registre, 18/11 07:30)

La première version de ce document reposait sur le seul registre des dettes, sur parole. Elle est remplacée par ce relevé vérifié dans le code. Ses huit familles sont conservées : ce sont F1 à F8.

## 7. Ajouts du 01/01/2027 : les défauts levés par les mesures et cadrages du 01/01 (C21-déroulé)

Demande de Paul, le 01/01/2027 : « abonde le fichier erreurs de codage, vu que tu en as levées d'autres ». Ces défauts sont **encore en ligne dans la 9.14.0-113** : ils ont été prouvés par une mesure (C1 à C6, M1 à M9) (geste rejoué au faux hub, Chrome sans écran) et par la lecture du code, pas encore corrigés. Ils ne s'ajoutent donc pas encore aux 645 du point 1 : ils y entreront une fois corrigés, avec la preuve du code d'avant et d'après. Les notes sont au sas, `MANDATS/POUR-C21/MESURES-0101/` ; les lignes sont celles de l'`index.html` de la 113.

### 7.1 Défauts du code

| Défaut (mesuré sur la 113) | Cause lue | Famille | Trouvé par |
|---|---|---|---|
| « Retirer du tableau » cache l'élément au tableau, mais il reste dans le récit, le papier, les vignettes de la Relecture et la page des absents | le retrait (`__ret`, l. 24526) n'est lu que par le pilote et le tableau (l. 24810, 25031) ; les autres sorties ne le lisent pas | F6 | question de Paul, mesure C3 |
| La grande vue et les vignettes de la Relecture montrent vides la diapo des groupes et l'ardoise, sans surlignages | l'état passé à `rendre()` (l. 31302) n'a ni les groupes ni l'ardoise ; la page des absents, elle, les a : deux dessins d'une même diapo | F3 | mesure C3 |
| Le récit de l'ardoise est lisible sur la page des absents (réglé le 23/12), mais l'onglet « Le récit » de la Relecture garde l'ancienne liste de chaque trait | la correction n'a été faite que dans une des deux fonctions qui racontent l'ardoise | F3 | capture C3, rappel de Paul |
| « (bilan de la séance non attesté) », remarque pour Paul, est collée dans la dernière phrase du récit (6 heures closes sur 13) | une remarque de l'interface écrite dans le texte du récit | F10 | mesure C3 |
| Notes du présentateur : à l'arrivée sur une diapo, seul le dernier paragraphe s'éclaire, les autres passent en demi-teinte ; deux paragraphes sur un même élément : seul le second s'éclaire | `p8RendreNotes` (l. 24599) éclaire le dernier paragraphe de rang ≤ dévoilés | F11 | mesure C4 |
| Un chapitre exporté puis réimporté par « Remplacer » perd toutes les notes écrites dans l'Atelier (62 diapos avec notes → 0) | `atP2DerouleNormalise` (l. 34511) refait chaque écran avec un `eid` neuf et ne lit jamais `deroule.notes` | F8 | mesure C4 |
| Supprimer une diapo laisse ses notes au hub, invisibles (2 notes de Paul orphelines) | `supprimerDiapo` (l. 23845) ne retire pas `deroule.notes[eid]` | F6 | mesure C4 |
| Pendant une heure lancée, « renuméroter » dans l'Atelier fait passer le pilote de « Activité 6 » à « Activité 12 » ; le tableau distant garde « Activité 6 » | le pilote relit la trame renumérotée, le tableau garde son état : un numéro rangé à deux endroits | F3 | mesure C1 |
| Dans l'Atelier, supprimer une question laisse un trou (5 7 8 9), dupliquer fait un doublon (7 7), « + activité » crée un second A13 ; « renuméroter » propose « continu » sur un chapitre numéroté par séance | aucun geste ne tient la suite ; le lien était une réparation à la main (8.75.0-①, 23/10) et devine la forme du chapitre | F6 | mesure C1 |
| Ctrl+Z juste après une réponse validée efface le texte de la réponse, lettre par lettre, sans message | le site ne prend pas la touche (l. 23461, « pas dans un champ ») et laisse Chrome annuler la frappe | F11 | mesure M1 |
| Après un rechargement, la pile de ↶ passe de 13 gestes à 7 ; ↶ saute des gestes | la pile n'est gardée que pour une partie des gestes (l. 25271-25278) | F6 | mesure M1 |
| L'infobulle de la poignée sous la diapo dit qu'elle donne la place à la préparation du cahier ; depuis octobre la préparation est ailleurs, la poignée ne fait que rétrécir la diapo (709 × 399 → 212 × 119) | l'infobulle (l. 20944) n'a pas été reprise quand la préparation a changé de place | F8 | question de Paul, mesure C4 |
| La tuile d'une classe qui joue deux chapitres n'en montre qu'un, et coupe le titre à 30 lettres | la tuile lit un seul chapitre en cours | F6 | mesure C5 |
| « Remplacer » sur un chapitre A, puis un chapitre B ouvert pendant l'attente : B est vidé et reçoit la réponse de A, sans copie de B | l'écriture se fait sur le chapitre ouvert au moment de la réponse, pas sur celui qui a demandé (l. 9947-9968) | F4 | mesure M9 (revue du 04/12, B 38) |
| Le mode test s'ouvre pendant une vraie heure, puis « Quitter » est refusé | l'entrée du mode test ne vérifie pas l'heure en cours ; la sortie n'a pas de chemin depuis le pilotage | F6 | mesure M9 (B 47) |
| « Changer l'emploi du temps à partir de cette date » vers une case hors MJPC : la classe disparaît de l'emploi du temps | les périodes n'ont pas de dates au hub, et `edtCasesDuJour` (l. 37310-37336) ne garde qu'une case par créneau et semaine, la première | F11 | mesure M8 |
| Une page neuve dont la première lecture échoue reste sur « aucune séance prête » jusqu'à rouvrir l'emploi du temps | l'emploi du temps n'est pas redessiné quand les classes sont relues | F4 | mesure M8 |
| ↶ après un rechargement ne défait plus les passages ▶ | ils ne sont gardés qu'en mémoire (`DR_UNDO.passages`) | F6 | mesure M8 |
| Aperçu « Avant le lancement » d'une heure close : flèches mortes et « La classe te suivrait » | l'aperçu garde l'état lancée/close de l'heure précédente | F3 | mesure M8 |
| Une réponse attendue entière manque à la Relecture et à la page des absents quand sa question a été montrée l'heure d'avant | le récit compare un rang à un nombre de dévoilements de l'heure (l. 30636) | F11 | mesure M7 |
| Page des absents : après une diapo « en écrivant », les passages à recopier suivants deviennent des loupes | la mise en clair ne vaut que pour les passages d'avant | F6 | mesure M7 |
| Une diapo « Les compétences du chapitre » renvoyée à la maison écrit au cahier « Faire « Les compétences du chapitre » : », à vide | ce rôle n'est pas traité comme une diapo de tête et son bloc n'a pas de texte | F11 | mesure M7 |
| « ✎ Préparer » : accueil sans signe d'attente, puis mur vide et « Chargement des feuilles… » plein écran ; la diapo à 3 s ici, environ 43 s à 80 Ko/s | aucun indicateur pendant la lecture (l. 38217-38242), et l'arrivée des feuilles redessine l'Atelier déjà monté (l. 12764) | F4 | mesure M6 (dette 56) |
| Import : une 2e fiche de même titre perd son texte ; une légende de 267 signes, 5 images de 44 à 116 px et une image introuvable passent sans alerte ; le validateur voit 8 motifs sur 12 sans le dire | le validateur range les fiches par titre (l. 11315) et ne vérifie ni taille ni présence des images (l. 10317, 10501) | F3 | mesure M6 (dette 20) |
| « Mettre les fiches à jour » : le compte rendu s'affiche 19 ms puis s'efface | le tableau de bord se redessine juste après (l. 11927) | F3 | mesure M6 |

### 7.2 Défauts fabriqués par l'IA (contenu), passés au validateur

| Défaut | Cause | Famille | Trouvé par |
|---|---|---|---|
| 3e, chapitre 3 : les questions de classe vont de 1 à 21, la feuille d'étude à la maison continue de 22 à 31, une question orale de la dictée de Flaubert porte 32 | l'IA d'injection (import du 07/12) a compté d'un trait ; le prompt d'alors ne disait rien de la numérotation, et la règle d'aujourd'hui (« se suivent sur le chapitre ») referait l'erreur ; l'import ne vérifie aucune suite | F16 | Paul (« c'est absurde »), analyse C1 |
| Les 247 paragraphes de notes importés sont tous « à l'arrivée » ; aucun « élève bloqué » ; 15 « erreurs fréquentes » sur 55 sont creuses | le prompt demandait quatre rubriques fixes, sans exiger qu'erreur et blocage soient réels | F16 | mesure C4 |

### 7.3 Erreurs de la conscience (C21), pas du code

| Erreur | Ce qui s'est passé | Famille |
|---|---|---|
| Dette 121 notée « rien de tel dans le code » | une recherche de mot sans résultat ; le bouton 💬 « Consigne au tableau » existe depuis la 76 (l. 27058) | F1 |
| Q88 : la « note tapée dix fois » à la 4 TURING classée comme invention de l'IA | c'était la « lecture spontanée » de Paul (171 lectures notées ainsi) ; conclu sans avoir lu le hub | F1 |
| « La poignée reste pour préparer le cahier » dit à Paul | cru d'après une infobulle, sans la vérifier dans le code ; Paul a demandé de répondre précisément avant d'enregistrer son choix | F1 |
| Le récit de l'ardoise annoncé comme « dette nouvelle » | réglé le 23/12 sur la page des absents ; le registre n'a pas été relu avant de l'annoncer | F18 |
| Des cartes posées sans être des questions, ou en jargon (« volet », « une carte pas précise ») | Paul a dû faire reposer Q125, Q144, Q147, Q157, Q159, Q171, Q172, Q184 | F18 |

### 7.4 Ce qu'on en tire de plus

1. **Une règle de Paul se vérifie à chaque sortie, pas seulement à l'écran où elle est née.** « Retirer du tableau » et le récit de l'ardoise ont été codés pour une sortie (le tableau, la page des absents), et les autres l'ignorent. Le banc doit lister, pour chaque règle, toutes les sorties qui lisent la donnée : pilote, tableau, récit, papier, Relecture, page des absents, cahier de textes, télécommande.
2. **Ce que fabrique l'IA d'injection est contrôlé par l'import.** Numérotation, notes et corrigés ont maintenant des règles de refus (décisions du 01/01, Q122 à Q208) : le validateur les vérifie toutes, au lieu de les espérer du prompt.
3. **Une infobulle est une promesse.** Chaque infobulle qui décrit un geste devient une vérification du banc (geste 16 du skill), et elle se reprend quand le geste change de place.
